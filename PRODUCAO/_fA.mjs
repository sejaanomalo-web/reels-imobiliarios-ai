// uso: node folha.mjs <bundleDir> <outDir> EP1 EP2 ...  → 12 quadros por episódio (sem áudio)
import { selectComposition, renderStill, openBrowser } from "@remotion/renderer";
import fs from "node:fs";
const [bundle, out, ...eps] = process.argv.slice(2);
const browser = await openBrowser("chrome", { chromiumOptions: { headless: true } });
for (const ep of eps) {
  const comp = await selectComposition({ serveUrl: bundle, id: ep, inputProps: { withAudio: false }, puppeteerInstance: browser });
  const n = 12, d = comp.durationInFrames;
  fs.mkdirSync(`${out}/${ep}`, { recursive: true });
  for (let i = 0; i < n; i++) {
    const f = Math.min(d - 1, Math.round((i + 0.5) * d / n));
    await renderStill({ serveUrl: bundle, composition: comp, frame: f, output: `${out}/${ep}/q${String(i).padStart(2, "0")}_${f}.png`, inputProps: { withAudio: false }, puppeteerInstance: browser, scale: 0.5 });
  }
  console.log("ok", ep);
}
await browser.close({ silent: true });
