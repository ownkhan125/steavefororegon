const { chromium } = require('playwright');
const TARGET = 'http://localhost:3001';
const OUTDIR = 'C:/Users/General/AppData/Local/Temp';

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  const visit = async (url) => {
    await page.goto(`${TARGET}${url}`, { waitUntil: 'load', timeout: 30000 });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y <= h; y += 300) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(100);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForFunction(() => {
      const frames = Array.from(document.querySelectorAll('iframe'));
      if (!frames.length) return true;
      return frames.every((f) => {
        try { return f.contentDocument?.readyState === 'complete'; } catch { return true; }
      });
    }, { timeout: 12000 }).catch(() => {});
    await page.waitForTimeout(900);
  };

  // Mobile: hero (top of viewport)
  await page.setViewportSize({ width: 390, height: 844 });
  await visit('/social-media-posts');
  await page.screenshot({ path: `${OUTDIR}/social-m1-hero.png`, fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUTDIR}/social-m2-filters.png`, fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 1100));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUTDIR}/social-m3-cards.png`, fullPage: false });

  // Mobile detail
  await visit('/social-media-posts/story-01-portrait-hero');
  await page.screenshot({ path: `${OUTDIR}/social-m4-detail-hero.png`, fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 400));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUTDIR}/social-m5-detail-preview.png`, fullPage: false });
  await page.evaluate(() => window.scrollTo(0, 1100));
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${OUTDIR}/social-m6-detail-spec.png`, fullPage: false });

  // Mobile modal
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  const btn = page.getByRole('button', { name: /view full size/i });
  if (await btn.count()) {
    // Need to scroll to the button first
    await btn.scrollIntoViewIfNeeded();
    await btn.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: `${OUTDIR}/social-m7-modal.png`, fullPage: false });
  }

  await browser.close();
})();
