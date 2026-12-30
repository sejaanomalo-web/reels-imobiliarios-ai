// uso: node spot.mjs <bundle> <out> EP=seg,seg… → quadros nos segundos pedidos + capa
import { selectComposition, renderStill, openBrowser } from "@remotion/renderer";
import fs from "node:fs";
const [bundle, out, ...eps] = process.argv.slice(2);
const browser = await openBrowser("chrome", { chromiumOptions: { headless: true } });
fs.mkdirSync(out, { recursive: true });
for (const a of eps) {
  const [ep, l] = a.split("=");
  const o = { serveUrl: bundle, inputProps: { withAudio: false }, puppeteerInstance: browser };
  const comp = await selectComposition({ ...o, id: ep });
  let i = 0;
  for (const s of l.split(",")) await renderStill({ ...o, composition: comp, frame: Math.round(+s * comp.fps), output: `${out}/${ep}_${String(i++).padStart(2, "0")}.png`, scale: 0.3 });
  await renderStill({ ...o, composition: await selectComposition({ ...o, id: `${ep}-Capa` }), frame: 0, output: `${out}/${ep}_z.png`, scale: 0.3 });
}
await browser.close({ silent: true });
