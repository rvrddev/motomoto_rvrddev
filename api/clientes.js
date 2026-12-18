const { getData, update } = require('../lib/store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!['GET', 'POST', 'DELETE'].includes(req.method)) return res.status(405).json({ error: 'Método no permitido' });
  if (req.method === 'GET') return res.status(200).json({ ok: true, profile: (await getData()).profile });
  if (req.method === 'DELETE') { await update(data => { data.profile = null; data.favorites = { productos: [], locales: [] }; data.pedidos = []; }); return res.status(200).json({ ok: true }); }
  const { nombre, telefono, referencia, lat, lng } = req.body || {};
  const digits = String(telefono || '').replace(/\D/g, '').replace(/^51(?=9\d{8}$)/, '');
  if (String(nombre || '').trim().length < 2 || String(nombre).trim().length > 120 || !/^9\d{8}$/.test(digits)) return res.status(400).json({ error: 'Nombre o celular inválido' });
  if (referencia != null && (typeof referencia !== 'string' || referencia.length > 300)) return res.status(400).json({ error: 'Referencia inválida' });
  const hasLat = lat != null, hasLng = lng != null;
  if (hasLat !== hasLng || (hasLat && (!Number.isFinite(+lat) || !Number.isFinite(+lng) || Math.abs(+lat) > 90 || Math.abs(+lng) > 180))) return res.status(400).json({ error: 'Ubicación inválida' });
  const profile = { nombre: String(nombre).trim(), telefono: digits, referencia: referencia || null, lat: hasLat ? +lat : null, lng: hasLng ? +lng : null };
  await update(data => { data.profile = profile; });
  return res.status(200).json({ ok: true, profile });
};
