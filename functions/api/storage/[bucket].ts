import { Env, json } from '../_utils';

function getBucket(env: Env, name: string): R2Bucket | null {
  if (
    name === 'lurevi' ||
    name === 'product-images' ||
    name === 'blog-images' ||
    name === 'category-images' ||
    name === 'review-images' ||
    name === 'auth-images' ||
    name === 'social-media' ||
    name === 'product-videos' ||
    name === 'homepage-hero-images' ||
    name === 'homepage-slider-images' ||
    name === 'homepage-featured-grid' ||
    name === 'homepage-categories-images' ||
    name === 'homepage-trending-images'
  ) {
    return env.R2_LUREVI;
  }
  if (name === 'lurevi-main-images' || name === 'main-images') return env.R2_MAIN_IMAGES;
  if (name === 'lurevi-pdfs' || name === 'product-pdfs') return env.R2_PDFS;
  return null;
}

export const onRequestGet: PagesFunction<Env> = async ({ params, request, env }) => {
  const bucket = getBucket(env, String(params.bucket || ''));
  if (!bucket) return json({ error: 'Unknown bucket' }, 400);

  const key = new URL(request.url).searchParams.get('key');
  if (!key) return json({ error: 'Missing key' }, 400);

  const obj = await bucket.get(key);
  if (!obj) return json({ error: 'Not found' }, 404);

  return new Response(obj.body, {
    headers: { 'Content-Type': obj.httpMetadata?.contentType || 'application/octet-stream' },
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ params, request, env }) => {
  const bucket = getBucket(env, String(params.bucket || ''));
  if (!bucket) return json({ error: 'Unknown bucket' }, 400);

  const form = await request.formData();
  const file = form.get('file') as File | null;
  const key = (form.get('key') as string) || `${Date.now()}-${file?.name || 'upload'}`;
  if (!file) return json({ error: 'Missing file' }, 400);

  await bucket.put(key, await file.arrayBuffer(), {
    httpMetadata: { contentType: file.type || 'application/octet-stream' },
  });

  return json({ key, url: `/api/storage/${params.bucket}?key=${encodeURIComponent(key)}` }, 201);
};

export const onRequestDelete: PagesFunction<Env> = async ({ params, request, env }) => {
  const bucket = getBucket(env, String(params.bucket || ''));
  if (!bucket) return json({ error: 'Unknown bucket' }, 400);

  const key = new URL(request.url).searchParams.get('key');
  if (!key) return json({ error: 'Missing key' }, 400);

  await bucket.delete(key);
  return json({ ok: true });
};
