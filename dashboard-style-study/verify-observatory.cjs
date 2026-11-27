const { chromium } = require("playwright");

const FILE = "file:///C:/Users/Arian/memory-observatory.html";
const EXE = "C:\\Users\\Arian\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1254\\chrome-headless-shell-win64\\chrome-headless-shell.exe";

(async () => {
  const browser = await chromium.launch({ headless: true, executablePath: EXE });
  for (const vp of [{ name: "desktop", width: 1440, height: 900 }, { name: "phone", width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    const errors = [];
    page.on("pageerror", (e) => errors.push("pageerror: " + String(e)));
    page.on("console", (m) => {
      if (m.type() === "error" && !/Failed to load resource/i.test(m.text())) errors.push("console: " + m.text());
    });
    await page.goto(FILE, { waitUntil: "load", timeout: 60000 });

    const before = await page.evaluate(() => {
      const cs = (sel) => { const el = document.querySelector(sel); return el ? getComputedStyle(el) : null; };
      const nav = cs(".pc-nav"), top = cs(".pc-top"), rail = cs(".pc-rail"), kpi = cs(".kpi"), row = cs(".trow"), action = cs(".mobile-action");
      return {
        innerWidth, innerHeight,
        docW: document.documentElement.scrollWidth,
        docH: document.documentElement.scrollHeight,
        bodyW: document.body.scrollWidth,
        rows: document.querySelectorAll(".trow").length,
        visibleRows: Array.from(document.querySelectorAll(".trow")).filter(r => !r.hidden).length,
        openItems: document.querySelectorAll("#openItems .item").length,
        opts: document.querySelectorAll(".opt").length,
        focus: document.getElementById("focusName").textContent,
        metric: document.getElementById("focusMetric").textContent,
        navPosition: nav && nav.position,
        navWidth: nav && nav.width,
        topHeight: top && top.height,
        railPosition: rail && rail.position,
        railWidth: rail && rail.width,
        kpiValueSize: kpi && getComputedStyle(document.querySelector(".kpi .k-value")).fontSize,
        rowHeight: row && row.height,
        rowRadius: row && getComputedStyle(document.querySelector(".opt")).borderRadius,
        actionDisplay: action && action.display,
        paper: getComputedStyle(document.body).backgroundColor,
        chartMode: getComputedStyle(document.getElementById("fb-mem")).display === "none" ? "chart-or-canvas" : "inline-fallback",
        status: document.getElementById("liveStatus").textContent
      };
    });

    await page.locator(".trow").nth(1).click();
    const afterRow = await page.textContent("#focusName");
    await page.locator('.chip[data-view="Needs action"]').click();
    const afterFilter = await page.evaluate(() => Array.from(document.querySelectorAll(".trow")).filter(r => !r.hidden).length);
    await page.locator('.chip[data-view="all"]').click();
    await page.locator(".opt").nth(1).click();
    const afterOpt = await page.textContent("#liveStatus");
    await page.locator("#q").fill("Lumi");
    const afterSearch = await page.evaluate(() => Array.from(document.querySelectorAll(".trow")).filter(r => !r.hidden).length);
    await page.locator("#q").fill("");
    await page.locator("#q").evaluate((el) => el.blur());
    await page.locator("#density").click().catch(() => {});
    const compact = await page.evaluate(() => document.getElementById("shell").classList.contains("compact"));
    await page.keyboard.press("3");
    const afterKey = await page.textContent("#liveStatus");
    const queue = await page.textContent("#queueCount");

    const overflow = before.docW > before.innerWidth + 1;
    console.log(JSON.stringify({
      viewport: vp.name,
      overflow,
      errors,
      before,
      interactions: { afterRow, afterFilter, afterOpt, afterSearch, compact, afterKey, queue }
    }, null, 2));
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
