import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import {
  normalizePayhipEvent,
  verifyPayhipEvent,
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
  const apiKey = Deno.env.get("PAYHIP_API_KEY");
  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!apiKey || !supabaseUrl || !serviceRoleKey) {
    return json({ error: "Webhook is not configured" }, 503);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }
  if (!await verifyPayhipEvent(payload, apiKey)) {
    return json({ error: "Invalid signature" }, 401);
  }

  try {
    const event = await normalizePayhipEvent(payload);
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
      "Payhip event processing failed",
      error instanceof Error ? error.message : "unknown error",
    );
    return json({ error: "Event processing failed" }, 500);
  }
});
