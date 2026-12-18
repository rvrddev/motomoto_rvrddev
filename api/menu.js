const { getMenu } = require('../lib/store');
module.exports = async (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  const restaurants = await getMenu();
  return res.status(200).send(`const RESTAURANTES = ${JSON.stringify(restaurants)};`);
};
