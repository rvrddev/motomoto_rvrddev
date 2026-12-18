const { getData, update } = require('../lib/store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'PUT'].includes(req.method)) return res.status(405).json({ error: 'Método no permitido' });
  if (req.method === 'GET') { const data = await getData(); return res.status(200).json(data.favorites || { productos: [], locales: [] }); }
  const { type, key, active } = req.body || {};
  if (!['producto', 'local'].includes(type) || typeof key !== 'string' || !key || typeof active !== 'boolean') return res.status(400).json({ error: 'Favorito inválido' });
  await update(data => {
    data.favorites ||= { productos: [], locales: [] };
    const list = type === 'producto' ? data.favorites.productos : data.favorites.locales;
    const next = new Set(Array.isArray(list) ? list : []);
    if (active) next.add(key); else next.delete(key);
    if (type === 'producto') data.favorites.productos = [...next]; else data.favorites.locales = [...next];
  });
  return res.status(200).json({ ok: true });
};
