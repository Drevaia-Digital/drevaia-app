import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  try {
    // Manejo de CORS
    if (req.method === "OPTIONS") {
      return new Response("ok", {
        headers: corsHeaders,
      });
    }

    // Si existe NEWSLETTER_WEBHOOK_SECRET, solo se acepta quien envie esa clave en
    // la cabecera "x-webhook-secret" (configurala tambien en el webhook de la base
    // de datos). Sin la variable, el comportamiento anterior se mantiene.
    const webhookSecret = Deno.env.get("NEWSLETTER_WEBHOOK_SECRET");
    if (webhookSecret && req.headers.get("x-webhook-secret") !== webhookSecret) {
      return new Response(
        JSON.stringify({ success: false, error: "No autorizado" }),
        {
          status: 401,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    // Datos enviados por el webhook
    const { record } = await req.json();

    const rawEmail = typeof record?.email === "string" ? record.email.trim().toLowerCase() : "";
    const emailOk = rawEmail.length > 0 && rawEmail.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail);

    if (!emailOk) {
      return new Response(
        JSON.stringify({ success: false, error: "Email no valido" }),
        {
          status: 400,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        }
      );
    }

    const email = rawEmail;

    // Secret configurado en Supabase
    const brevoApiKey = Deno.env.get("BREVO_API_KEY");

    if (!brevoApiKey) {
      throw new Error("BREVO_API_KEY no configurada");
    }

    // Añadir contacto a Brevo y a la lista #3
    const response = await fetch(
      "https://api.brevo.com/v3/contacts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": brevoApiKey,
        },
        body: JSON.stringify({
          email: email,
          listIds: [3],
          updateEnabled: true,
        }),
      }
    );

    if (!response.ok) {
      // El detalle de Brevo solo va al log del servidor, no a quien llama.
      console.error("Brevo error:", response.status, await response.text());
      throw new Error("No se pudo anadir el contacto");
    }

    return new Response(
      JSON.stringify({
        success: true,
        email,
        addedToList: 3,
      }),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error(error);

    return new Response(
      JSON.stringify({
        success: false,
        error: "No se pudo procesar la solicitud",
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});