import assert from "node:assert/strict";
import { test } from "node:test";
import { readFileSync } from "node:fs";
test("CSP permits the Google Ads conversion request destinations without wildcard bypass", () => {
  const policy = readFileSync(new URL("../next.config.ts", import.meta.url), "utf8");
  const directive = name => policy.match(new RegExp('"'+name+' ([^"]+)"'))?.[1] ?? "";
  for (const name of ["script-src", "img-src", "connect-src"]) {
    for (const host of ["https://www.googletagmanager.com","https://www.googleadservices.com","https://www.google.com"]) {
      assert.ok(directive(name).includes(host), name + " " + host);
    }
  }
  for (const name of ["img-src","connect-src"]) {
    for (const host of ["https://googleads.g.doubleclick.net","https://pagead2.googlesyndication.com"]) assert.ok(directive(name).includes(host), name+" "+host);
  }
  assert.ok(directive("connect-src").includes("https://ad.doubleclick.net"));
  assert.equal(directive("frame-src"),"https://www.googletagmanager.com");
  assert.equal(directive("frame-ancestors"),"'none'");
  assert.equal(directive("object-src"),"'none'");
  assert.ok(!directive("connect-src").split(" ").includes("*"));
});
