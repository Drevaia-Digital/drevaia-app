import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
const supabaseUrl = Deno.env.get('SUPABASE_URL');
const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, { apiVersion: '2023-10-16' })
  : null;

const supabase = supabaseUrl && serviceRoleKey
  ? createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  : null;

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};

type RequestedItem = { id: string };

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json' },
  });

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  if (!stripe || !supabase) {
    console.error('Payment function is missing required server configuration.');
    return json({ error: 'Payment service is temporarily unavailable.' }, 503);
  }

  let body: { items?: unknown };
  try {
    body = await req.json();
  } catch {
    return json({ error: 'Invalid JSON body.' }, 400);
  }

  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > 10) {
    return json({ error: 'Provide between 1 and 10 books.' }, 400);
  }

  const items = body.items as unknown[];
  const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  const ids: string[] = [];

  for (const item of items) {
    if (
      !item ||
      typeof item !== 'object' ||
      typeof (item as RequestedItem).id !== 'string' ||
      !uuidPattern.test((item as RequestedItem).id)
    ) {
      return json({ error: 'One or more book identifiers are invalid.' }, 400);
    }
    ids.push((item as RequestedItem).id);
  }

  if (new Set(ids).size !== ids.length) {
    return json({ error: 'Duplicate books are not allowed.' }, 400);
  }

  // The browser cart is untrusted. Resolve every title, price, currency and
  // publication state from the canonical database before creating a charge.
  const { data: books, error: booksError } = await supabase
    .from('books')
    .select('id, title, price, currency, status')
    .in('id', ids)
    .in('status', ['ready', 'published']);

  if (booksError) {
    console.error('Unable to resolve checkout products:', booksError.message);
    return json({ error: 'Unable to validate the selected books.' }, 503);
  }

  if (!books || books.length !== ids.length) {
    return json({ error: 'One or more selected books are unavailable.' }, 400);
  }

  const currencies = new Set(books.map((book) => String(book.currency || 'usd').toLowerCase()));
  if (currencies.size !== 1) {
    return json({ error: 'Books with different currencies must be purchased separately.' }, 400);
  }

  const currency = [...currencies][0];
  const amount = books.reduce((total, book) => {
    const price = Number(book.price);
    if (!Number.isFinite(price) || price <= 0) return Number.NaN;
    return total + Math.round(price * 100);
  }, 0);

  if (!Number.isSafeInteger(amount) || amount <= 0) {
    return json({ error: 'The selected books do not have valid payable prices.' }, 400);
  }

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
      automatic_payment_methods: { enabled: true },
      metadata: {
        book_ids: books.map((book) => book.id).join(','),
        item_count: String(books.length),
        source: 'drevaia_storefront',
      },
    });

    return json({
      clientSecret: paymentIntent.client_secret,
      amount: amount / 100,
      currency,
    });
  } catch (error) {
    console.error(
      'Error creating payment intent:',
      error instanceof Error ? error.message : 'unknown error',
    );
    return json({ error: 'Unable to initialize payment.' }, 502);
  }
});
