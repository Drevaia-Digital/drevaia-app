import {
  constantTimeEqual,
  sha256Hex,
  verifyPayhipSignature,
} from "./financial-events.ts";
import {
  normalizeHotmartEvent,
  normalizeMercadoPagoOrder,
  normalizePayhipEvent,
  verifyHotmartToken,
  verifyMercadoPagoSignature,
} from "./provider-adapters.ts";
import {
  type FinancialEventStore,
  processFinancialEvent,
} from "./financial-event-processor.ts";
import type { NormalizedFinancialEvent } from "./financial-events.ts";

Deno.test("Payhip signature validation and amount normalization", async () => {
  const key = "test-key";
  const signature = await sha256Hex(key);
  if (!await verifyPayhipSignature(signature, key)) {
    throw new Error("Expected valid Payhip signature");
  }
  if (await verifyPayhipSignature("invalid", key)) {
    throw new Error("Invalid Payhip signature was accepted");
  }
  if (!await constantTimeEqual("same", "same")) {
    throw new Error("Equal values should compare equal");
  }
  if (await constantTimeEqual("same", "different")) {
    throw new Error("Different values should compare unequal");
  }

  const event = await normalizePayhipEvent({
    id: "tx-1",
    type: "paid",
    price: 1250,
    currency: "usd",
    date: 1_800_000_000,
    items: [
      { product_id: "p-1", product_name: "Book one", quantity: 1 },
      { product_id: "p-2", product_name: "Book two", quantity: 2 },
    ],
    signature,
  }, "2026-11-10T00:00:00.000Z");
  if (
    event.grossAmount !== "12.50" || event.items.length !== 2 ||
    event.status !== "paid"
  ) {
    throw new Error("Payhip transaction did not normalize as expected");
  }
  if ("signature" in (event.rawEvent as Record<string, unknown>)) {
    throw new Error("Payhip signature must not be retained in raw event");
  }
  if (event.items[1].quantity !== 2) {
    throw new Error("Payhip quantity was not preserved");
  }
});

Deno.test("Payhip full and partial refunds remain distinct", async () => {
  const full = await normalizePayhipEvent({
    id: "tx",
    type: "refunded",
    price: 1000,
    amount_refunded: 1000,
  });
  const partial = await normalizePayhipEvent({
    id: "tx",
    type: "refunded",
    price: 1000,
    amount_refunded: 250,
  });
  if (full.status !== "refunded" || partial.status !== "partially_refunded") {
    throw new Error("Refund states were conflated");
  }
});

Deno.test("Payhip preserves the existing free-sale status", async () => {
  const event = await normalizePayhipEvent({
    id: "tx-free",
    type: "paid",
    price: 0,
    items: [],
  });
  if (event.status !== "free") {
    throw new Error("Zero-value Payhip purchase should retain the free status");
  }
});

Deno.test("Hotmart token and purchase payload normalization", async () => {
  if (!await verifyHotmartToken("configured", "configured")) {
    throw new Error("Expected matching Hotmart token");
  }
  if (await verifyHotmartToken("wrong", "configured")) {
    throw new Error("Wrong Hotmart token was accepted");
  }
  const event = await normalizeHotmartEvent({
    id: "webhook-1",
    event: "PURCHASE_APPROVED",
    creation_date: 1_800_000_000_000,
    data: {
      id: "event-1",
      product: {
        id: 10,
        name: "Bundle",
        content: {
          products: [{ id: 11, name: "Book A" }, { id: 12, name: "Book B" }],
        },
      },
      purchase: {
        transaction: "sale-1",
        status: "APPROVED",
        full_price: { value: 19.9, currency_value: "USD" },
      },
      buyer: { email: "BUYER@example.com" },
    },
  });
  if (
    event.status !== "paid" || event.items.length !== 2 ||
    event.currency !== "USD" || event.buyerEmail !== "buyer@example.com"
  ) {
    throw new Error("Hotmart event did not normalize as expected");
  }
  if (event.providerFeeDetails.length !== 0 || event.netAmount !== null) {
    throw new Error("Hotmart commissions must not be labeled as provider fees");
  }
});

Deno.test("Mercado Pago HMAC signature and trusted order normalization", async () => {
  const secret = "test-secret";
  const dataId = "01ORDERABC";
  const requestId = "request-123";
  const timestamp = "123456789";
  const manifest =
    `id:${dataId.toLowerCase()};request-id:${requestId};ts:${timestamp};`;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const bytes = new Uint8Array(
    await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(manifest)),
  );
  const v1 = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0"))
    .join("");
  const header = `ts=${timestamp},v1=${v1}`;
  if (!await verifyMercadoPagoSignature(header, requestId, dataId, secret)) {
    throw new Error("Expected valid Mercado Pago signature");
  }
  if (
    await verifyMercadoPagoSignature(header, "wrong-request", dataId, secret)
  ) throw new Error("Wrong Mercado Pago request ID was accepted");

  const event = await normalizeMercadoPagoOrder({
    id: "event-1",
    type: "order",
    action: "order.updated",
  }, {
    id: dataId,
    status: "processed",
    status_detail: "accredited",
    total_amount: "26000.00",
    total_paid_amount: "25000.00",
    currency_id: "COP",
    payer: { email: "reader@example.com" },
    items: [{ id: "mp-book", title: "Book", quantity: 1 }],
  });
  if (
    event.status !== "paid" || event.externalTransactionId !== dataId ||
    event.currency !== "COP" || event.grossAmount !== "26000.00"
  ) {
    throw new Error("Mercado Pago order did not normalize as expected");
  }
});

Deno.test("normalized processor delegates duplicate handling to the single event store", async () => {
  const event = await normalizePayhipEvent({
    id: "tx-2",
    type: "paid",
    price: 100,
    items: [],
  });
  let calls = 0;
  const store: FinancialEventStore = {
    async record(received: NormalizedFinancialEvent) {
      calls += 1;
      if (received.eventKey !== event.eventKey) {
        throw new Error("Unexpected event sent to store");
      }
      return calls === 1 ? "processed" : "duplicate";
    },
  };
  if (await processFinancialEvent(store, event) !== "processed") {
    throw new Error("First delivery should process");
  }
  if (await processFinancialEvent(store, event) !== "duplicate") {
    throw new Error("Repeated delivery should be identified as duplicate");
  }
});
