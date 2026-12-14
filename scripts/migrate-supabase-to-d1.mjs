import fs from 'fs';
import { execSync } from 'child_process';

if (fs.existsSync('.env')) {
  for (const line of fs.readFileSync('.env', 'utf8').split('\n')) {
    const m = line.match(/^([^#=]+)=(.*)$/);
    if (m) process.env[m[1].trim()] = m[2].trim().replace(/^["']|["']$/g, '');
  }
}

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://varduayfdqivaofymfov.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const TABLES = [
  'categories', 'products', 'blog_posts', 'orders', 'order_items', 'reviews',
  'favorites', 'coupons', 'user_addresses', 'store_credits', 'store_credit_transactions',
  'commissioned_art', 'contact_messages', 'newsletter_subscribers', 'newsletters',
  'normal_items', 'pin_code_checks', 'product_templates', 'razorpay_orders',
  'return_requests', 'seo_scores', 'shipments', 'tasks', 'warehouses',
  'appearance_settings', 'homepage_settings', 'logo_settings', 'logos',
  'marketing_settings', 'social_api_settings',
];

const esc = (v) => {
  if (v === null || v === undefined) return 'NULL';
  if (typeof v === 'boolean') return v ? '1' : '0';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'object') return `'${JSON.stringify(v).replace(/'/g, "''")}'`;
  return `'${String(v).replace(/'/g, "''")}'`;
};

function getD1Columns(table) {
  try {
    const out = execSync(
      `npx wrangler d1 execute lurevi-db --remote --json --command="PRAGMA table_info(${table});"`,
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
    );
    const parsed = JSON.parse(out);
    const rows = parsed?.[0]?.results || [];
    return new Set(rows.map((r) => r.name));
  } catch {
    return new Set();
  }
}

async function run() {
  const alters = [];
  const inserts = [];

  for (const table of TABLES) {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?select=*`, {
      headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    });
    if (!res.ok) {
      console.warn(`Skipping ${table}: HTTP ${res.status}`);
      continue;
    }
    const rows = await res.json();
    console.log(`${table}: ${rows.length} rows`);
    if (rows.length === 0) continue;

    const existingCols = getD1Columns(table);
    const seenCols = new Set();
    for (const row of rows) {
      for (const col of Object.keys(row)) {
        if (!existingCols.has(col) && !seenCols.has(col)) {
          seenCols.add(col);
          alters.push(`ALTER TABLE ${table} ADD COLUMN ${col} TEXT;`);
        }
      }
      const cols = Object.keys(row);
      const vals = cols.map((c) => esc(row[c]));
      inserts.push(`INSERT OR IGNORE INTO ${table} (${cols.join(', ')}) VALUES (${vals.join(', ')});`);
    }
  }

  const all = [...alters, ...inserts];
  fs.writeFileSync('migrations/0002_data.sql', all.join('\n'));
  console.log(`Wrote ${alters.length} ALTERs and ${inserts.length} INSERTs to migrations/0002_data.sql`);
}

run().catch((err) => { console.error(err); process.exit(1); });
