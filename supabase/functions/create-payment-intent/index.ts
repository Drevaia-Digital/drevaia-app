import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') || '', {
  apiVersion: '2023-10-16',
})

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const MAX_ITEMS = 20
const ALLOWED_CURRENCIES = new Set(['usd', 'eur', 'cop', 'brl'])

type CatalogRow = { id: string; title: string | null; price: number | string | null; currency: string | null }

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    status,
  })
}

/**
 * El precio SIEMPRE se lee de la tabla `books` en el servidor.
 * Del cliente solo se acepta el identificador del libro: cualquier precio,
 * titulo o moneda que envie el navegador se ignora.
 */
async function loadCatalog(ids: string[]): Promise<CatalogRow[]> {
  const supabaseUrl = Deno.env.get('SUPABASE_URL')
  const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')
  if (!supabaseUrl || !serviceKey) throw new Error('Servidor sin configurar')

  const query = `id=in.(${ids.map((id) => `"${id}"`).join(',')})&status=eq.ready&select=id,title,price,currency`
  const res = await fetch(`${supabaseUrl}/rest/v1/books?${query}`, {
    headers: { apikey: serviceKey, Authorization: `Bearer ${serviceKey}` },
  })
  if (!res.ok) throw new Error('No se pudo consultar el catalogo')
  return (await res.json()) as CatalogRow[]
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  try {
    const body = await req.json().catch(() => null)
    const rawItems = Array.isArray(body?.items) ? body.items : null
    if (!rawItems || rawItems.length === 0 || rawItems.length > MAX_ITEMS) {
      return json({ error: 'Carrito invalido' }, 400)
    }

    // Solo identificadores, sin duplicados y con formato esperado (uuid o slug simple).
    const ids: string[] = [...new Set<string>(
      rawItems.map((item: { id?: unknown }) => String(item?.id ?? '')),
    )]
    if (ids.some((id) => !/^[A-Za-z0-9_-]{1,64}$/.test(id))) {
      return json({ error: 'Producto invalido' }, 400)
    }

    const catalog = await loadCatalog(ids)
    if (catalog.length !== ids.length) {
      return json({ error: 'Producto no disponible' }, 400)
    }

    const currencies = new Set(catalog.map((row) => String(row.currency || 'usd').toLowerCase()))
    if (currencies.size !== 1) {
      return json({ error: 'El carrito mezcla monedas distintas' }, 400)
    }
    const currency = [...currencies][0]
    if (!ALLOWED_CURRENCIES.has(currency)) {
      return json({ error: 'Moneda no admitida' }, 400)
    }

    let amount = 0
    for (const row of catalog) {
      const price = Number(row.price)
      if (!Number.isFinite(price) || price <= 0) {
        return json({ error: 'Producto no disponible para compra' }, 400)
      }
      amount += Math.round(price * 100)
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      automatic_payment_methods: { enabled: true },
      metadata: {
        items: JSON.stringify(catalog.map((row) => ({ id: row.id, title: row.title }))).slice(0, 480),
      },
    })

    return json({
      clientSecret: paymentIntent.client_secret,
      amount: amount / 100,
      currency,
    })
  } catch (error) {
    console.error('Error creating payment intent:', error)
    // No se devuelve el mensaje interno al cliente.
    return json({ error: 'No se pudo iniciar el pago' }, 400)
  }
})
