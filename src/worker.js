// Worker de LiteZilla Studio: sirve los archivos estáticos y la API de la biblioteca (Cloudflare D1).
const J = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json' } });

export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    if (!u.pathname.startsWith('/api/assets')) return env.ASSETS.fetch(req);
    if (!env.DB) return J({ error: 'Falta el binding D1 "DB"' }, 503);
    const id = u.pathname.split('/').filter(Boolean)[2];
    try {
      if (req.method === 'GET' && !id) {
        const q = '%' + (u.searchParams.get('q') || '') + '%';
        const cat = u.searchParams.get('cat') || '';
        const { results } = await env.DB.prepare(
          `SELECT id, name, category, thumb, w, h, created FROM assets
           WHERE name LIKE ?1 AND (?2 = '' OR category = ?2) ORDER BY created DESC LIMIT 200`
        ).bind(q, cat).all();
        return J(results);
      }
      if (req.method === 'GET' && id) {
        const row = await env.DB.prepare('SELECT * FROM assets WHERE id = ?1').bind(id).first();
        return row ? J(row) : J({ error: 'No encontrado' }, 404);
      }
      if (req.method === 'POST') {
        const b = await req.json();
        const ok = typeof b.name === 'string' && b.name.length > 0 && b.name.length <= 80
          && Number.isInteger(b.w) && Number.isInteger(b.h) && b.w > 0 && b.h > 0 && b.w <= 300 && b.h <= 300
          && typeof b.data === 'string' && b.data.length === b.w * b.h && /^[0-9ab.]+$/.test(b.data)
          && (b.thumb == null || (typeof b.thumb === 'string' && b.thumb.length < 400000 && b.thumb.startsWith('data:image/png')));
        if (!ok) return J({ error: 'Datos no válidos' }, 400);
        const nid = crypto.randomUUID();
        await env.DB.prepare('INSERT INTO assets (id, name, category, thumb, w, h, data, created) VALUES (?1,?2,?3,?4,?5,?6,?7,?8)')
          .bind(nid, b.name, String(b.category || '').slice(0, 40), b.thumb || null, b.w, b.h, b.data, Date.now()).run();
        return J({ id: nid }, 201);
      }
      if (req.method === 'DELETE' && id) {
        await env.DB.prepare('DELETE FROM assets WHERE id = ?1').bind(id).run();
        return J({ ok: true });
      }
      return J({ error: 'Método no permitido' }, 405);
    } catch (e) {
      return J({ error: 'Error del servidor' }, 500);
    }
  },
};
