import fs from 'fs';
import { execSync } from 'child_process';

function queryD1(sql) {
  const stdout = execSync(
    `npx wrangler d1 execute lurevi-db --remote --json --command="${sql.replace(/"/g, '\\"')}"`,
    { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024, stdio: ['ignore', 'pipe', 'pipe'] }
  );
  const parsed = JSON.parse(stdout);
  return parsed?.[0]?.results || [];
}

function parseJsonFields(row, fields) {
  const out = { ...row };
  for (const f of fields) {
    if (typeof out[f] === 'string') {
      try {
        out[f] = JSON.parse(out[f]);
      } catch {
        // leave as string if not valid JSON
      }
    }
  }
  return out;
}

console.log('Exporting D1 snapshot from lurevi-db...');

const products = queryD1(
  "SELECT id, title, slug, description, price, compare_at_price, categories, tags, images, main_image, variants, dimensions, medium, gender, stock_quantity, sku, status, is_featured, is_bestseller, seo_title, seo_description, updated_at, created_at FROM products WHERE status = 'active';"
).map((r) => parseJsonFields(r, ['categories', 'tags', 'images', 'variants']));

if (products.length === 0) {
  console.error('❌ D1 snapshot returned 0 active products! Aborting build.');
  process.exit(1);
}

const categories = queryD1(
  "SELECT id, name, slug, description, image, image_url, status, updated_at FROM categories WHERE status = 'active' OR status IS NULL;"
);

const blog_posts = queryD1(
  "SELECT id, title, slug, excerpt, content, cover_image, author, tags, status, published_at, seo_title, seo_description, updated_at, created_at FROM blog_posts WHERE status = 'published';"
).map((r) => parseJsonFields(r, ['tags']));

const snapshot = { products, categories, blog_posts, exportedAt: new Date().toISOString() };
fs.writeFileSync('.d1-build-cache.json', JSON.stringify(snapshot));

console.log(`✅ Wrote .d1-build-cache.json (${products.length} products, ${categories.length} categories, ${blog_posts.length} blog posts)`);
