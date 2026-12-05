/* Resolve a seed shop URL from BloomAffiliate and render a short Seeds line.
   No network calls. Hidden when no URL is configured. */
(function (root, factory) {
  const api = factory(root);
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.BloomAffiliateApi = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function (root) {
  function cfg() {
    return root.BloomAffiliate || {};
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cleanUrl(v) {
    if (typeof v !== 'string') return '';
    const u = v.trim();
    if (!/^https:\/\//i.test(u)) return '';
    return u;
  }

  function urlFor(plantId) {
    const c = cfg();
    const plants = c.plants || {};
    const specific = plantId ? cleanUrl(plants[plantId]) : '';
    return specific || cleanUrl(c.defaultUrl);
  }

  function disclosurePath() {
    const href = cfg().disclosureHref || '/disclosure.html';
    return typeof href === 'string' && href.charAt(0) === '/' ? href : '/disclosure.html';
  }

  function disclosureText() {
    return cfg().disclosureText || 'We may earn a small commission if you buy through this link. It doesn\'t change the price, and every tool stays free.';
  }

  function seedLinkHtml(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="sponsored noopener">' + esc(label) + '</a>';
  }

  function defaultLabel(plantId) {
    if (!plantId) return 'Shop seeds';
    const plants = (root.YardPlants && root.YardPlants.list) || [];
    for (let i = 0; i < plants.length; i++) {
      if (plants[i].id === plantId) return 'Shop ' + plants[i].name.toLowerCase() + ' seeds';
    }
    return 'Shop ' + plantId + ' seeds';
  }

  function lineHtml(plantId, label) {
    const url = urlFor(plantId);
    if (!url) return '';
    const text = label || defaultLabel(plantId);
    return 'Seeds: ' + seedLinkHtml(url, text) + '. ' + esc(disclosureText()) + ' <a href="' + esc(disclosurePath()) + '">Full disclosure</a>.';
  }

  function fill(el) {
    if (!el) return;
    const useDefault = el.hasAttribute('data-seed-default');
    const plantId = useDefault ? '' : (el.getAttribute('data-seed-plant') || '');
    const label = el.getAttribute('data-seed-label') || '';
    const html = lineHtml(plantId, label || undefined);
    if (!html) {
      el.hidden = true;
      el.innerHTML = '';
      return;
    }
    el.innerHTML = html;
    el.hidden = false;
  }

  function mount(doc) {
    const d = doc || (typeof document !== 'undefined' ? document : null);
    if (!d || !d.querySelectorAll) return;
    const nodes = d.querySelectorAll('.seed-line[data-seed-plant], .seed-line[data-seed-default]');
    for (let i = 0; i < nodes.length; i++) fill(nodes[i]);
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { mount(document); });
    else mount(document);
  }

  return {
    urlFor: urlFor,
    disclosurePath: disclosurePath,
    disclosureText: disclosureText,
    seedLinkHtml: seedLinkHtml,
    lineHtml: lineHtml,
    fill: fill,
    mount: mount,
    esc: esc
  };
});
