
export const onRequestPost = async (context: any) => {
  try {
    const { request, env } = context;

    const body = await request.json();
    const email = body.email?.trim()?.toLowerCase();
    const lang = body.lang?.trim()?.toLowerCase();

    // Canal y página del alta. Solo valores conocidos: nunca se guarda texto libre del navegador.
    const ORIGENES = ["tiktok", "instagram", "facebook", "youtube", "threads", "pinterest", "buscador", "payhip", "hotmart", "correo", "directo"];
    const PAGINAS = ["empieza", "blog", "registro"];
    const origen = ORIGENES.includes(body.source) ? body.source : "otro";
    const pagina = PAGINAS.includes(body.page) ? body.page : "sitio";

    // Validate email
    if (!email) {
      return json(
        { success: false, message: "Email requerido" },
        400
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return json(
        { success: false, message: "Email inválido" },
        400
      );
    }

    // Validate language
    const allowedLanguages = ["es", "en", "fr", "pt"];

    if (!allowedLanguages.includes(lang)) {
      return json(
        { success: false, message: "Idioma inválido" },
        400
      );
    }

    // Brevo API key
    const apiKey = env.BREVO_API_KEY;

    if (!apiKey) {
      return json(
        { success: false, message: "Falta BREVO_API_KEY" },
        500
      );
    }

    // Language-specific lists
    const languageLists: Record<string, number[]> = {
      es: [15, 3],
      en: [13],
      fr: [14],
      pt: [12],
    };

    // Create or update contact in Brevo
    const response = await fetch(
      "https://api.brevo.com/v3/contacts",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "api-key": apiKey,
        },
        body: JSON.stringify({
          email,
          updateEnabled: true,
          listIds: languageLists[lang],
          attributes: {
            SOURCE: `${origen}-${pagina}`,
            LANGUAGE: lang,
          },
        }),
      }
    );

    const data = await response.text();

    if (!response.ok) {
      console.error("Brevo API error:", response.status, data);

      return json(
        {
          success: false,
          message: "Brevo error",
        },
        500
      );
    }

    return json({
      success: true,
      message: "Suscripción exitosa",
      language: lang,
    });
  } catch (error: any) {
    console.error("Subscribe endpoint error:", error);

    return json(
      {
        success: false,
        message: "Error interno",
      },
      500
    );
  }
};

function json(data: any, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}
