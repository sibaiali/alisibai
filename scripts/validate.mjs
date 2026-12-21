import { existsSync, readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const requiredFiles = [
  "README.md",
  "index.html",
  "spacelumin.html",
  "smartpark.html",
  "lebenslauf.html",
  "lebenslauf-software-qa.html",
  "lebenslauf-systemadministration.html",
  "cv.html",
  "cv-de.html",
  "Ali_Sibai_Lebenslauf_2026.pdf",
  "Ali_Sibai_CV_2026.pdf",
  "cv.css",
  "style.css",
  "script.js",
  "favicon.svg",
  "site.webmanifest",
  "robots.txt",
  "sitemap.xml",
  "vercel.json"
];

const failures = [];

for (const file of requiredFiles) {
  if (!existsSync(resolve(root, file))) failures.push(`Missing required file: ${file}`);
}

// Block any contradictory / fabricated tailored CV files from re-entering the public repo
for (const entry of readdirSync(root)) {
  if (/^Lebenslauf_Ali_Sibai_/i.test(entry)) {
    failures.push(`Contradictory tailored CV file must not exist in public repo: ${entry}`);
  }
}

const htmlFiles = [
  "index.html",
  "spacelumin.html",
  "smartpark.html",
  "lebenslauf.html",
  "lebenslauf-software-qa.html",
  "lebenslauf-systemadministration.html",
  "cv.html",
  "cv-de.html"
];
const htmlByFile = Object.fromEntries(
  htmlFiles.map((file) => [file, readFileSync(resolve(root, file), "utf8")])
);

const deFiles = new Set([
  "lebenslauf.html",
  "lebenslauf-software-qa.html",
  "lebenslauf-systemadministration.html",
  "cv-de.html"
]);

for (const [file, html] of Object.entries(htmlByFile)) {
  const expectedLang = deFiles.has(file) ? "de" : "en";
  if (!new RegExp(`<html\\s+lang="${expectedLang}"`, "i").test(html)) {
    failures.push(`${file}: missing ${expectedLang} language declaration`);
  }
  if (!/<main[\s>]/i.test(html)) failures.push(`${file}: missing main landmark`);
  if ((html.match(/<h1[\s>]/gi) || []).length !== 1) failures.push(`${file}: expected exactly one h1`);
  if (!/<meta\s+name="tdm-reservation"\s+content="1"/i.test(html)) {
    failures.push(`${file}: missing EU TDM reservation meta tag`);
  }

  const ids = new Set(Array.from(html.matchAll(/\sid="([^"]+)"/g), (match) => match[1]));
  const duplicateIds = Array.from(html.matchAll(/\sid="([^"]+)"/g), (match) => match[1])
    .filter((id, index, all) => all.indexOf(id) !== index);
  if (duplicateIds.length) failures.push(`${file}: duplicate ids: ${[...new Set(duplicateIds)].join(", ")}`);

  const attributes = Array.from(html.matchAll(/\s(?:href|src)="([^"]+)"/g), (match) => match[1]);
  for (const target of attributes) {
    if (/^(?:https?:|mailto:|tel:|data:)/i.test(target)) continue;
    if (target.startsWith("#")) {
      if (!ids.has(target.slice(1))) failures.push(`${file}: missing fragment target ${target}`);
      continue;
    }

    const [path, fragment] = target.split("#");
    if (path && !existsSync(resolve(root, path.replace(/^\//, "")))) {
      failures.push(`${file}: missing local target ${path}`);
    }
    if (fragment && htmlByFile[path] && !new RegExp(`\\sid=["']${fragment}["']`).test(htmlByFile[path])) {
      failures.push(`${file}: missing cross-page fragment ${target}`);
    }
  }
}

const prohibitedClaims = [
  /TrialAtlas/i,
  /Proprietary\s*·\s*UrhG/i,
  /Proprietär\s*·\s*UrhG/i,
  /QA Automation Engineer/i,
  /Full-Stack-Webanwendung/i,
  /01\.09\.2027/i,
  /01\.\s*März\s*2027/i,
  /01\s+March\s+2027/i,
  /AZ-104/i,
  /DP-203/i,
  /DP-600/i,
  /SAA-C03/i,
  /AI-102/i,
  /MB-820/i,
  /senior computer engineering student/i,
  /expected graduation/i,
  /next mistake/i,
  /proprietary algorithm/i,
  /T[ÜU]B[İI]TAK/i,
  /AES-256/i,
  /KVKK compliance/i,
  /looking for an internship/i,
  /Based in Istanbul/i,
  /Psychology Intern/i,
  /CE472/i,
  /Behavioral NLP Testing/i,
  /41\/41/i,
  /strafrechtlich verfolgt/i,
  /regulärer Wechsel/i,
  /3 IT &amp; engineering stations/i
];

for (const [file, content] of Object.entries(htmlByFile)) {
  for (const claim of prohibitedClaims) {
    if (claim.test(content)) failures.push(`${file}: prohibited or outdated claim matched ${claim}`);
  }
}

const indexHtml = htmlByFile["index.html"];
const cvDe = htmlByFile["lebenslauf-software-qa.html"];
const cvEn = htmlByFile["cv.html"];

if (!indexHtml.includes("Junior IT &amp; Software Specialist")) {
  failures.push("index.html: missing updated main title");
}
if (!indexHtml.includes("BFD permit; change to work/Blue Card permit planned upon employment contract")) {
  failures.push("index.html: missing updated Residence wording in Recruiter brief");
}
if (!indexHtml.includes("Ali_Sibai_Lebenslauf_2026.pdf") || !indexHtml.includes("Ali_Sibai_CV_2026.pdf")) {
  failures.push("index.html: missing direct links to both official ATS PDFs");
}
if (!indexHtml.includes("© 2026 Ali Sibai · Marburg, Hessen, Germany · No cookies, no trackers.")) {
  failures.push("index.html: missing clean footer wording");
}

for (const [file, html] of [
  ["lebenslauf-software-qa.html", cvDe],
  ["cv.html", cvEn]
]) {
  if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(html)) {
    failures.push(`${file}: missing noindex, nofollow meta tag`);
  }
  if (!html.includes("Intermediate SQL (2024)")) {
    failures.push(`${file}: missing Intermediate SQL (2024) certificate`);
  }
  if (!html.includes("AZ-900")) {
    failures.push(`${file}: missing AZ-900 in-progress line`);
  }
  if (!html.includes("+49 177 6763484")) {
    failures.push(`${file}: missing phone number`);
  }
}

if (!cvDe.includes("Bewerbung als Junior IT-Mitarbeiter")) {
  failures.push("lebenslauf-software-qa.html: missing German target role");
}
if (!cvDe.includes("Frühjahr/Sommer 2026 (Projektpraktikum)")) {
  failures.push("lebenslauf-software-qa.html: missing CBI date wording");
}
if (!cvDe.includes("Sommer 2025 (Intensiv-Praxisprojekt)")) {
  failures.push("lebenslauf-software-qa.html: missing Hilton date wording");
}
if (!cvDe.includes("HMAC-SHA256-Datenschutz-Tokens")) {
  failures.push("lebenslauf-software-qa.html: missing SmartPark token wording");
}
if (cvDe.indexOf("CBI (Compagnie Bureautique et Informatique)") > cvDe.indexOf("DoubleTree by Hilton")) {
  failures.push("lebenslauf-software-qa.html: CBI must appear before DoubleTree by Hilton");
}
if (cvDe.indexOf("DoubleTree by Hilton") > cvDe.indexOf("Universitätsklinikum Gießen und Marburg (UKGM)")) {
  failures.push("lebenslauf-software-qa.html: DoubleTree by Hilton must appear before UKGM BFD");
}

JSON.parse(readFileSync(resolve(root, "site.webmanifest"), "utf8"));

if (failures.length) {
  console.error("Portfolio validation failed:\n" + failures.map((failure) => `- ${failure}`).join("\n"));
  process.exit(1);
}

console.log(`Portfolio validation passed: ${requiredFiles.length} required files, 2 official ATS PDFs, ${htmlFiles.length} HTML documents verified with zero red flags.`);
