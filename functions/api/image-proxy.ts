export const onRequestGet: PagesFunction = async ({ request }) => {
  const url = new URL(request.url).searchParams.get('url');
  if (!url || (!url.startsWith('http://') && !url.startsWith('https://'))) {
    return new Response('Invalid url', { status: 400 });
  }
  try {
    const res = await fetch(url);
    if (!res.ok) return new Response('Upstream error', { status: res.status });
    const headers = new Headers(res.headers);
    headers.set('Access-Control-Allow-Origin', '*');
    headers.set('Cache-Control', 'public, max-age=86400');
    return new Response(res.body, { status: 200, headers });
  } catch {
    return new Response('Proxy fetch failed', { status: 502 });
  }
};
