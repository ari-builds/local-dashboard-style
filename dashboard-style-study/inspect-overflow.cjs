const { chromium } = require("playwright");
const EXE = "C:\\Users\\Arian\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1254\\chrome-headless-shell-win64\\chrome-headless-shell.exe";
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: EXE });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto("file:///C:/Users/Arian/memory-observatory.html", { waitUntil: "load" });
  const wide = await page.evaluate(() => {
    const out = [];
    document.querySelectorAll("*").forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.right > innerWidth + 0.5 || r.left < -0.5) {
        const cs = getComputedStyle(el);
        out.push({
          tag: el.tagName,
          cls: el.className && String(el.className).slice(0, 80),
          id: el.id,
          left: Math.round(r.left * 10) / 10,
          right: Math.round(r.right * 10) / 10,
          w: Math.round(r.width * 10) / 10,
          scrollW: el.scrollWidth,
          clientW: el.clientWidth,
          overflowX: cs.overflowX,
          whiteSpace: cs.whiteSpace
        });
      }
    });
    return { innerWidth, docW: document.documentElement.scrollWidth, bodyW: document.body.scrollWidth, wide: out.slice(0, 40) };
  });
  console.log(JSON.stringify(wide, null, 2));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
