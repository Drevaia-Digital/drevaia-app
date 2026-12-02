export type FinancialProvider = "payhip" | "hotmart" | "mercado_pago";

export type FinancialStatus =
  | "paid"
  | "free"
  | "pending"
  | "partially_refunded"
  | "refunded"
  | "disputed"
  | "chargeback"
  | "canceled"
  | "expired"
  | "blocked"
  | "failed";

export interface FinancialItem {
  providerProductId: string | null;
  name: string | null;
  quantity: number | null;
  lineKey: string;
}

export interface ProviderFeeDetail {
  name: string;
  amountMinor: string;
  currency: string;
}

export interface NormalizedFinancialEvent {
  provider: FinancialProvider;
  externalEventId: string | null;
  eventKey: string;
  externalTransactionId: string | null;
  providerProductId: string | null;
  items: FinancialItem[];
  buyerEmail: string | null;
  grossAmount: string | null;
  grossAmountMinor: string | null;
  currency: string | null;
  providerFeeDetails: ProviderFeeDetail[];
  netAmount: string | null;
  refundedAmount: string | null;
  status: FinancialStatus | null;
  providerStatus: string | null;
  eventType: string;
  occurredAt: string | null;
  receivedAt: string;
  rawEvent: unknown;
  verificationResult: "verified";
  processingResult: "received" | "ignored";
  processingError: string | null;
}

export function asRecord(value: unknown): Record<string, unknown> | null {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? value as Record<string, unknown>
    : null;
}

export function nonEmptyString(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  return null;
}

export function finiteNumber(value: unknown): number | null {
  if (typeof value === "number" && Number.isFinite(value)) return value;
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export function isoDate(
  value: unknown,
  unit: "seconds" | "milliseconds" = "milliseconds",
): string | null {
  const numeric = finiteNumber(value);
  const date = numeric === null
    ? new Date(typeof value === "string" ? value : Number.NaN)
    : new Date(unit === "seconds" ? numeric * 1000 : numeric);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

/** Converts integer minor units without floating-point arithmetic. */
export function minorToMajor(value: unknown): string | null {
  const raw = nonEmptyString(value);
  if (!raw || !/^-?\d+$/.test(raw)) return null;
  const minor = BigInt(raw);
  const sign = minor < 0n ? "-" : "";
  const absolute = minor < 0n ? -minor : minor;
  return `${sign}${absolute / 100n}.${
    String(absolute % 100n).padStart(2, "0")
  }`;
}

export async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(value),
  );
  return Array.from(
    new Uint8Array(digest),
    (byte) => byte.toString(16).padStart(2, "0"),
  ).join("");
}

export async function constantTimeEqual(
  left: string,
  right: string,
): Promise<boolean> {
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(left)),
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(right)),
  ]);
  const aa = new Uint8Array(a);
  const bb = new Uint8Array(b);
  let mismatch = 0;
  for (let i = 0; i < aa.length; i++) mismatch |= aa[i] ^ bb[i];
  return mismatch === 0;
}

export async function verifyPayhipSignature(
  signature: unknown,
  apiKey: string,
): Promise<boolean> {
  const supplied = nonEmptyString(signature);
  if (!supplied || !apiKey) return false;
  return await constantTimeEqual(
    supplied.toLowerCase(),
    await sha256Hex(apiKey),
  );
}

export function hotmartStatus(status: string | null): FinancialStatus | null {
  switch (status?.toUpperCase()) {
    case "APPROVED":
    case "COMPLETE":
      return "paid";
    case "PARTIALLY_REFUNDED":
      return "partially_refunded";
    case "REFUNDED":
      return "refunded";
    case "CHARGEBACK":
      return "chargeback";
    case "DISPUTE":
    case "PROTESTED":
      return "disputed";
    case "CANCELLED":
      return "canceled";
    case "EXPIRED":
      return "expired";
    case "BLOCKED":
      return "blocked";
    case "NO_FUNDS":
      return "failed";
    case "OVERDUE":
    case "PRE_ORDER":
    case "PRINTED_BILLET":
    case "PROCESSING_TRANSACTION":
    case "STARTED":
    case "UNDER_ANALYSIS":
    case "UNDER_ANALISYS":
    case "WAITING_PAYMENT":
      return "pending";
    default:
      return null;
  }
}

export function mercadoPagoStatus(
  status: string | null,
  detail: string | null,
): FinancialStatus | null {
  const normalizedStatus = status?.toLowerCase();
  const normalizedDetail = detail?.toLowerCase();
  if (
    normalizedStatus === "processed" &&
    normalizedDetail === "partially_refunded"
  ) return "partially_refunded";
  switch (normalizedStatus) {
    case "processed":
      return "paid";
    case "processing":
    case "created":
    case "action_required":
      return "pending";
    case "refunded":
      return "refunded";
    case "charged_back":
      return normalizedDetail === "in_process" ? "disputed" : "chargeback";
    case "canceled":
      return "canceled";
    case "expired":
      return "expired";
    case "failed":
      return "failed";
    default:
      return null;
  }
}

export function eventIdentity(
  provider: FinancialProvider,
  externalEventId: string | null,
  fallback: string,
): Promise<string> {
  return sha256Hex(`${provider}:${externalEventId ?? fallback}`);
}
