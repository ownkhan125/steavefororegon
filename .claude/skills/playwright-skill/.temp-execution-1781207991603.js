const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const CAMPAIGN_ROOT = 'C:/Users/General/Documents/GitHub/Steavefororegon/campaign';
const OUT_DIR = 'C:/Users/General/AppData/Local/Temp/campaign-renders';
if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const page = await ctx.newPage();

  const feedFiles = fs.readdirSync(path.join(CAMPAIGN_ROOT, 'feed')).filter(f => f.endsWith('.html'));
  const storyFiles = fs.readdirSync(path.join(CAMPAIGN_ROOT, 'stories')).filter(f => f.endsWith('.html'));

  // Feed (1080x1080)
  await page.setViewportSize({ width: 1080, height: 1080 });
  for (const f of feedFiles) {
    const full = path.join(CAMPAIGN_ROOT, 'feed', f);
    const url = 'file:///' + full.replace(/\\/g, '/');
    console.log('FEED →', f);
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(800);
    const el = await page.locator('.canvas').first();
    await el.screenshot({ path: path.join(OUT_DIR, 'feed_' + f.replace('.html','.png')) });
  }

  // Stories (1080x1920)
  await page.setViewportSize({ width: 1080, height: 1920 });
  for (const f of storyFiles) {
    const full = path.join(CAMPAIGN_ROOT, 'stories', f);
    const url = 'file:///' + full.replace(/\\/g, '/');
    console.log('STORY →', f);
    await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(800);
    const el = await page.locator('.canvas').first();
    await el.screenshot({ path: path.join(OUT_DIR, 'story_' + f.replace('.html','.png')) });
  }

  await browser.close();
  console.log('✅ Done. Renders in:', OUT_DIR);
})().catch(e => { console.error(e); process.exit(1); });
