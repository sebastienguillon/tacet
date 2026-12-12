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
    "20minutos.es",
    "abc.es",
    "abcnews.com",
    "actu.fr",
    "aftonbladet.se",
    "allocine.fr",
    "ansa.it",
    "apnews.com",
    "arstechnica.com",
    "axios.com",
    "bbc.co.uk",
    "bbc.com",
    "bfmtv.com",
    "bild.de",
    "blick.ch",
    "businessinsider.com",
    "capital.fr",
    "cbsnews.com",
    "challenges.fr",
    "cnews.fr",
    "cnn.com",
    "corriere.it",
    "courrierinternational.com",
    "dailymail.co.uk",
    "dailymail.com",
    "dna.fr",
    "doctissimo.fr",
    "dw.com",
    "elconfidencial.com",
    "eldiario.es",
    "elmundo.es",
    "elpais.com",
    "estrepublicain.fr",
    "euronews.com",
    "fanpage.it",
    "faz.net",
    "forbes.com",
    "foxnews.com",
    "france24.com",
    "franceinfo.fr",
    "heise.de",
    "huffingtonpost.fr",
    "huffpost.com",
    "humanite.fr",
    "ilfattoquotidiano.it",
    "ilsole24ore.com",
    "independent.co.uk",
    "irishtimes.com",
    "la-croix.com",
    "ladepeche.fr",
    "lalibre.be",
    "lamontagne.fr",
    "laprovence.com",
    "lastampa.it",
    "latimes.com",
    "lavanguardia.com",
    "lavoixdunord.fr",
    "ledauphine.com",
    "lefigaro.fr",
    "lemonde.fr",
    "leparisien.fr",
    "lepoint.fr",
    "leprogres.fr",
    "lesechos.fr",
    "lesoir.be",
    "letelegramme.fr",
    "letemps.ch",
    "lexpress.fr",
    "liberation.fr",
    "linternaute.com",
    "marianne.net",
    "marmiton.org",
    "mediapart.fr",
    "mesinfos.fr",
    "midilibre.fr",
    "nbcnews.com",
    "newsweek.com",
    "nicematin.com",
    "nouvelobs.com",
    "npr.org",
    "nypost.com",
    "nytimes.com",
    "nzz.ch",
    "onet.pl",
    "ouest-france.fr",
    "parismatch.com",
    "politico.com",
    "politico.eu",
    "publico.pt",
    "radiofrance.fr",
    "rapporteur.com",
    "repubblica.it",
    "reuters.com",
    "rfi.fr",
    "rtbf.be",
    "rts.ch",
    "sky.com",
    "spiegel.de",
    "standaard.be",
    "standard.co.uk",
    "sudinfo.be",
    "sudouest.fr",
    "sueddeutsche.de",
    "t-online.de",
    "tagesanzeiger.ch",
    "tdg.ch",
    "techcrunch.com",
    "telegraaf.nl",
    "telegraph.co.uk",
    "tf1info.fr",
    "theguardian.com",
    "thehill.com",
    "theverge.com",
    "time.com",
    "usatoday.com",
    "washingtonpost.com",
    "welt.de",
    "wired.com",
    "zeit.de",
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
