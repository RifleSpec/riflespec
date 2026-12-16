import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.goto('https://ar15discounts.com/?s=Aero+Precision+Assembled+Upper+Receiver&post_type=product', { waitUntil: 'domcontentloaded', timeout: 20000 });
await page.waitForTimeout(2500);
console.log(JSON.stringify(await page.evaluate(() => ({
  title: document.title,
  imgs: Array.from(document.querySelectorAll('img')).slice(0, 10).map(i => ({
    src: i.getAttribute('src'),
    dataSrc: i.getAttribute('data-src'),
    lazy: i.getAttribute('data-lazy-src')
  }))
})), null, 2));
await browser.close();
