import type { NormalizedFinancialEvent } from "./financial-events.ts";

export interface FinancialEventStore {
  record(
    event: NormalizedFinancialEvent,
  ): Promise<"processed" | "ignored" | "duplicate">;
}

/** Provider adapters own authentication and normalization; this core owns the common processing contract. */
export async function processFinancialEvent(
  store: FinancialEventStore,
  event: NormalizedFinancialEvent,
): Promise<"processed" | "ignored" | "duplicate"> {
  if (!event.eventKey || !event.provider || !event.eventType) {
    throw new Error("Normalized financial event is incomplete");
  }
  return await store.record(event);
}

function dbErrorMessage(error: unknown): string {
  if (
    error && typeof error === "object" && "message" in error &&
    typeof error.message === "string"
  ) {
    return error.message.slice(0, 500);
  }
  return "Financial event persistence failed";
}

/** Structural Supabase client type keeps this shared module independent of provider SDK versions. */
export class SupabaseFinancialEventStore implements FinancialEventStore {
  constructor(private readonly db: any) {}

  async record(
    event: NormalizedFinancialEvent,
  ): Promise<"processed" | "ignored" | "duplicate"> {
    const receivedAt = event.receivedAt;
    const { data: priorEvent, error: priorError } = await this.db
      .from("financial_provider_events")
      .select("id, processing_status")
      .eq("provider", event.provider)
      .eq("event_key", event.eventKey)
      .maybeSingle();
    if (priorError) throw new Error(dbErrorMessage(priorError));
    if (
      priorEvent?.processing_status === "processed" ||
      priorEvent?.processing_status === "ignored"
    ) {
      return "duplicate";
    }

    const eventRow = {
      provider: event.provider,
      event_key: event.eventKey,
      external_event_id: event.externalEventId,
      external_transaction_id: event.externalTransactionId,
      event_type: event.eventType,
      provider_status: event.providerStatus,
      occurred_at: event.occurredAt,
      received_at: receivedAt,
      verification_result: event.verificationResult,
      processing_status: event.processingResult === "ignored"
        ? "ignored"
        : "received",
      processing_error: event.processingError,
      raw_event: event.rawEvent,
    };
    const { data: insertedEvent, error: insertEventError } = await this.db
      .from("financial_provider_events")
      .upsert(eventRow, {
        onConflict: "provider,event_key",
        ignoreDuplicates: true,
      })
      .select("id, processing_status")
      .maybeSingle();
    if (insertEventError) throw new Error(dbErrorMessage(insertEventError));

    let eventRecord = insertedEvent;
    if (!eventRecord) {
      const { data, error } = await this.db
        .from("financial_provider_events")
        .select("id, processing_status")
        .eq("provider", event.provider)
        .eq("event_key", event.eventKey)
        .maybeSingle();
      if (error) throw new Error(dbErrorMessage(error));
      eventRecord = data;
    }
    if (!eventRecord?.id) {
      throw new Error("Financial event receipt could not be recorded");
    }
    if (
      eventRecord.processing_status === "processed" ||
      eventRecord.processing_status === "ignored"
    ) return "duplicate";

    if (!event.status || !event.externalTransactionId) {
      await this.updateEvent(
        eventRecord.id,
        "ignored",
        event.processingError ??
          "Event has no supported payment status or transaction ID",
      );
      return "ignored";
    }

    try {
      const statusTimestamp = event.occurredAt ?? receivedAt;
      const oneItem = event.items.length === 1 ? event.items[0] : null;
      const saleRow = {
        source: event.provider,
        external_transaction_id: event.externalTransactionId,
        external_event_id: event.externalEventId,
        product_id: oneItem?.providerProductId ?? null,
        product_name: oneItem?.name ?? null,
        buyer_email: event.buyerEmail,
        amount: event.grossAmount,
        gross_amount: event.grossAmount,
        provider_fee_details: event.providerFeeDetails.length
          ? event.providerFeeDetails
          : null,
        net_amount: event.netAmount,
        amount_refunded: event.refundedAmount,
        currency: event.currency,
        status: event.status,
        provider_status: event.providerStatus,
        status_updated_at: statusTimestamp,
        occurred_at: event.occurredAt ?? receivedAt,
        raw_event: event.rawEvent,
      };
      const { error: insertSaleError } = await this.db
        .from("sales")
        .upsert(saleRow, {
          onConflict: "source,external_transaction_id",
          ignoreDuplicates: true,
        });
      if (insertSaleError) throw new Error(dbErrorMessage(insertSaleError));

      const { data: sale, error: saleLookupError } = await this.db
        .from("sales")
        .select("id, status_updated_at")
        .eq("source", event.provider)
        .eq("external_transaction_id", event.externalTransactionId)
        .single();
      if (saleLookupError || !sale?.id) {
        throw new Error(dbErrorMessage(saleLookupError));
      }

      // The conditional timestamp update prevents an older notification arriving late from
      // reverting a newer provider status. Timestamp-less notifications use receive time.
      const statusFields = {
        amount: event.grossAmount,
        gross_amount: event.grossAmount,
        provider_fee_details: event.providerFeeDetails.length
          ? event.providerFeeDetails
          : null,
        net_amount: event.netAmount,
        amount_refunded: event.refundedAmount,
        currency: event.currency,
        status: event.status,
        provider_status: event.providerStatus,
        status_updated_at: statusTimestamp,
        occurred_at: event.occurredAt ?? receivedAt,
        raw_event: event.rawEvent,
        updated_at: new Date().toISOString(),
      };
      const priorTimestamp = sale.status_updated_at
        ? Date.parse(sale.status_updated_at)
        : Number.NEGATIVE_INFINITY;
      if (Date.parse(statusTimestamp) > priorTimestamp) {
        const { error: updateSaleError } = await this.db
          .from("sales")
          .update(statusFields)
          .eq("id", sale.id)
          .or(
            `status_updated_at.is.null,status_updated_at.lt.${statusTimestamp}`,
          );
        if (updateSaleError) throw new Error(dbErrorMessage(updateSaleError));
      }

      await this.upsertItems(sale.id, event);
      await this.updateEvent(eventRecord.id, "processed", null, sale.id);
      return "processed";
    } catch (error) {
      await this.updateEvent(eventRecord.id, "failed", dbErrorMessage(error));
      throw error;
    }
  }

  private async upsertItems(
    saleId: string,
    event: NormalizedFinancialEvent,
  ): Promise<void> {
    if (event.items.length === 0) return;
    const providerIds = [
      ...new Set(
        event.items.flatMap((item) =>
          item.providerProductId ? [item.providerProductId] : []
        ),
      ),
    ];
    let mappings = new Map<string, string>();
    if (providerIds.length > 0) {
      const { data, error } = await this.db
        .from("provider_product_mappings")
        .select("provider_product_id, canonical_product_id")
        .eq("provider", event.provider)
        .in("provider_product_id", providerIds);
      if (error) throw new Error(dbErrorMessage(error));
      mappings = new Map(
        (data ?? []).map((
          row: any,
        ) => [row.provider_product_id, row.canonical_product_id]),
      );
    }
    const rows = event.items.map((item) => ({
      sale_id: saleId,
      line_key: item.lineKey,
      provider_product_id: item.providerProductId,
      canonical_product_id: item.providerProductId
        ? mappings.get(item.providerProductId) ?? null
        : null,
      product_name: item.name,
      quantity: item.quantity,
    }));
    const { error } = await this.db
      .from("sale_items")
      .upsert(rows, { onConflict: "sale_id,line_key", ignoreDuplicates: true });
    if (error) throw new Error(dbErrorMessage(error));
  }

  private async updateEvent(
    id: string,
    status: string,
    message: string | null,
    saleId?: string,
  ): Promise<void> {
    const { error } = await this.db
      .from("financial_provider_events")
      .update({
        processing_status: status,
        processing_error: message,
        sale_id: saleId ?? null,
        processed_at: status === "processed" || status === "ignored"
          ? new Date().toISOString()
          : null,
      })
      .eq("id", id);
    if (error) throw new Error(dbErrorMessage(error));
  }
}
