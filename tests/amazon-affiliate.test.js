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

const gearPage = read('guides/garden-gear.html');
const used = new Set();
let total = 0;
let pageCount = 0;
all.forEach(function (f) {
  const page = read(f);
  const footer = page.match(/<footer[\s\S]*?<\/footer>/);
  if (footer) assert.ok(footer[0].includes('href="/guides/garden-gear.html"'), f + ' footer links to garden gear');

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
    if (f.startsWith('guides/') && f !== 'guides/garden-gear.html' && f !== 'guides/raised-bed.html' || f.startsWith('charts/') && !f.startsWith('charts/monthly/')) {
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
      assert.ok(rendered.includes('See the gear list for this step'), f);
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
assert.deepStrictEqual(Array.from(used).sort(), Object.keys(amazon.placements).sort(), 'every configured placement is used');
['tools/soil-calculator.html', 'plan.html', 'tools/frost-dates.html', 'guides/raised-bed.html', 'guides/frost-date.html', 'guides/spacing.html', 'guides/garden-gear.html'].forEach(function (f) {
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
assert.ok(api.amazonHtml('home').includes('/guides/garden-gear.html'));
const plan = read('plan.html');
assert.ok(plan.indexOf('id="planAmazon"') > plan.indexOf('id="shop"'));
const frost = read('tools/frost-dates.html');
const frostResults = frost.slice(frost.indexOf('<div class="card frost-results"'), frost.indexOf('<section class="card notes-signup"'));
assert.ok(frostResults.indexOf('id="frostAmazon"') > frostResults.indexOf('id="frostSeeds"'));

assert.ok(gearPage.indexOf(disclosure) < gearPage.indexOf('<section id='), 'gear page discloses at the top');
['seed-starting', 'soil', 'beds', 'watering', 'protection', 'hand-tools'].forEach(function (id) {
  assert.ok(gearPage.includes('data-amazon="gear-' + id + '"'), id);
});
assert.ok(read('sitemap.xml').includes('<loc>https://bloomandbedgarden.com/guides/garden-gear.html</loc>'));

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
