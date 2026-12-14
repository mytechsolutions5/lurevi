import { cloudflareClient } from '@/src/lib/cloudflareClient';

export async function createClient() {
  return cloudflareClient as any;
}

export function createStaticClient() {
  return cloudflareClient as any;
}
