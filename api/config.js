const { getMenu, setMenu } = require('../lib/store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') return res.status(200).json({ restaurantes: await getMenu() });
  if (req.method !== 'PUT') return res.status(405).json({ error: 'Método no permitido' });
  const rows = req.body && req.body.restaurantes;
  if (!Array.isArray(rows) || rows.length > 200) return res.status(400).json({ error: 'La carta debe ser una lista válida de hasta 200 locales' });
  const ids = rows.map(x => x && x.id);
  if (ids.some(x => typeof x !== 'string' || !x.trim()) || new Set(ids).size !== ids.length) return res.status(400).json({ error: 'Cada local debe tener un identificador único' });
  await setMenu(rows);
  return res.status(200).json({ ok: true, updatedAt: new Date().toISOString() });
};
