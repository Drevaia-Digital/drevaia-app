import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  normalizeHotmartEvent,
  verifyHotmartToken,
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
  const expectedToken = Deno.env.get("HOTMART_WEBHOOK_TOKEN");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!expectedToken || !supabaseUrl || !serviceRoleKey) {
    return json({ error: "Webhook is not configured" }, 503);
  }
  if (
    !await verifyHotmartToken(
      request.headers.get("x-hotmart-hottok"),
      expectedToken,
    )
  ) {
    return json({ error: "Invalid webhook token" }, 401);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  try {
    const event = await normalizeHotmartEvent(payload);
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
      "Hotmart event processing failed",
      error instanceof Error ? error.message : "unknown error",
    );
    return json({ error: "Event processing failed" }, 500);
  }
});
