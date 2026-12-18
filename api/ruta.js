const valid = p => Array.isArray(p) && p.length === 2 && p.every(n => Number.isFinite(+n)) && Math.abs(+p[0]) <= 90 && Math.abs(+p[1]) <= 180;
const distanceKm = (a,b) => { const rad=n=>n*Math.PI/180, dLat=rad(b[0]-a[0]), dLng=rad(b[1]-a[1]); const h=Math.sin(dLat/2)**2+Math.cos(rad(a[0]))*Math.cos(rad(b[0]))*Math.sin(dLng/2)**2; return 2*6371*Math.asin(Math.sqrt(h)); };
module.exports = async (req,res) => {
  res.setHeader('Cache-Control','no-store');
  if(req.method==='GET')return res.status(200).json({servicio:'distancia local',sinConexionExterna:true});
  if(req.method!=='POST')return res.status(405).json({error:'Método no permitido'});
  const {origin,destinations}=req.body||{};
  if(!valid(origin)||!Array.isArray(destinations)||!destinations.length||destinations.length>40||!destinations.every(valid))return res.status(400).json({error:'Datos inválidos'});
  return res.status(200).json({km:destinations.map(point=>distanceKm(origin,point))});
};
