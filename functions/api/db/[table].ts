import { Env, json } from '../_utils';

const ALLOWED_TABLES = new Set([
  'products', 'categories', 'blog_posts', 'orders', 'order_items', 'reviews',
  'favorites', 'coupons', 'user_addresses', 'store_credits', 'store_credit_transactions',
  'commissioned_art', 'contact_messages', 'newsletter_subscribers', 'newsletters',
  'normal_items', 'pin_code_checks', 'product_templates', 'razorpay_orders',
  'return_requests', 'seo_scores', 'shipments', 'tasks', 'warehouses',
  'appearance_settings', 'homepage_settings', 'logo_settings', 'logos',
  'marketing_settings', 'social_api_settings', 'users',
]);

export const onRequestGet: PagesFunction<Env> = async ({ params, request, env }) => {
  const table = String(params.table || '');
  if (!ALLOWED_TABLES.has(table)) return json({ error: 'Invalid table' }, 400);

  const url = new URL(request.url);
  const limit = Math.min(Number(url.searchParams.get('limit') || 1000), 2000);
  const offset = Math.max(Number(url.searchParams.get('offset') || 0), 0);

  const { results } = await env.lurevi_db
    .prepare(`SELECT * FROM ${table} LIMIT ? OFFSET ?`)
    .bind(limit, offset)
    .all();

  const NUMERIC_COLS = new Set([
    'price', 'compare_at_price', 'rating', 'discount_value', 'min_order_amount',
    'subtotal', 'discount', 'shipping_cost', 'total', 'balance', 'amount',
    'count', 'sort_order', 'stock_quantity', 'used_count', 'max_uses', 'score',
  ]);

  const parsed = (results || []).map((row: Record<string, unknown>) => {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(row)) {
      if (typeof v === 'string' && (v.startsWith('[') || v.startsWith('{'))) {
        try {
          out[k] = JSON.parse(v);
        } catch {
          out[k] = v;
        }
      } else if (typeof v === 'string' && NUMERIC_COLS.has(k) && v.trim() !== '' && !Number.isNaN(Number(v))) {
        out[k] = Number(v);
      } else {
        out[k] = v;
      }
    }
    return out;
  });

  return json({ data: parsed });
};

export const onRequestPost: PagesFunction<Env> = async ({ params, request, env }) => {
  const table = String(params.table || '');
  if (!ALLOWED_TABLES.has(table)) return json({ error: 'Invalid table' }, 400);

  const body = await request.json<Record<string, unknown>>();
  if (!body.id) body.id = crypto.randomUUID();

  const keys = Object.keys(body);
  const placeholders = keys.map(() => '?').join(', ');
  const values = keys.map((k) => (typeof body[k] === 'object' && body[k] !== null ? JSON.stringify(body[k]) : body[k]));

  await env.lurevi_db
    .prepare(`INSERT INTO ${table} (${keys.join(', ')}) VALUES (${placeholders})`)
    .bind(...values)
    .run();

  return json({ data: body }, 201);
};

export const onRequestPatch: PagesFunction<Env> = async ({ params, request, env }) => {
  const table = String(params.table || '');
  if (!ALLOWED_TABLES.has(table)) return json({ error: 'Invalid table' }, 400);

  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  if (!id) return json({ error: 'Missing id query param' }, 400);

  const body = await request.json<Record<string, unknown>>();
  const keys = Object.keys(body).filter((k) => k !== 'id');
  if (keys.length === 0) return json({ error: 'No fields to update' }, 400);

  const sets = keys.map((k) => `${k} = ?`).join(', ');
  const values = keys.map((k) => (typeof body[k] === 'object' && body[k] !== null ? JSON.stringify(body[k]) : body[k]));

  await env.lurevi_db
    .prepare(`UPDATE ${table} SET ${sets} WHERE id = ?`)
    .bind(...values, id)
    .run();

  return json({ ok: true });
};

export const onRequestDelete: PagesFunction<Env> = async ({ params, request, env }) => {
  const table = String(params.table || '');
  if (!ALLOWED_TABLES.has(table)) return json({ error: 'Invalid table' }, 400);

  const url = new URL(request.url);
  const id = url.searchParams.get('id');
  if (!id) return json({ error: 'Missing id query param' }, 400);

  await env.lurevi_db.prepare(`DELETE FROM ${table} WHERE id = ?`).bind(id).run();
  return json({ ok: true });
};
