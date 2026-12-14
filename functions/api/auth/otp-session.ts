import { Env, json, signJwt } from '../_utils';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const { userId, email } = await request.json<{ userId?: string; email?: string }>();
    if (!userId && !email) {
      return json({ error: 'userId or email required' }, 400);
    }

    const user = await env.lurevi_db
      .prepare('SELECT id, email, full_name, role, avatar_url FROM users WHERE id = ? OR email = ?')
      .bind(userId || '', (email || '').toLowerCase().trim())
      .first<any>();

    if (!user) {
      return json({ error: 'User not found' }, 404);
    }

    const secret = env.JWT_SECRET || 'lurevi-dev-secret-change-me';
    const token = await signJwt({ sub: user.id, email: user.email, role: user.role }, secret);

    return json(
      { user, token },
      200,
      { 'Set-Cookie': `lurevi_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800` }
    );
  } catch (err: any) {
    return json({ error: err.message || 'OTP session failed' }, 500);
  }
};
