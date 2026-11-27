const { chromium } = require("playwright");
const path = require("path");

const FILE = "file:///C:/Users/Arian/.cursor/skills/dashboard-reference-style/examples/dashboard-template.html";

(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: "C:\\Users\\Arian\\AppData\\Local\\ms-playwright\\chromium_headless_shell-1254\\chrome-headless-shell-win64\\chrome-headless-shell.exe"
  });
  for (const vp of [{ name: "desktop", width: 1440, height: 900 }, { name: "phone", width: 390, height: 844 }]) {
    const page = await browser.newPage({ viewport: { width: vp.width, height: vp.height } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
    await page.goto(FILE, { waitUntil: "load" });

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
        options: document.querySelectorAll(".opt").length,
        step: document.getElementById("stepLabel").textContent,
        focus: document.getElementById("focusName").textContent,
        navPosition: nav && nav.position,
        navWidth: nav && nav.width,
        topHeight: top && top.height,
        railPosition: rail && rail.position,
        railWidth: rail && rail.width,
        kpiValueSize: kpi && getComputedStyle(document.querySelector(".kpi .k-value")).fontSize,
        rowHeight: row && row.height,
        actionDisplay: action && action.display,
        paper: getComputedStyle(document.body).backgroundColor,
        radius: row && row.borderRadius
      };
    });

    await page.locator(".trow").nth(1).click();
    const afterRow = await page.textContent("#focusName");
    await page.locator('.chip[data-filter="review"]').click();
    const afterFilter = await page.evaluate(() => Array.from(document.querySelectorAll(".trow")).filter(r => !r.hidden).length);
    await page.locator(".opt").nth(0).click();
    const afterStep = await page.textContent("#stepLabel");
    await page.locator("#density").click().catch(() => {});
    const keyBefore = await page.textContent("#stepLabel");
    await page.keyboard.press("2");
    const keyAfter = await page.textContent("#stepLabel");
    const status = await page.textContent("#liveStatus");

    const overflow = before.docW > before.innerWidth + 1;
    console.log(JSON.stringify({
      viewport: vp.name,
      overflow,
      errors,
      before,
      interactions: { afterRow, afterFilter, afterStep, keyBefore, keyAfter, status }
    }, null, 2));
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
