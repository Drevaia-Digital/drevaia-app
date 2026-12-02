import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  fetchMercadoPagoOrder,
  normalizeMercadoPagoOrder,
  verifyMercadoPagoSignature,
} from "../_shared/provider-adapters.ts";
import {
  processFinancialEvent,
  SupabaseFinancialEventStore,
} from "../_shared/financial-event-processor.ts";

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

Deno.serve(async (request) => {
  if (request.method !== "POST") {
    return json({ error: "Method not allowed" }, 405);
  }
  const url = new URL(request.url);
  let body: Record<string, unknown> = {};
  try {
    const parsed: unknown = await request.json();
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      body = parsed as Record<string, unknown>;
    }
  } catch {
    // Mercado Pago notification identity is also carried in the query string.
  }
  const query = Object.fromEntries(url.searchParams.entries());
  const notification = { ...query, ...body };
  const bodyData =
    body.data && typeof body.data === "object" && !Array.isArray(body.data)
      ? body.data as Record<string, unknown>
      : {};
  const type = url.searchParams.get("type") ?? url.searchParams.get("topic") ??
    (typeof body.type === "string" ? body.type : null);
  const dataId = url.searchParams.get("data.id") ??
    url.searchParams.get("id") ??
    (typeof bodyData.id === "string" || typeof bodyData.id === "number"
      ? String(bodyData.id)
      : null);
  const requestId = request.headers.get("x-request-id");
  const signature = request.headers.get("x-signature");
  const signatureSecret = Deno.env.get("MERCADO_PAGO_WEBHOOK_SECRET");
  const accessToken = Deno.env.get("MERCADO_PAGO_ACCESS_TOKEN");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!signatureSecret || !accessToken || !supabaseUrl || !serviceRoleKey) {
    return json({ error: "Webhook is not configured" }, 503);
  }
  if (
    !dataId ||
    !await verifyMercadoPagoSignature(
      signature,
      requestId,
      dataId,
      signatureSecret,
    )
  ) {
    return json({ error: "Invalid signature" }, 401);
  }
  if (type && type !== "order") {
    return json({ received: true, result: "ignored" });
  }

  try {
    const order = await fetchMercadoPagoOrder(dataId, accessToken);
    const event = await normalizeMercadoPagoOrder(notification, order);
    const db = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false },
    });
    const result = await processFinancialEvent(
      new SupabaseFinancialEventStore(db),
      event,
    );
    return json({ received: true, result });
  } catch (error) {
    console.error(
      "Mercado Pago event processing failed",
      error instanceof Error ? error.message : "unknown error",
    );
    return json({ error: "Event processing failed" }, 500);
  }
});
