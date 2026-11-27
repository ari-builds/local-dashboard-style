#!/usr/bin/env node
// Static guardrails for the dashboard-reference-style skill.
// Usage: node scripts/check-style.cjs path/to/file.html
const fs = require("fs");

const file = process.argv[2];
if (!file) {
  console.error("Usage: node check-style.cjs <file.html>");
  process.exit(2);
}
const text = fs.readFileSync(file, "utf8");
const problems = [];
const note = (ok, msg) => { if (!ok) problems.push(msg); };

const has = (re) => re.test(text);
note(has(/--paper\s*:\s*#F[23456]F[13456]F[01]/i), "missing warm paper token (--paper #F4F3F0 / #F5F4F0 / #F6F4F0 / #F3F1EB)");
note(has(/--ink\s*:\s*#1[125]1[1-9]|#22201D/i), "missing near-black ink token (--ink)");
note(has(/--accent\s*:/i), "missing single accent token (--accent)");
note(has(/border-radius\s*:\s*(1[4-9]|2[0-8])px/i), "missing 14-28px card/row radius");
note(has(/border-radius\s*:\s*999px|var\(--r-pill\)/i), "missing 999px pill radius");
note(has(/font-feature-settings\s*:\s*["']?tnum/i), "missing tabular numerals");
note(has(/@media\s*\(max-width\s*:\s*719px\)/i) || has(/@media\s*\(max-width\s*:\s*720px\)/i), "missing phone breakpoint at 719/720px");
note(has(/prefers-reduced-motion/i), "missing prefers-reduced-motion override");
note(has(/env\(safe-area-inset-bottom/i), "missing safe-area bottom inset");
note(has(/aria-live\s*=\s*["']polite/i), "missing polite live region for changing number/status");

const emoji = text.match(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu);
note(!emoji, "emoji found; use inline SVG or CSS shapes instead: " + (emoji ? emoji.slice(0, 8).join(" ") : ""));
note(!/\bSubmit\b/.test(text), "generic 'Submit' CTA found; use a specific verb");
note(!/#1e293b|#0f172a|#111827/i.test(text), "grey-blue admin palette found");
note(!/box-shadow\s*:[^;]*(0 8px|0 12px|0 20px)/i.test(text), "heavy shadow found; use hairline borders");

if (problems.length) {
  console.error("FAIL " + file);
  problems.forEach((p) => console.error(" - " + p));
  process.exit(1);
}
console.log("OK " + file);
