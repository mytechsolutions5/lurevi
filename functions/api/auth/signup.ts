import { Env, json, hashPassword, signJwt } from '../_utils';

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  try {
    const { email, password, full_name } = await request.json<{ email: string; password: string; full_name?: string }>();
    if (!email || !password) return json({ error: 'Email and password required' }, 400);

    const cleanEmail = email.toLowerCase().trim();
    const existing = await env.lurevi_db.prepare('SELECT id FROM users WHERE email = ?').bind(cleanEmail).first();
    if (existing) return json({ error: 'User already exists' }, 409);

    const id = crypto.randomUUID();
    const password_hash = await hashPassword(password);
    await env.lurevi_db
      .prepare('INSERT INTO users (id, email, password_hash, full_name, role) VALUES (?, ?, ?, ?, ?)')
      .bind(id, cleanEmail, password_hash, full_name || '', 'customer')
      .run();

    const secret = env.JWT_SECRET || 'lurevi-dev-secret-change-me';
    const token = await signJwt({ sub: id, email: cleanEmail, role: 'customer' }, secret);

    return json(
      { user: { id, email: cleanEmail, full_name: full_name || '', role: 'customer' }, token },
      201,
      { 'Set-Cookie': `lurevi_token=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800` }
    );
  } catch (err: any) {
    return json({ error: err.message || 'Signup failed' }, 500);
  }
};
