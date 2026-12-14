import { Env, json, verifyPassword, signJwt } from '../_utils';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const { email, password } = await request.json<{ email: string; password: string }>();
    if (!email || !password) return json({ error: 'Email and password required' }, 400);

    const user = await env.lurevi_db
      .prepare('SELECT id, email, password_hash, full_name, role, avatar_url FROM users WHERE email = ?')
      .bind(email.toLowerCase().trim())
      .first<any>();

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return json({ error: 'Invalid credentials' }, 401);
    }

    const secret = env.JWT_SECRET || 'lurevi-dev-secret-change-me';
    const token = await signJwt({ sub: user.id, email: user.email, role: user.role }, secret);

    const { password_hash: _, ...safeUser } = user;
    return json(
      { user: safeUser, token },
      200,
      { 'Set-Cookie': `lurevi_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800` }
    );
  } catch (err: any) {
    return json({ error: err.message || 'Login failed' }, 500);
  }
};
