import { Env, json, getCookie, verifyJwt } from '../_utils';

export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const token = getCookie(request, 'lurevi_token') || request.headers.get('Authorization')?.replace('Bearer ', '');
  if (!token) return json({ user: null }, 200);

  const secret = env.JWT_SECRET || 'lurevi-dev-secret-change-me';
  const payload = await verifyJwt(token, secret);
  if (!payload?.sub) return json({ user: null }, 200);

  const user = await env.lurevi_db
    .prepare('SELECT id, email, full_name, phone, role, avatar_url, created_at FROM users WHERE id = ?')
    .bind(payload.sub)
    .first();

  return json({ user: user || null }, 200);
};
