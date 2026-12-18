const { update } = require('../lib/store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'Método no permitido' });
  const { tipo, dato } = req.body || {};
  if (!['pedido', 'paquete', 'reclamo'].includes(tipo) || !dato || typeof dato !== 'object' || Array.isArray(dato)) return res.status(400).json({ error: 'Registro inválido' });
  const id = `${tipo}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  await update(data => {
    data.eventos ||= [];
    data.eventos.push({ id, tipo, creado: new Date().toISOString(), dato });
    if (tipo === 'pedido') { data.pedidos ||= []; data.pedidos.unshift({ ...dato, localId: id }); data.pedidos = data.pedidos.slice(0, 200); }
  });
  return res.status(201).json({ ok: true, id });
};
