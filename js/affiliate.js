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
    return cfg().disclosureText || 'Affiliate link: We may earn a small commission if you buy through this link. It doesn\'t change the price, and every tool stays free.';
  }

  function seedLinkHtml(url, label) {
    return '<a href="' + esc(url) + '" target="_blank" rel="sponsored nofollow noopener">' + esc(label) + '</a>';
  }

  function productName(plantId, name) {
    if (plantId === 'garlic') return 'garlic bulbs';
    if (plantId === 'potato') return 'seed potatoes';
    return name + ' seeds';
  }

  function defaultLabel(plantId) {
    if (!plantId) return 'Browse seeds at Seeds Now';
    const plants = (root.YardPlants && root.YardPlants.list) || [];
    let name = plantId;
    for (let i = 0; i < plants.length; i++) {
      if (plants[i].id === plantId) name = plants[i].name.toLowerCase();
    }
    return 'Browse ' + productName(plantId, name) + ' at Seeds Now';
  }

  function topicUrl(topic) {
    const topics = cfg().topics || {};
    return cleanUrl(topics[topic]) || cleanUrl(cfg().defaultUrl);
  }

  function lineHtml(plantId, label, topic, intro, secondTopic, secondLabel) {
    const url = topic ? topicUrl(topic) : urlFor(plantId);
    if (!url) return '';
    const text = label || defaultLabel(plantId);
    const prefix = intro || 'Seeds:';
    let links = seedLinkHtml(url, text);
    const second = secondTopic ? cleanUrl((cfg().topics || {})[secondTopic]) : '';
    if (second && secondLabel) links += ' or ' + seedLinkHtml(second, secondLabel);
    return esc(prefix) + ' ' + links + '. ' + esc(disclosureText()) + ' <a href="' + esc(disclosurePath()) + '">Full disclosure</a>.';
  }

  function fill(el) {
    if (!el) return;
    const useDefault = el.hasAttribute('data-seed-default');
    const plantId = useDefault ? '' : (el.getAttribute('data-seed-plant') || '');
    const label = el.getAttribute('data-seed-label') || '';
    const topic = el.getAttribute('data-seed-topic') || '';
    const intro = el.getAttribute('data-seed-intro') || '';
    const secondTopic = el.getAttribute('data-seed-second-topic') || '';
    const secondLabel = el.getAttribute('data-seed-second-label') || '';
    const html = lineHtml(plantId, label || undefined, topic, intro, secondTopic, secondLabel);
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
    topicUrl: topicUrl,
    productName: productName,
    disclosurePath: disclosurePath,
    disclosureText: disclosureText,
    seedLinkHtml: seedLinkHtml,
    lineHtml: lineHtml,
    fill: fill,
    mount: mount,
    esc: esc
  };
});
