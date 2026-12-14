import { json } from '../_utils';

export const onRequestPost: PagesFunction = async () => {
  return json(
    { ok: true },
    200,
    { 'Set-Cookie': 'lurevi_token=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0' }
  );
};
