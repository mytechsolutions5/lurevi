import { getD1Snapshot } from '@/src/lib/d1BuildCache';

class SnapshotQuery {
  private table: string;
  private filters: Array<{ type: string; col: string; val: any }> = [];
  private limitVal?: number;
  private isSingle = false;

  constructor(table: string) {
    this.table = table;
  }

  select(_cols = '*') { return this; }
  eq(col: string, val: any) { this.filters.push({ type: 'eq', col, val }); return this; }
  neq(col: string, val: any) { this.filters.push({ type: 'neq', col, val }); return this; }
  in(col: string, val: any[]) { this.filters.push({ type: 'in', col, val }); return this; }
  order(_col: string, _opts?: any) { return this; }
  limit(n: number) { this.limitVal = n; return this; }
  single() { this.isSingle = true; return this; }
  maybeSingle() { this.isSingle = true; return this; }

  private exec() {
    const snap = getD1Snapshot();
    let rows: any[] = (snap as any)[this.table] || [];
    for (const f of this.filters) {
      if (f.type === 'eq') rows = rows.filter((r) => r[f.col] === f.val);
      if (f.type === 'neq') rows = rows.filter((r) => r[f.col] !== f.val);
      if (f.type === 'in') rows = rows.filter((r) => f.val.includes(r[f.col]));
    }
    if (this.limitVal !== undefined) rows = rows.slice(0, this.limitVal);
    return { data: this.isSingle ? (rows[0] ?? null) : rows, error: null };
  }

  then<TResult1 = { data: any; error: any }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: any }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return Promise.resolve(this.exec()).then(onfulfilled, onrejected);
  }
}

const snapshotClient = {
  from: (table: string) => new SnapshotQuery(table),
};

export async function createClient() {
  return snapshotClient as any;
}

export function createStaticClient() {
  return snapshotClient as any;
}
