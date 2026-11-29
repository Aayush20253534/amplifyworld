// Run after releasing the changed paths to the verified production domain.
import { readFileSync } from "node:fs";

const origin = "https://www.amplifyworld.in";
const key = "b33b79dfb57265633b8fac267d5ca2ff";
const paths = [...new Set(process.argv.slice(2))];
if (!paths.length || paths.some(path => !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path))) {
  throw new Error("Pass the changed canonical paths, for example /prayagraj /services/seo-local-search.");
}
const keyLocation = `${origin}/${key}.txt`;
const checkedText = async url => {
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`GET ${url}: HTTP ${response.status}`);
  return response.text();
};
const [proof, sitemap] = await Promise.all([checkedText(keyLocation), checkedText(origin + "/sitemap.xml")]);
const expected = readFileSync(new URL(`../apps/web/public/${key}.txt`, import.meta.url), "utf8").trim();
if (proof.trim() !== key || expected !== key) throw new Error("The production IndexNow proof file differs from the release.");
const listed = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1].trim()));
const urlList = paths.map(path => origin + path);
if (urlList.some(url => !listed.has(url))) throw new Error("A requested URL is missing from the production sitemap.");
const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList }),
  signal: AbortSignal.timeout(20000)
});
console.log(JSON.stringify({ status: response.status, submitted: [200, 202].includes(response.status), urlList }));
if (![200, 202].includes(response.status)) process.exitCode = 1;
