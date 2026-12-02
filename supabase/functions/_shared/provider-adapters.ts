import {
  asRecord,
  constantTimeEqual,
  eventIdentity,
  type FinancialItem,
  finiteNumber,
  hotmartStatus,
  isoDate,
  mercadoPagoStatus,
  minorToMajor,
  nonEmptyString,
  type NormalizedFinancialEvent,
  type ProviderFeeDetail,
  sha256Hex,
  verifyPayhipSignature,
} from "./financial-events.ts";

function itemLine(
  providerProductId: string | null,
  name: string | null,
  quantity: unknown,
  index: number,
): FinancialItem {
  const parsedQuantity = finiteNumber(quantity);
  return {
    providerProductId,
    name,
    quantity: parsedQuantity !== null && Number.isInteger(parsedQuantity) &&
        parsedQuantity > 0
      ? parsedQuantity
      : null,
    lineKey: `${index}:${providerProductId ?? "unmapped"}`,
  };
}

function feeDetail(
  name: string,
  amountMinor: unknown,
  currency: string | null,
): ProviderFeeDetail | null {
  const amount = nonEmptyString(amountMinor);
  if (!amount || !/^-?\d+$/.test(amount) || !currency) return null;
  return { name, amountMinor: amount, currency };
}

export async function normalizePayhipEvent(
  value: unknown,
  receivedAt = new Date().toISOString(),
): Promise<NormalizedFinancialEvent> {
  const payload = asRecord(value) ?? {};
  const eventType = nonEmptyString(payload.type) ?? "unknown";
  const transactionId = nonEmptyString(payload.id);
  const currency = nonEmptyString(payload.currency)?.toUpperCase() ?? null;
  const rawItems = Array.isArray(payload.items) ? payload.items : [];
  const items = rawItems.map((item, index) => {
    const row = asRecord(item) ?? {};
    return itemLine(
      nonEmptyString(row.product_id),
      nonEmptyString(row.product_name),
      row.quantity,
      index,
    );
  });
  const rawPrice = nonEmptyString(payload.price);
  const grossAmount = minorToMajor(payload.price);
  const refundedAmount = minorToMajor(payload.amount_refunded);
  const status = eventType === "paid"
    ? grossAmount === "0.00" ? "free" : "paid"
    : eventType === "refunded"
    ? (refundedAmount !== null && grossAmount !== null &&
        refundedAmount === grossAmount
      ? "refunded"
      : "partially_refunded")
    : null;
  const fees = [
    feeDetail("stripe_fee", payload.stripe_fee, currency),
    feeDetail("payhip_fee", payload.payhip_fee, currency),
  ].filter((fee): fee is ProviderFeeDetail => fee !== null);
  const occurrenceInput = eventType === "refunded"
    ? payload.date_refunded
    : payload.date;
  const occurredAt = isoDate(occurrenceInput, "seconds") ??
    isoDate(payload.date_created, "seconds");
  const eventKeyFallback = [
    transactionId ?? "no-transaction",
    eventType,
    nonEmptyString(occurrenceInput) ?? "no-event-time",
    nonEmptyString(payload.amount_refunded) ?? "no-refund-amount",
  ].join(":");
  const externalEventId = null; // Payhip's documented paid/refunded payload has no event ID.
  const { signature: _signature, ...auditablePayload } = payload;
  const result: NormalizedFinancialEvent = {
    provider: "payhip",
    externalEventId,
    eventKey: await eventIdentity("payhip", externalEventId, eventKeyFallback),
    externalTransactionId: transactionId,
    providerProductId: items.length === 1 ? items[0].providerProductId : null,
    items,
    buyerEmail: nonEmptyString(payload.email)?.toLowerCase() ?? null,
    grossAmount,
    grossAmountMinor: rawPrice && /^\d+$/.test(rawPrice) ? rawPrice : null,
    currency,
    providerFeeDetails: fees,
    netAmount: null,
    refundedAmount,
    status,
    providerStatus: eventType,
    eventType,
    occurredAt,
    receivedAt,
    rawEvent: auditablePayload,
    verificationResult: "verified",
    processingResult: status && transactionId ? "received" : "ignored",
    processingError: status && transactionId
      ? null
      : `Unsupported Payhip event or missing transaction ID: ${eventType}`,
  };
  return result;
}

export async function verifyPayhipEvent(
  value: unknown,
  apiKey: string,
): Promise<boolean> {
  const payload = asRecord(value);
  return payload
    ? await verifyPayhipSignature(payload.signature, apiKey)
    : false;
}

export async function verifyHotmartToken(
  value: string | null,
  configuredToken: string,
): Promise<boolean> {
  if (!value || !configuredToken) return false;
  return await constantTimeEqual(value, configuredToken);
}

export async function normalizeHotmartEvent(
  value: unknown,
  receivedAt = new Date().toISOString(),
): Promise<NormalizedFinancialEvent> {
  const payload = asRecord(value) ?? {};
  const data = asRecord(payload.data) ?? {};
  const product = asRecord(data.product) ?? {};
  const purchase = asRecord(data.purchase) ?? {};
  const buyer = asRecord(data.buyer) ?? {};
  const eventType = nonEmptyString(data.event) ??
    nonEmptyString(payload.event) ?? "unknown";
  const providerStatus = nonEmptyString(purchase.status)?.toUpperCase() ?? null;
  const status = hotmartStatus(providerStatus);
  const externalEventId = nonEmptyString(data.id) ?? nonEmptyString(payload.id);
  const transactionId = nonEmptyString(purchase.transaction);
  const bundle = asRecord(product.content);
  const bundleProducts = bundle && Array.isArray(bundle.products)
    ? bundle.products
    : [];
  const productRows = bundleProducts.length > 0 ? bundleProducts : [product];
  const items = productRows.map((entry, index) => {
    const row = asRecord(entry) ?? {};
    return itemLine(
      nonEmptyString(row.ucode) ?? nonEmptyString(row.id),
      nonEmptyString(row.name),
      1,
      index,
    );
  });
  const fullPrice = asRecord(purchase.full_price) ?? {};
  const grossAmountNumber = finiteNumber(fullPrice.value);
  const grossAmount = grossAmountNumber === null
    ? null
    : String(grossAmountNumber);
  const currency = nonEmptyString(fullPrice.currency_value)?.toUpperCase() ??
    null;
  const eventKeyFallback = [
    transactionId ?? "no-transaction",
    eventType,
    nonEmptyString(purchase.status) ?? "no-status",
    nonEmptyString(payload.creation_date) ?? "no-event-time",
  ].join(":");
  return {
    provider: "hotmart",
    externalEventId,
    eventKey: await eventIdentity("hotmart", externalEventId, eventKeyFallback),
    externalTransactionId: transactionId,
    providerProductId: items.length === 1 ? items[0].providerProductId : null,
    items,
    buyerEmail: nonEmptyString(buyer.email)?.toLowerCase() ?? null,
    grossAmount,
    grossAmountMinor: null,
    currency,
    // Hotmart commissions include producer, affiliate, and marketplace amounts;
    // they are retained in rawEvent instead of being mislabeled as provider fees.
    providerFeeDetails: [],
    netAmount: null,
    refundedAmount: null,
    status,
    providerStatus,
    eventType,
    occurredAt: isoDate(payload.creation_date, "milliseconds") ??
      isoDate(purchase.approved_date, "milliseconds"),
    receivedAt,
    rawEvent: payload,
    verificationResult: "verified",
    processingResult: status && transactionId ? "received" : "ignored",
    processingError: status && transactionId
      ? null
      : `Unsupported Hotmart status or missing transaction ID: ${
        providerStatus ?? eventType
      }`,
  };
}

export async function verifyMercadoPagoSignature(
  signatureHeader: string | null,
  requestId: string | null,
  dataId: string | null,
  secret: string,
): Promise<boolean> {
  if (!signatureHeader || !requestId || !dataId || !secret) return false;
  const parts = new Map<string, string>();
  for (const part of signatureHeader.split(",")) {
    const [key, ...rest] = part.trim().split("=");
    if (key && rest.length > 0) parts.set(key, rest.join("="));
  }
  const timestamp = parts.get("ts");
  const suppliedHash = parts.get("v1");
  if (!timestamp || !suppliedHash) return false;
  const manifest =
    `id:${dataId.toLowerCase()};request-id:${requestId};ts:${timestamp};`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(manifest),
  );
  const expected = Array.from(
    new Uint8Array(signature),
    (byte) => byte.toString(16).padStart(2, "0"),
  ).join("");
  return await constantTimeEqual(suppliedHash.toLowerCase(), expected);
}

export async function normalizeMercadoPagoOrder(
  notification: unknown,
  orderValue: unknown,
  receivedAt = new Date().toISOString(),
): Promise<NormalizedFinancialEvent> {
  const envelope = asRecord(notification) ?? {};
  const order = asRecord(orderValue) ?? {};
  const data = asRecord(envelope.data) ?? {};
  const eventId = nonEmptyString(envelope.id);
  const orderId = nonEmptyString(order.id);
  const status = mercadoPagoStatus(
    nonEmptyString(order.status),
    nonEmptyString(order.status_detail),
  );
  const rawItems = Array.isArray(order.items) ? order.items : [];
  const items = rawItems.map((entry, index) => {
    const row = asRecord(entry) ?? {};
    return itemLine(
      nonEmptyString(row.external_code) ?? nonEmptyString(row.id),
      nonEmptyString(row.title),
      row.quantity,
      index,
    );
  });
  const amount = nonEmptyString(order.total_amount) ??
    nonEmptyString(order.total_paid_amount);
  const currency = nonEmptyString(order.currency_id) ??
    nonEmptyString(order.currency);
  const eventType = nonEmptyString(envelope.action) ??
    nonEmptyString(envelope.type) ?? "unknown";
  const eventKeyFallback = `${
    orderId ?? nonEmptyString(data.id) ?? "no-order"
  }:${eventType}:${nonEmptyString(envelope.date_created) ?? "no-event-time"}`;
  return {
    provider: "mercado_pago",
    externalEventId: eventId,
    eventKey: await eventIdentity("mercado_pago", eventId, eventKeyFallback),
    externalTransactionId: orderId,
    providerProductId: items.length === 1 ? items[0].providerProductId : null,
    items,
    buyerEmail: nonEmptyString(asRecord(order.payer)?.email)?.toLowerCase() ??
      null,
    grossAmount: amount,
    grossAmountMinor: null,
    currency: currency?.toUpperCase() ?? null,
    providerFeeDetails: [],
    netAmount: null,
    refundedAmount: null,
    status,
    providerStatus: [
      nonEmptyString(order.status),
      nonEmptyString(order.status_detail),
    ].filter(Boolean).join(":"),
    eventType,
    occurredAt: isoDate(order.last_updated_date) ??
      isoDate(envelope.date_created),
    receivedAt,
    rawEvent: { notification: envelope, verifiedOrder: order },
    verificationResult: "verified",
    processingResult: status && orderId ? "received" : "ignored",
    processingError: status && orderId
      ? null
      : `Unsupported Mercado Pago order status: ${
        nonEmptyString(order.status) ?? "unknown"
      }`,
  };
}

export async function fetchMercadoPagoOrder(
  orderId: string,
  accessToken: string,
): Promise<Record<string, unknown>> {
  if (!accessToken) {
    throw new Error("Mercado Pago access token is not configured");
  }
  const response = await fetch(
    `https://api.mercadopago.com/v1/orders/${encodeURIComponent(orderId)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Accept: "application/json",
      },
    },
  );
  if (!response.ok) {
    throw new Error(
      `Mercado Pago order lookup failed with HTTP ${response.status}`,
    );
  }
  const order = asRecord(await response.json());
  if (!order || nonEmptyString(order.id) !== orderId) {
    throw new Error("Mercado Pago returned a different order ID");
  }
  return order;
}

export async function canonicalJsonHash(value: unknown): Promise<string> {
  return await sha256Hex(JSON.stringify(value));
}
