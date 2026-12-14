import { cloudflareClient } from '@/src/lib/cloudflareClient';

export function createClient() {
  return cloudflareClient as any;
}
