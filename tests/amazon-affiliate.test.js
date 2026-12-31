/* Amazon fallback placements: tracked search links, adjacent disclosure, after free content. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');
const ctx = { console: console };
ctx.globalThis = ctx;
vm.createContext(ctx);
function read(f) { return fs.readFileSync(path.join(root, f), 'utf8'); }
vm.runInContext(read('js/affiliate-config.js'), ctx);
vm.runInContext(read('js/affiliate.js'), ctx);
const api = ctx.BloomAffiliateApi;
const amazon = ctx.BloomAffiliate.amazon;
const disclosure = "Affiliate link: As an Amazon Associate we earn from qualifying purchases. It doesn't change the price, and every tool stays free.";

assert.strictEqual(amazon.tag, 'bloomandbed-20');
assert.strictEqual(amazon.disclosureText, disclosure);

const all = [];
function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name === '.git' || e.name === 'node_modules') return;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else if (e.name.endsWith('.html')) all.push(path.relative(root, full).split(path.sep).join('/'));
  });
}
walk(root);

const gearPage = read('supplies.html');
const used = new Set();
let total = 0;
let pageCount = 0;
all.forEach(function (f) {
  const page = read(f);
  const footer = page.match(/<footer[\s\S]*?<\/footer>/);
  if (footer) assert.ok(footer[0].includes('href="/supplies.html"'), f + ' footer links to garden gear');

  const tags = page.match(/<(?:section|div) class="amazon-line [^"]*"[^>]*>/g) || [];
  if (!tags.length) return;
  pageCount++;
  assert.ok(!f.startsWith('printables/'), f + ' printable has no Amazon placement');
  assert.ok(page.indexOf('affiliate-config.js') >= 0 && page.indexOf('affiliate.js') > page.indexOf('affiliate-config.js'), f + ' loads affiliate scripts in order');
  tags.forEach(function (tag) {
    const id = tag.match(/data-amazon="([^"]+)"/)[1];
    const p = amazon.placements[id];
    assert.ok(p, f + ' placement ' + id);
    used.add(id);
    assert.ok(tag.includes(' hidden'), f);
    const at = page.indexOf(tag);
    if (f.startsWith('guides/') && f !== 'supplies.html' && f !== 'guides/raised-bed.html' || f.startsWith('charts/') && !f.startsWith('charts/monthly/')) {
      assert.ok(at < page.indexOf('<nav class="tool-links"'), f);
      assert.ok(page.slice(at + tag.length).indexOf('<h2>') === -1 || page.slice(at).indexOf('<h2>') >= page.slice(at).indexOf('<nav class="tool-links"'), f + ' follows guide content');
    }
    if (f.startsWith('plants/')) {
      assert.ok(at > page.indexOf('class="seed-line"') && at < page.indexOf('<h2>Sources</h2>'), f);
    }
    if (f.startsWith('charts/monthly/')) assert.ok(at > page.indexOf('Sources:'), f);

    const rendered = api.amazonHtml(id);
    const d = rendered.indexOf(api.esc(disclosure));
    assert.ok(d >= 0, f + ' has disclosure');
    if (['soil', 'materials', 'secondary'].includes(p.layout)) {
      const firstParagraphEnd = rendered.indexOf('</p>');
      const disclosureEnd = p.layout === 'secondary' ? firstParagraphEnd : rendered.indexOf('</p>', firstParagraphEnd + 4);
      assert.ok(d < disclosureEnd, f + ' disclosure is beside the link');
    } else {
      assert.ok(d < rendered.indexOf('https://www.amazon.com'), f + ' disclosure comes first');
    }
    assert.ok(rendered.includes('href="/disclosure.html"'), f);
    if (p.gear) {
      assert.ok(rendered.includes("What you&#39;ll need"), f);
      assert.ok(p.items.length >= 2 && p.items.length <= 4, f + ' has 2–4 items');
      const anchor = p.gear.split('#')[1];
      assert.ok(gearPage.includes('id="' + anchor + '"'), f + ' gear anchor');
      assert.ok(rendered.includes('href="/supplies.html#'), f);
    }
    const links = rendered.match(/<a href="https:[^"]+"[^>]*>/g) || [];
    assert.strictEqual(links.length, p.items.length, f);
    links.forEach(function (link) {
      const url = new URL(link.match(/href="([^"]+)"/)[1].replace(/&amp;/g, '&'));
      assert.strictEqual(url.origin + url.pathname, 'https://www.amazon.com/s', f);
      assert.strictEqual(url.searchParams.get('tag'), 'bloomandbed-20', f);
      assert.ok(url.searchParams.get('k'), f);
      assert.ok(link.includes('rel="sponsored nofollow noopener"'), f);
      assert.ok(link.includes('target="_blank"'), f);
      total++;
    });
  });
});
['seed-starting', 'soil', 'raised-beds', 'hand-tools', 'watering', 'protection'].forEach(function (id) {
  if (gearPage.includes('data-amazon="supplies-' + id + '"')) used.add('supplies-' + id);
});
assert.deepStrictEqual(Array.from(used).sort(), Object.keys(amazon.placements).sort(), 'every configured placement is used');
['tools/soil-calculator.html', 'plan.html', 'tools/frost-dates.html', 'guides/raised-bed.html', 'guides/frost-date.html', 'guides/spacing.html', 'supplies.html'].forEach(function (f) {
  assert.ok(read(f).includes('data-amazon='), f);
});

const soil = read('tools/soil-calculator.html');
const soilBagEnd = soil.indexOf('</table>', soil.indexOf('id="bagRows"')) + '</table>'.length;
assert.ok(soil.slice(soilBagEnd).trimStart().startsWith('<section class="amazon-line amazon-compact no-print" id="soilAmazon"'), 'soil link is directly under bag counts');
assert.strictEqual((soil.match(/data-amazon=/g) || []).length, 1, 'soil calculator has one merged supply block');
assert.ok(api.amazonHtml('soilCalculator').includes('>Shop soil bags / compost on Amazon</a>'));

const raised = read('guides/raised-bed.html');
const raisedEnd = raised.indexOf('</table>') + '</table>'.length;
assert.ok(raised.slice(raisedEnd).trimStart().startsWith('<section class="amazon-line amazon-compact no-print" data-amazon="raisedBedGuide"'), 'materials follow the raised bed size table');
assert.strictEqual((raised.match(/data-amazon=/g) || []).length, 1);
assert.ok(api.amazonHtml('raisedBedGuide').includes('<strong>Materials:</strong>'));

vm.runInContext(read('js/plants.js'), ctx);
ctx.YardPlants.list.forEach(function (p) {
  const page = read('plants/' + p.id + '.html');
  const id = 'secondary-' + p.id;
  const at = page.indexOf('data-amazon="' + id + '"');
  assert.ok(at > page.indexOf('class="seed-line"'), p.id + ' secondary Amazon option follows Seeds Now');
  assert.strictEqual((page.match(/data-amazon="secondary-/g) || []).length, 1, p.id);
  assert.ok(api.amazonHtml(id).includes('Also on Amazon: '));
});

const home = read('index.html');
assert.ok(home.indexOf('data-amazon="home"') > home.indexOf('<h2 class="section-title">Guides and charts</h2>'));
assert.strictEqual(amazon.placements.home.items.length, 4);
assert.ok(api.amazonHtml('home').includes('href="/supplies.html"'));
const plan = read('plan.html');
assert.ok(plan.indexOf('id="planAmazon"') > plan.indexOf('id="shop"'));
const frost = read('tools/frost-dates.html');
const frostResults = frost.slice(frost.indexOf('<div class="card frost-results"'), frost.indexOf('<section class="card notes-signup"'));
assert.ok(frostResults.indexOf('id="frostAmazon"') > frostResults.indexOf('id="frostSeeds"'));

const topDisclosure = 'As an Amazon Associate I earn from qualifying purchases. Some other links may also earn a commission.';
assert.ok(gearPage.indexOf(topDisclosure) >= 0 && gearPage.indexOf(topDisclosure) < gearPage.indexOf('Start here'), 'supplies page discloses at the top');
assert.ok(gearPage.indexOf('Start here') < gearPage.indexOf('<section id='), 'free tools come before supplies');
const supplyIds = ['seed-starting', 'soil', 'raised-beds', 'hand-tools', 'watering', 'protection'];
assert.deepStrictEqual(Array.from(gearPage.matchAll(/<section id="([^"]+)">/g), function (m) { return m[1]; }), supplyIds);
supplyIds.forEach(function (id) {
  const placement = amazon.placements['supplies-' + id];
  assert.ok(placement.items.length >= 5 && placement.items.length <= 8, id + ' has 5–8 items');
  const rendered = api.amazonHtml('supplies-' + id);
  const container = '<div class="supplies-list no-print" data-amazon="supplies-' + id + '">' + rendered + '</div>';
  assert.ok(gearPage.includes(container), id + ' static fallback matches the affiliate config');
  assert.ok(rendered.startsWith('<p class="amazon-disclosure">Affiliate links:'), id + ' disclosure');
  const links = (rendered.match(/<a [^>]+>/g) || []);
  assert.strictEqual(links.length, placement.items.length, id);
  links.forEach(function (link) {
    const url = new URL(link.match(/href="([^"]+)"/)[1].replace(/&amp;/g, '&'));
    if (url.hostname === 'www.amazon.com') {
      assert.strictEqual(url.searchParams.get('tag'), amazon.tag, id);
      assert.ok(!/\bseeds\b/.test(url.searchParams.get('k')), id + ' no Amazon seeds');
    } else {
      assert.strictEqual(url.href, new URL(ctx.BloomAffiliate.defaultUrl).href, id);
    }
    assert.ok(link.includes('rel="sponsored nofollow noopener"') && link.includes('target="_blank"'), id);
  });
});
assert.strictEqual(amazon.placements['supplies-seed-starting'].items[0].product, 'seedsNow');
assert.ok(gearPage.indexOf('affiliate-config.js') >= 0 && gearPage.indexOf('affiliate.js') > gearPage.indexOf('affiliate-config.js'));
assert.ok(api.amazonHtml('soilCalculator').includes('<a href="/supplies.html#soil">See soil supplies</a>'));
assert.ok(api.amazonHtml('planner').includes('/supplies.html#raised-beds'));
assert.ok(api.amazonHtml('frostDates').includes('/supplies.html#seed-starting'));
const redirects = read('_redirects');
['/guides/garden-gear.html', '/guides/garden-gear'].forEach(function (from) {

  assert.ok(redirects.split('\n').some(function (l) {
    const parts = l.trim().split(/\s+/);
    return parts[0] === from && parts[1] === '/supplies.html' && parts[2] === '301';
  }), from + ' redirects to supplies');
});
assert.ok(!fs.existsSync(path.join(root, 'guides/garden-gear.html')));
assert.ok(!read('sitemap.xml').includes('garden-gear'));
all.forEach(function (f) {
  const page = read(f);
  assert.ok(!page.includes('garden-gear'), f + ' has no old gear links');
  const nav = page.match(/<nav class="nav" aria-label="Main">[\s\S]*?<\/nav>/)[0];
  assert.ok(/<a href="[^"]*supplies\.html"(?: aria-current="page")?>Supplies<\/a>/.test(nav), f + ' main nav links to supplies');
  const main = (page.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  let count = (main.match(/href="[^"]*supplies\.html/g) || []).length;
  (main.match(/data-amazon="([^"]+)"/g) || []).forEach(function (m) {
    if (f === 'supplies.html') return;
    const id = m.slice(13, -1);
    count += (api.amazonHtml(id).match(/href="[^"]*supplies\.html/g) || []).length;
  });
  if (f !== 'supplies.html') assert.ok(count <= 1, f + ' has at most one supplies link in its content');
 });
all.forEach(function (f) {
  if (f === 'supplies.html') supplyIds.forEach(function (id) { used.add('supplies-' + id); });
});
assert.deepStrictEqual(Array.from(used).sort(), Object.keys(amazon.placements).sort(), 'every supplies placement is used');
assert.ok(read('sitemap.xml').includes('<loc>https://bloomandbedgarden.com/supplies.html</loc>'));

Object.keys(ctx.BloomAffiliate.plants).forEach(function (id) {
  assert.ok(ctx.BloomAffiliate.plants[id].startsWith('https://www.seedsnow.com/'), id + ' seeds remain on Seeds Now');
});

const disc = read('disclosure.html');
assert.ok(disc.includes('Amazon Associates'));
assert.ok(disc.includes(disclosure));
assert.ok(disc.includes('As an Amazon Associate I earn from qualifying purchases.'));

const el = { getAttribute: function () { return 'planner'; } };
api.fillAmazon(el);
assert.strictEqual(el.hidden, false);
amazon.tag = '';
api.fillAmazon(el);
assert.strictEqual(el.hidden, true);
assert.strictEqual(el.innerHTML, '');
assert.strictEqual(api.amazonHtml('unknown'), '');
console.log('Amazon affiliate tests passed', pageCount, 'pages', total, 'links');
