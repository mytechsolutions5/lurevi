import 'server-only';
import fs from 'fs';
import path from 'path';

export interface D1Snapshot {
  products: any[];
  categories: any[];
  blog_posts: any[];
  exportedAt?: string;
}

let cached: D1Snapshot | null = null;

export function getD1Snapshot(): D1Snapshot {
  if (cached) return cached;
  try {
    const filePath = path.join(process.cwd(), '.d1-build-cache.json');
    if (fs.existsSync(filePath)) {
      cached = JSON.parse(fs.readFileSync(filePath, 'utf8'));
      return cached!;
    }
  } catch (err) {
    console.warn('Failed to read .d1-build-cache.json:', err);
  }
  return { products: [], categories: [], blog_posts: [] };
}
