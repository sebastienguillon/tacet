// Where Tacet runs: the rule the content script and the popup share, and the
// sites it runs on by default. Both load this file before their own script
// (src/manifest.json, src/popup/popup.html), which read it as globalThis.tacetSites.
//
// Settings in extension storage (src/popup/popup.js writes them):
//   mode: "sites" runs only on chosen sites, "on" on every site, "off" on none.
//         src/background.js stores "sites" when Tacet is installed; no mode
//         stored means "on", the default before, so the installs from before
//         keep running where they ran;
//   sites: { host: true | false }, the user's choice for each site, which wins
//         over the mode's default in "on" and "sites";
//   disabledHosts: { host: true }, the sites switched off before modes existed,
//         which the popup moves into `sites`.
// A host is the page's host name without "www.".
globalThis.tacetSites = (() => {
  // Chosen sites until the user switches them off: each site and its
  // subdomains, so lefigaro.fr covers madame.lefigaro.fr. A choice stored for a
  // site in this list applies to its subdomains too; one stored for a subdomain
  // applies to it alone.
  const DEFAULTS = Object.freeze([
    "20min.ch",
    "20minutes.fr",
    "actu.fr",
    "cnews.fr",
    "edition.cnn.com",
    "foxnews.com",
    "fr.euronews.com",
    "franceinfo.fr",
    "humanite.fr",
    "lavoixdunord.fr",
    "lefigaro.fr",
    "lemonde.fr",
    "leparisien.fr",
    "letelegramme.fr",
    "linternaute.com",
    "mesinfos.fr",
    "nytimes.com",
    "ouest-france.fr",
    "radiofrance.fr",
    "sudouest.fr",
    "tf1info.fr",
  ]);

  // The site in DEFAULTS that covers `host`, or null.
  const defaultSite = (host) =>
    DEFAULTS.find((site) => host === site || host.endsWith("." + site)) ?? null;

  function runsOn(s, host) {
    if (s.mode === "off") return false;
    const choice = s.sites?.[host];
    if (typeof choice === "boolean") return choice;
    if (s.disabledHosts?.[host] === true) return false;
    if (s.mode !== "sites") return true;
    const site = defaultSite(host);
    return site !== null && s.sites?.[site] !== false;
  }

  return Object.freeze({ DEFAULTS, defaultSite, runsOn });
})();
