const { chromium } = require("playwright");
const EXE = "C:\\Users\\Arian\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1254\\chrome-headless-shell-win64\\chrome-headless-shell.exe";
const FILE = "file:///C:/Users/Arian/memory-observatory.html";
(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: EXE });
  for (const vp of [
    { name: "desktop-1440", width: 1440, height: 900 },
    { name: "laptop-1280", width: 1280, height: 800 },
    { name: "tablet-1024", width: 1024, height: 768 },
    { name: "phone-390", width: 390, height: 844 }
  ]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    await page.route("**/chart.js@4.5.1*", route => route.abort());
    const errors = [];
    page.on("pageerror", e => errors.push("pageerror: " + String(e)));
    page.on("console", m => { if (m.type() === "error" && !/Failed to load resource/i.test(m.text())) errors.push("console: " + m.text()); });
    await page.goto(FILE, { waitUntil: "load" });
    const r = await page.evaluate(() => ({
      innerWidth, docW: document.documentElement.scrollWidth,
      fallbackVisible: getComputedStyle(document.getElementById("fb-mem")).display !== "none",
      ring: !!document.querySelector("#fb-mem .fb-ring"),
      rows: document.querySelectorAll(".trow").length,
      openItems: document.querySelectorAll("#openItems .item").length,
      navWidth: getComputedStyle(document.querySelector(".pc-nav")).width,
      railPosition: getComputedStyle(document.querySelector(".pc-rail")).position
    }));
    console.log(JSON.stringify({ viewport: vp.name, overflow: r.docW > r.innerWidth + 1, errors, ...r }, null, 2));
    await page.close();
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
