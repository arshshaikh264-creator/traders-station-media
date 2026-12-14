import { geoMercator, geoPath, geoCentroid } from "d3-geo";
import { feature } from "topojson-client";
import { readFileSync, writeFileSync } from "node:fs";
const topo = JSON.parse(readFileSync("node_modules/world-atlas/countries-50m.json"));
const fc = feature(topo, topo.objects.countries);
const W = 2000;
const proj = geoMercator().fitExtent([[0,0],[W,W]], {type:"MultiPoint",coordinates:[[68,7],[90,7],[90,34],[68,34]]});
const path = geoPath(proj).digits(1);
const out = [];
for (const f of fc.features) { const c = geoCentroid(f); if (c[0] < 40 || c[0] > 120 || c[1] < -5 || c[1] > 50) continue; const d = path(f); if (!d) continue; const [x, y] = proj(c); out.push({ id: f.id, n: f.properties.name, d, c: [+x.toFixed(1), +y.toFixed(1)] }); }
const P = (lon, lat) => proj([lon, lat]).map(v => +v.toFixed(1));
const pts = { mumbai: P(72.88,19.08), delhi: P(77.2,28.6), pune: P(73.86,18.52) };
writeFileSync("web/geo11.json", JSON.stringify({ W, countries: out, bal: "M0 0Z", pts }));
console.log(out.length, pts);
