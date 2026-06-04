// Comprehensive responsive audit across every route + viewport.
// Reports horizontal overflow, oversized elements, clipped text, image
// aspect issues, and captures screenshots for visual review.

const { chromium } = require('playwright')
const fs = require('fs')

const TARGET = process.env.TARGET_URL || 'http://localhost:3001'
const OUT = process.env.OUT_DIR || 'C:/Users/General/AppData/Local/Temp/audit'
if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true })

const VIEWPORTS = [
  { name: 'mobile-320', w: 320, h: 720 },
  { name: 'mobile-375', w: 375, h: 740 },
  { name: 'mobile-414', w: 414, h: 800 },
  { name: 'tablet-portrait-768', w: 768, h: 1024 },
  { name: 'tablet-portrait-820', w: 820, h: 1100 },
  { name: 'tablet-landscape-1024', w: 1024, h: 768 },
  { name: 'small-laptop-1280', w: 1280, h: 800 },
  { name: 'desktop-1440', w: 1440, h: 900 },
  { name: 'large-desktop-1920', w: 1920, h: 1080 },
]

const ROUTES = [
  '/',
  '/about',
  '/events',
  '/events/downtown-womens-republican-meeting',
  '/volunteer',
  '/contact',
  '/privacy-policy',
  '/terms-of-service',
]

async function auditPage(page, route, vp) {
  await page.goto(TARGET + route, { waitUntil: 'domcontentloaded', timeout: 25000 })
  await page.waitForTimeout(800)
  // Trigger any in-viewport animations
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  await page.waitForTimeout(400)

  const data = await page.evaluate(() => {
    const html = document.documentElement
    const body = document.body
    const vw = window.innerWidth
    const vh = window.innerHeight
    const horizontalOverflow = html.scrollWidth - vw
    const verticalScrollable = body.scrollHeight - vh

    // Find elements wider than viewport (a common cause of horizontal scroll)
    const all = Array.from(document.querySelectorAll('body *'))
    const wide = []
    for (const el of all) {
      const r = el.getBoundingClientRect()
      if (r.width > vw + 1 && r.height > 0) {
        const cs = getComputedStyle(el)
        // Skip elements that intentionally overflow off-screen (marquee)
        if (cs.position === 'absolute' && (r.right > vw || r.left < 0)) {
          // still record but mark
          wide.push({
            tag: el.tagName.toLowerCase(),
            cls: (el.className || '').toString().slice(0, 80),
            w: Math.round(r.width),
            x: Math.round(r.left),
            id: el.id || null,
            absolute: true,
          })
          continue
        }
        wide.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || '').toString().slice(0, 80),
          w: Math.round(r.width),
          x: Math.round(r.left),
          id: el.id || null,
        })
      }
    }

    // Detect any element whose right edge exceeds viewport (contributes to overflow)
    const bleed = []
    for (const el of all) {
      const r = el.getBoundingClientRect()
      if (r.right > vw + 1 && r.width > 0 && r.height > 0) {
        const cs = getComputedStyle(el)
        if (cs.position === 'fixed') continue
        bleed.push({
          tag: el.tagName.toLowerCase(),
          cls: (el.className || '').toString().slice(0, 60),
          right: Math.round(r.right),
          overflow: Math.round(r.right - vw),
        })
      }
    }
    // Top offenders only
    bleed.sort((a, b) => b.overflow - a.overflow)

    // Check images: any with intrinsic ratio drift > 5% from rendered ratio
    const imgIssues = []
    for (const img of document.querySelectorAll('img')) {
      if (!img.complete || img.naturalWidth === 0) continue
      const r = img.getBoundingClientRect()
      if (r.width === 0 || r.height === 0) continue
      const intrinsic = img.naturalWidth / img.naturalHeight
      const rendered = r.width / r.height
      const drift = Math.abs(intrinsic - rendered) / intrinsic
      if (drift > 0.05) {
        const cs = getComputedStyle(img)
        // object-fit cover/contain handles this; only flag if neither
        if (cs.objectFit === 'fill' || cs.objectFit === 'none' || cs.objectFit === '') {
          imgIssues.push({
            src: img.src.slice(0, 60),
            renderedRatio: rendered.toFixed(2),
            intrinsicRatio: intrinsic.toFixed(2),
            drift: (drift * 100).toFixed(0) + '%',
            objectFit: cs.objectFit,
          })
        }
      }
    }

    // Buttons: detect any button taller than 96px (oversized) or wider than 90% of viewport on small screens
    const btnIssues = []
    for (const b of document.querySelectorAll('button, a[role="button"]')) {
      const r = b.getBoundingClientRect()
      if (r.height > 96 || (vw < 480 && r.width > vw * 0.96 && r.width > 200)) {
        btnIssues.push({
          text: (b.innerText || '').trim().slice(0, 30),
          w: Math.round(r.width),
          h: Math.round(r.height),
        })
      }
    }

    // Text overflow (clipped without ellipsis)
    const textIssues = []
    for (const el of document.querySelectorAll('h1, h2, h3, p')) {
      if (el.scrollWidth > el.clientWidth + 1) {
        const cs = getComputedStyle(el)
        if (cs.textOverflow !== 'ellipsis' && cs.overflow !== 'hidden') {
          textIssues.push({
            tag: el.tagName.toLowerCase(),
            text: (el.innerText || '').trim().slice(0, 40),
            scrollW: el.scrollWidth,
            clientW: el.clientWidth,
          })
        }
      }
    }

    return {
      vw,
      vh,
      horizontalOverflow,
      verticalScrollable,
      wide: wide.slice(0, 10),
      bleed: bleed.slice(0, 10),
      imgIssues,
      btnIssues,
      textIssues,
    }
  })

  return data
}

;(async () => {
  const browser = await chromium.launch({ headless: true })
  const page = await browser.newPage()
  const report = []

  for (const vp of VIEWPORTS) {
    await page.setViewportSize({ width: vp.w, height: vp.h })
    for (const route of ROUTES) {
      try {
        const data = await auditPage(page, route, vp)
        const issue = {
          vp: vp.name,
          route,
          horizontalOverflow: data.horizontalOverflow,
          bleedCount: data.bleed.length,
          imgIssueCount: data.imgIssues.length,
          btnIssueCount: data.btnIssues.length,
          textIssueCount: data.textIssues.length,
          bleed: data.bleed.slice(0, 5),
          imgIssues: data.imgIssues,
          btnIssues: data.btnIssues,
          textIssues: data.textIssues,
        }
        report.push(issue)

        const flag = data.horizontalOverflow > 1 ? 'OVERFLOW' : 'ok'
        const ng = (data.imgIssues.length + data.btnIssues.length + data.textIssues.length)
        console.log(
          `${flag.padEnd(8)} ${vp.name.padEnd(22)} ${route.padEnd(50)} ` +
            `overflow=${data.horizontalOverflow}px bleed=${data.bleed.length} issues=${ng}`,
        )
        // Take a screenshot for any failing case
        if (data.horizontalOverflow > 1 || ng > 0) {
          const safe = route.replace(/[/\\]/g, '_').replace(/^_/, '') || 'home'
          await page.screenshot({
            path: `${OUT}/${vp.name}-${safe}.png`,
            fullPage: false,
          })
        }
      } catch (e) {
        console.log(`ERROR ${vp.name} ${route}: ${e.message.split('\n')[0]}`)
        report.push({ vp: vp.name, route, error: e.message })
      }
    }
  }

  fs.writeFileSync(`${OUT}/report.json`, JSON.stringify(report, null, 2))

  // Aggregate summary
  console.log('\n=== AGGREGATE ===')
  const overflowing = report.filter((r) => (r.horizontalOverflow || 0) > 1)
  const withImgIssues = report.filter((r) => (r.imgIssueCount || 0) > 0)
  const withBtnIssues = report.filter((r) => (r.btnIssueCount || 0) > 0)
  const withTextIssues = report.filter((r) => (r.textIssueCount || 0) > 0)
  console.log(`Horizontal overflow:  ${overflowing.length} / ${report.length}`)
  console.log(`Image issues:         ${withImgIssues.length} / ${report.length}`)
  console.log(`Oversized buttons:    ${withBtnIssues.length} / ${report.length}`)
  console.log(`Text overflow:        ${withTextIssues.length} / ${report.length}`)

  if (overflowing.length > 0) {
    console.log('\nWorst overflow offenders:')
    const sorted = [...overflowing].sort((a, b) => b.horizontalOverflow - a.horizontalOverflow)
    for (const r of sorted.slice(0, 15)) {
      console.log(`  ${r.vp} ${r.route} +${r.horizontalOverflow}px`)
      for (const b of (r.bleed || []).slice(0, 3)) {
        console.log(`    ${b.tag}.${b.cls} +${b.overflow}px`)
      }
    }
  }

  if (withImgIssues.length > 0) {
    console.log('\nImage issues:')
    for (const r of withImgIssues.slice(0, 8)) {
      for (const i of r.imgIssues) {
        console.log(`  ${r.vp} ${r.route} drift=${i.drift} fit=${i.objectFit}`)
      }
    }
  }

  if (withBtnIssues.length > 0) {
    console.log('\nButton sizing issues:')
    for (const r of withBtnIssues.slice(0, 8)) {
      for (const b of r.btnIssues) {
        console.log(`  ${r.vp} ${r.route} "${b.text}" ${b.w}x${b.h}px`)
      }
    }
  }

  if (withTextIssues.length > 0) {
    console.log('\nText overflow:')
    for (const r of withTextIssues.slice(0, 8)) {
      for (const t of r.textIssues) {
        console.log(`  ${r.vp} ${r.route} <${t.tag}> "${t.text}" ${t.scrollW}>${t.clientW}`)
      }
    }
  }

  await browser.close()
})()
