// Where Tacet runs (src/sites.js), in Node: the default sites, and the rule the
// content script and the popup share. tests/settings.test.mjs checks the same
// rule on pages, in Chromium and Firefox.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { describe, test } from "node:test";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const here = dirname(fileURLToPath(import.meta.url));
const context = {};
context.globalThis = context;
vm.runInNewContext(await readFile(resolve(here, "../src/sites.js"), "utf8"), context);
const { DEFAULTS, defaultSite, runsOn } = context.tacetSites;

describe("default sites", () => {
  // A site is a host name without "www.", as the content script and the popup
  // name the page's site.
  test("are host names, without www., sorted, once each", () => {
    assert.ok(DEFAULTS.length > 0);
    for (const site of DEFAULTS) {
      assert.match(site, /^(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/, site);
      assert.ok(!site.startsWith("www."), site);
    }
    assert.deepEqual([...DEFAULTS], [...DEFAULTS].sort());
    assert.equal(new Set(DEFAULTS).size, DEFAULTS.length);
  });

  test("none is a subdomain of another", () => {
    for (const site of DEFAULTS) assert.equal(defaultSite(site), site);
  });

  test("cannot be changed by a script that reads them", () => {
    assert.ok(Object.isFrozen(DEFAULTS));
    assert.ok(Object.isFrozen(context.tacetSites));
  });

  test("cover their subdomains, and no other host", () => {
    assert.equal(defaultSite("lefigaro.fr"), "lefigaro.fr");
    assert.equal(defaultSite("madame.lefigaro.fr"), "lefigaro.fr");
    assert.equal(defaultSite("a.b.lefigaro.fr"), "lefigaro.fr");
    assert.equal(defaultSite("edition.cnn.com"), "cnn.com");
    assert.equal(defaultSite("fr.euronews.com"), "euronews.com");
    for (const host of [
      "notlefigaro.fr",
      "lefigaro.fr.example",
      "figaro.fr",
      "cnn.example",
      "news.example",
    ])
      assert.equal(defaultSite(host), null, host);
  });
});

describe("runsOn", () => {
  for (const [label, s, host, expected] of [
    ["no settings, as in the installs from before: every site", {}, "news.example", true],
    ["all sites: every site", { mode: "on" }, "news.example", true],
    [
      "all sites, a site switched off",
      { mode: "on", sites: { "lemonde.fr": false } },
      "lemonde.fr",
      false,
    ],
    ["off: not even a default site", { mode: "off" }, "lemonde.fr", false],
    [
      "off: not even a site switched on",
      { mode: "off", sites: { "news.example": true } },
      "news.example",
      false,
    ],
    ["chosen sites: a site not chosen", { mode: "sites" }, "news.example", false],
    [
      "chosen sites: a site switched on",
      { mode: "sites", sites: { "news.example": true } },
      "news.example",
      true,
    ],
    ["chosen sites: a default site", { mode: "sites" }, "lemonde.fr", true],
    ["chosen sites: a default site's subdomain", { mode: "sites" }, "madame.lefigaro.fr", true],
    [
      "chosen sites: a host that only ends like a default site",
      { mode: "sites" },
      "notlefigaro.fr",
      false,
    ],
    [
      "chosen sites: a default site switched off",
      { mode: "sites", sites: { "lefigaro.fr": false } },
      "lefigaro.fr",
      false,
    ],
    [
      "chosen sites: the subdomains of a default site switched off",
      { mode: "sites", sites: { "lefigaro.fr": false } },
      "madame.lefigaro.fr",
      false,
    ],
    [
      "chosen sites: a subdomain switched on, its default site off",
      { mode: "sites", sites: { "lefigaro.fr": false, "madame.lefigaro.fr": true } },
      "madame.lefigaro.fr",
      true,
    ],
    [
      "chosen sites: a subdomain switched off, its default site on",
      { mode: "sites", sites: { "madame.lefigaro.fr": false } },
      "madame.lefigaro.fr",
      false,
    ],
    [
      "chosen sites: a default site switched off before modes existed",
      { mode: "sites", disabledHosts: { "lemonde.fr": true } },
      "lemonde.fr",
      false,
    ],
  ]) {
    test(label, () => assert.equal(runsOn(s, host), expected));
  }
});
