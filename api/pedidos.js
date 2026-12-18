const { getData } = require('../lib/store');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'GET') return res.status(405).json({ error: 'Método no permitido' });
  const data = await getData();
  return res.status(200).json({ pedidos: data.pedidos || [] });
};
