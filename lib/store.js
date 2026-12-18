const fs = require('node:fs/promises');
const path = require('node:path');

const dataDir = path.join(__dirname, '..', 'data');
const menuFile = path.join(dataDir, 'restaurantes.json');
const storeFile = path.join(dataDir, 'datos.json');
let pending = Promise.resolve();

async function readJson(file, fallback) {
  try { return JSON.parse(await fs.readFile(file, 'utf8')); }
  catch (error) { if (error.code === 'ENOENT') return fallback; throw error; }
}
async function writeJson(file, value) {
  await fs.mkdir(dataDir, { recursive: true });
  const temp = `${file}.tmp`;
  await fs.writeFile(temp, `${JSON.stringify(value, null, 2)}\n`, 'utf8');
  await fs.rename(temp, file);
}
function update(change) {
  const task = pending.then(async () => {
    const data = await readJson(storeFile, { profile: null, favorites: { productos: [], locales: [] }, pedidos: [], eventos: [] });
    const result = await change(data);
    await writeJson(storeFile, data);
    return result;
  });
  pending = task.catch(() => {});
  return task;
}
module.exports = {
  readJson, writeJson,
  getMenu: () => readJson(menuFile, require('../api/default-data.json')),
  setMenu: rows => writeJson(menuFile, rows),
  setMenuIfMissing: async () => { try { await fs.access(menuFile); } catch (error) { if (error.code !== 'ENOENT') throw error; await writeJson(menuFile, require('../api/default-data.json')); } },
  setDataIfMissing: async () => { try { await fs.access(storeFile); } catch (error) { if (error.code !== 'ENOENT') throw error; await writeJson(storeFile, { profile: null, favorites: { productos: [], locales: [] }, pedidos: [], eventos: [] }); } },
  getData: async () => readJson(storeFile, { profile: null, favorites: { productos: [], locales: [] }, pedidos: [], eventos: [] }),
  update
};
