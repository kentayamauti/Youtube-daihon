// LINE配信の画像（1040×1040）を作る。使い方: node scripts/line_post_image/render.cjs <入力.html> <出力.png>
const { chromium } = require('playwright');
const { resolve } = require('node:path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1040, height: 1040 } });
  await p.goto('file://' + resolve(process.argv[2]));
  await p.waitForTimeout(2500);
  await p.screenshot({ path: process.argv[3] });
  await b.close();
})();
