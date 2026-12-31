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

  function amazonHtml(placementId) {
    const amazon = cfg().amazon;
    if (!amazon || !amazon.tag || !amazon.placements || !amazon.products || !amazon.disclosureText) return '';
    const own = Object.prototype.hasOwnProperty;
    const p = own.call(amazon.placements, placementId) ? amazon.placements[placementId] : null;
    if (!p) return '';
    if (p.layout) {
      if (p.layout === 'supplies') {
        let list = '';
        (p.items || []).forEach(function (item) {
          if (item.product === 'seedsNow') {
            const seedUrl = urlFor('');
            if (seedUrl) list += '<li class="supply-item"><h3>Seeds</h3><p>' + esc(item.why) + '</p><p>' + seedLinkHtml(seedUrl, 'Browse seeds at Seeds Now') + '</p></li>';
            return;
          }
          const product = own.call(amazon.products, item.product) ? amazon.products[item.product] : null;
          if (!product || !product.query || !product.label) return;
          const query = encodeURIComponent(product.query).replace(/%20/g, '+');
          const url = 'https://www.amazon.com/s?k=' + query + '&tag=' + encodeURIComponent(amazon.tag);
          const linkName = product.linkName || product.label.charAt(0).toLowerCase() + product.label.slice(1);
          list += '<li class="supply-item"><h3>' + esc(product.label) + '</h3><p>' + esc(item.why) + '</p><p>' + seedLinkHtml(url, 'View ' + linkName + ' on Amazon') + '</p></li>';
        });
        if (!list) return '';
        return '<p class="amazon-disclosure">Affiliate links: We may earn a commission if you buy through the links in this section.</p><ul class="supply-list">' + list + '</ul>';
      }
      const customLinks = [];
      (p.items || []).forEach(function (item) {
        const product = own.call(amazon.products, item.product) ? amazon.products[item.product] : null;
        if (!product || !product.query || !product.label) return;
        const query = encodeURIComponent(product.query).replace(/%20/g, '+');
        const url = 'https://www.amazon.com/s?k=' + query + '&tag=' + encodeURIComponent(amazon.tag);
        let label = product.label;
        if (p.layout === 'secondary') label = item.label || product.label;
        else if (p.layout === 'soil' && item.product === 'soilTest') label = product.label + ' (Amazon)';
        customLinks.push({ html: seedLinkHtml(url, label), why: item.why || '' });
      });
      if (!customLinks.length) return '';
      const note = esc(amazon.disclosureText) + ' <a href="' + esc(disclosurePath()) + '">Full disclosure</a>.';
      if (p.layout === 'secondary') {
        return '<p>Also on Amazon: ' + customLinks[0].html + '. ' + note + '</p>';
      }
      if (p.layout === 'materials') {
        return '<p><strong>Materials:</strong> ' + customLinks[0].html + ', ' + customLinks[1].html + ', or ' + customLinks[2].html + '.</p><p class="amazon-disclosure">' + note + '</p>' +
            (p.supplies ? '<p><a href="' + esc(p.supplies) + '">See raised bed supplies</a></p>' : '');
      }
      if (p.layout === 'soil') {
        return '<p class="amazon-primary"><strong>' + customLinks[0].html + '</strong></p><p class="amazon-disclosure">' + note + '</p>' +
          (customLinks[1] ? '<p>' + esc(customLinks[1].why) + ' ' + customLinks[1].html + '.</p><p><a href="/supplies.html#soil">See soil supplies</a></p>' : '');
      }
      if (p.layout === 'home') {
        return '<p class="amazon-disclosure">' + note + '</p><ul>' + customLinks.map(function (l) {
          return '<li>' + l.html + ': ' + esc(l.why) + '</li>';
        }).join('') + '</ul><p><a href="/supplies.html">See all recommended supplies</a></p>';
      }
    }

    let html = '';
    let count = 0;
    (p.items || []).forEach(function (item) {
      const id = item.product;
      const product = own.call(amazon.products, id) ? amazon.products[id] : null;
      if (!product || !product.query || !product.label) return;
      const query = encodeURIComponent(product.query).replace(/%20/g, '+');
      const url = 'https://www.amazon.com/s?k=' + query + '&tag=' + encodeURIComponent(amazon.tag);
      if (count === 0 || item.heading) {
        if (count > 0) html += '</ul>';
        if (item.heading) html += '<h3>' + esc(item.heading) + '</h3>';
        html += '<ul>';
      }
      html += '<li>' + seedLinkHtml(url, product.label + ' (Amazon)') + '. ' + esc(item.why) + '</li>';
      count++;
    });
    if (!count) return '';
    html += '</ul>';
    let heading = '';
    if (p.gear) heading = '<h2>What you&#39;ll need</h2><p class="muted">Optional supplies. Use what you already have, or buy from any shop.</p>';
    heading += '<p class="amazon-disclosure">' + esc(amazon.disclosureText) + ' <a href="' + esc(disclosurePath()) + '">Full disclosure</a>.</p>';
    if (p.gear) {
      const supplyNames = {"seed-starting": "See seed-starting supplies", "soil": "See soil supplies", "raised-beds": "See raised bed supplies", "hand-tools": "See hand tools", "watering": "See watering supplies", "protection": "See plant protection and support supplies"};
      html += '<p><a href="' + esc(p.gear) + '">' + esc(supplyNames[p.gear.split('#')[1]] || 'See recommended supplies') + '</a></p>';
    }
    return heading + html;
  }

  function fillAmazon(el) {
    if (!el) return;
    const html = amazonHtml(el.getAttribute('data-amazon'));
    el.innerHTML = html;
    el.hidden = !html;
  }

  function mount(doc) {
    const d = doc || (typeof document !== 'undefined' ? document : null);
    if (!d || !d.querySelectorAll) return;
    const nodes = d.querySelectorAll('.seed-line[data-seed-plant], .seed-line[data-seed-default]');
    for (let i = 0; i < nodes.length; i++) fill(nodes[i]);
    const supplies = d.querySelectorAll('[data-amazon]');
    for (let i = 0; i < supplies.length; i++) {
      if (!supplies[i].hasAttribute('data-amazon-deferred')) fillAmazon(supplies[i]);
    }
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
    amazonHtml: amazonHtml,
    fillAmazon: fillAmazon,
    mount: mount,
    esc: esc
  };
});
