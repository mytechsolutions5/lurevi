// Drop-in Cloudflare D1/R2/Auth client shim replacing @supabase/supabase-js

type Filter = { type: 'eq' | 'neq' | 'in' | 'ilike' | 'gte' | 'lte' | 'gt' | 'lt' | 'is'; col: string; val: any };

class QueryBuilder {
  private table: string;
  private filters: Filter[] = [];
  private orderCol?: string;
  private orderAsc = true;
  private limitVal?: number;
  private isSingle = false;
  private method: 'GET' | 'POST' | 'PATCH' | 'DELETE' = 'GET';
  private payload: any = null;

  constructor(table: string) {
    this.table = table;
  }

  select(_cols = '*') { return this; }
  eq(col: string, val: any) { this.filters.push({ type: 'eq', col, val }); return this; }
  neq(col: string, val: any) { this.filters.push({ type: 'neq', col, val }); return this; }
  in(col: string, val: any[]) { this.filters.push({ type: 'in', col, val }); return this; }
  ilike(col: string, val: string) { this.filters.push({ type: 'ilike', col, val }); return this; }
  gte(col: string, val: any) { this.filters.push({ type: 'gte', col, val }); return this; }
  lte(col: string, val: any) { this.filters.push({ type: 'lte', col, val }); return this; }
  gt(col: string, val: any) { this.filters.push({ type: 'gt', col, val }); return this; }
  lt(col: string, val: any) { this.filters.push({ type: 'lt', col, val }); return this; }
  is(col: string, val: any) { this.filters.push({ type: 'is', col, val }); return this; }
  order(col: string, opts?: { ascending?: boolean }) {
    this.orderCol = col;
    this.orderAsc = opts?.ascending ?? true;
    return this;
  }
  limit(n: number) { this.limitVal = n; return this; }
  single() { this.isSingle = true; return this; }
  maybeSingle() { this.isSingle = true; return this; }

  insert(data: any) { this.method = 'POST'; this.payload = Array.isArray(data) ? data[0] : data; return this; }
  update(data: any) { this.method = 'PATCH'; this.payload = data; return this; }
  upsert(data: any) { this.method = 'POST'; this.payload = Array.isArray(data) ? data[0] : data; return this; }
  delete() { this.method = 'DELETE'; return this; }

  private async exec(): Promise<{ data: any; error: any }> {
    try {
      const base = typeof window !== 'undefined' ? '' : (process.env.NEXT_PUBLIC_SITE_URL || 'https://lurevi.in');
      if (this.method === 'GET') {
        const res = await fetch(`${base}/api/db/${this.table}`);
        if (!res.ok) return { data: null, error: await res.json() };
        let rows: any[] = (await res.json()).data || [];
        for (const f of this.filters) {
          if (f.type === 'eq') rows = rows.filter((r) => r[f.col] === f.val);
          if (f.type === 'neq') rows = rows.filter((r) => r[f.col] !== f.val);
          if (f.type === 'in') rows = rows.filter((r) => f.val.includes(r[f.col]));
          if (f.type === 'ilike') {
            const needle = String(f.val).replace(/%/g, '').toLowerCase();
            rows = rows.filter((r) => String(r[f.col] || '').toLowerCase().includes(needle));
          }
          if (f.type === 'gte') rows = rows.filter((r) => r[f.col] >= f.val);
          if (f.type === 'lte') rows = rows.filter((r) => r[f.col] <= f.val);
          if (f.type === 'gt') rows = rows.filter((r) => r[f.col] > f.val);
          if (f.type === 'lt') rows = rows.filter((r) => r[f.col] < f.val);
          if (f.type === 'is') rows = rows.filter((r) => (f.val === null ? r[f.col] == null : r[f.col] === f.val));
        }
        if (this.orderCol) {
          const c = this.orderCol;
          rows.sort((a, b) => (a[c] > b[c] ? 1 : -1) * (this.orderAsc ? 1 : -1));
        }
        if (this.limitVal !== undefined) rows = rows.slice(0, this.limitVal);
        return { data: this.isSingle ? (rows[0] ?? null) : rows, error: null };
      }

      if (this.method === 'POST') {
        const res = await fetch(`${base}/api/db/${this.table}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(this.payload),
        });
        const json = await res.json();
        return res.ok ? { data: json.data, error: null } : { data: null, error: json };
      }

      const idFilter = this.filters.find((f) => f.col === 'id' && f.type === 'eq');
      const idParam = idFilter ? `?id=${encodeURIComponent(idFilter.val)}` : '';
      const res = await fetch(`${base}/api/db/${this.table}${idParam}`, {
        method: this.method,
        headers: { 'Content-Type': 'application/json' },
        body: this.method === 'PATCH' ? JSON.stringify(this.payload) : undefined,
      });
      const json = await res.json();
      return res.ok ? { data: json, error: null } : { data: null, error: json };
    } catch (error) {
      return { data: null, error };
    }
  }

  then<TResult1 = { data: any; error: any }, TResult2 = never>(
    onfulfilled?: ((value: { data: any; error: any }) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.exec().then(onfulfilled, onrejected);
  }
}

export const cloudflareClient = {
  from: (table: string) => new QueryBuilder(table),
  channel: (_name: string) => {
    const ch = {
      on: (_event: string, _filter: any, _cb?: any) => ch,
      subscribe: (_cb?: any) => ch,
      unsubscribe: () => Promise.resolve('ok'),
    };
    return ch;
  },
  removeChannel: (_channel: any) => Promise.resolve('ok'),
  auth: {
    async getUser() {
      try {
        const res = await fetch('/api/auth/me');
        const { user } = await res.json();
        return { data: { user }, error: null };
      } catch (error) {
        return { data: { user: null }, error };
      }
    },
    async getSession() {
      const { data } = await this.getUser();
      return { data: { session: data.user ? { user: data.user } : null }, error: null };
    },
    async signInWithPassword({ email, password }: { email: string; password: string }) {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      return res.ok ? { data: { user: json.user, session: { user: json.user } }, error: null } : { data: { user: null, session: null }, error: json };
    },
    async signUp({ email, password, options }: { email: string; password: string; options?: any }) {
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, full_name: options?.data?.full_name }),
      });
      const json = await res.json();
      return res.ok ? { data: { user: json.user, session: { user: json.user } }, error: null } : { data: { user: null, session: null }, error: json };
    },
    async signOut() {
      await fetch('/api/auth/logout', { method: 'POST' });
      return { error: null };
    },
    async setSession(_tokens: { access_token?: string; refresh_token?: string }) {
      return this.getSession();
    },
    async verifyOtp(params: { token_hash?: string; type?: string; phone?: string; token?: string; email?: string; userId?: string }) {
      const res = await fetch('/api/auth/otp-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: params.userId, email: params.email }),
      });
      const json = await res.json();
      return res.ok
        ? { data: { user: json.user, session: { user: json.user } }, error: null }
        : { data: { user: null, session: null }, error: { message: json.error || 'OTP session failed' } };
    },
    onAuthStateChange(_cb: any) {
      return { data: { subscription: { unsubscribe: () => {} } } };
    },
  },
  async rpc(_fn: string, _args?: Record<string, any>) {
    return { data: null, error: null };
  },
  storage: {
    from: (bucket: string) => ({
      async upload(path: string, file: File | Blob) {
        const form = new FormData();
        form.append('file', file);
        form.append('key', path);
        const res = await fetch(`/api/storage/${bucket}`, { method: 'POST', body: form });
        const json = await res.json();
        return res.ok
          ? { data: { path: json.key }, error: null }
          : { data: null, error: { message: json?.error || `Upload failed (${res.status})` } };
      },
      getPublicUrl(path: string) {
        return { data: { publicUrl: `/api/storage/${bucket}?key=${encodeURIComponent(path)}` } };
      },
      async remove(paths: string[]) {
        await Promise.all(paths.map((p) => fetch(`/api/storage/${bucket}?key=${encodeURIComponent(p)}`, { method: 'DELETE' })));
        return { data: paths, error: null };
      },
    }),
  },
};
