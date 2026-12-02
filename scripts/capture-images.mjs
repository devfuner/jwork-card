// print/*.html 명함을 PNG로 캡처한다.
// - images/card-*.png : 명함 단독 이미지 (따로 보내기·저장용, 4배 해상도)
// - images/og-*.png   : 링크 미리보기(og:image)용 1200×630, 남색 배경 가운데에 뒷면
import { chromium } from 'playwright';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const url = (f) => 'file://' + path.join(root, f);
const out = (f) => path.join(root, 'images', f);

const cards = [
  { src: 'print/front.html', name: 'card-front.png' },
  { src: 'print/back-ceo.html', name: 'card-back-ceo.png', og: 'og-ceo.png' },
  { src: 'print/back-manager.html', name: 'card-back-manager.png', og: 'og-manager.png' },
];

const browser = await chromium.launch({ channel: 'chrome' });

for (const c of cards) {
  // 명함 단독: 340×189 → 1360×756
  const page = await browser.newPage({ viewport: { width: 340, height: 189 }, deviceScaleFactor: 4 });
  await page.goto(url(c.src), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out(c.name) });
  await page.close();

  if (!c.og) continue;
  // 미리보기: 1200×630 캔버스, 명함 2.8배(952×529)
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await og.goto(url(c.src), { waitUntil: 'networkidle' });
  await og.addStyleTag({ content: `
    body{width:1200px;height:630px;background:#14284B;display:flex;align-items:center;justify-content:center}
    body>div{zoom:2.8;box-shadow:0 2px 8px rgba(0,0,0,.35)}` });
  await og.evaluate(() => document.fonts.ready);
  await og.screenshot({ path: out(c.og) });
  await og.close();
}

await browser.close();
console.log('images/ 에 저장 완료');
