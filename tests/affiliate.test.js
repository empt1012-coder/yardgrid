/* Seed shop config: Seeds Now tracking URLs, sponsored attrs, hide when unset. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');

function load() {
  const sandbox = { console: console };
  sandbox.globalThis = sandbox;
  sandbox.window = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(root, 'js/affiliate-config.js'), 'utf8'), sandbox, { filename: 'affiliate-config.js' });
  vm.runInContext(fs.readFileSync(path.join(root, 'js/affiliate.js'), 'utf8'), sandbox, { filename: 'affiliate.js' });
  return sandbox;
}

const ctx = load();
const api = ctx.BloomAffiliateApi;
const cfg = ctx.BloomAffiliate;
const RFSN = 'rfsn=9446175.15dcdb';

assert.ok(cfg, 'config is loaded');
assert.ok(cfg.defaultUrl.indexOf('https://www.seedsnow.com/?') === 0, 'defaultUrl is the Seeds Now home tracking link');
assert.ok(cfg.defaultUrl.includes(RFSN), 'defaultUrl has the Refersion rfsn parameter');

const expected = {
  cucumber: '/collections/shop-cucumber-seeds',
  bean: '/collections/grow-your-own-bush-beans',
  basil: '/collections/basil-seeds',
  garlic: '/collections/all-garlic-bulbs',
  carrot: '/collections/shop-carrot-seeds'
};
Object.keys(expected).forEach(function (id) {
  const url = api.urlFor(id);
  assert.ok(url.indexOf('https://www.seedsnow.com' + expected[id] + '?') === 0, id + ' points at its collection');
  assert.ok(url.includes(RFSN), id + ' has the rfsn parameter');
  assert.strictEqual(url, cfg.plants[id], id + ' is used as a specific URL, not only the default');
});

assert.ok(cfg.disclosureText.includes('We may earn a small commission if you buy through this link'));
assert.ok(cfg.disclosureText.includes("doesn't change the price"));
assert.ok(cfg.disclosureText.includes('every tool stays free'));
assert.ok(!/seeds now/i.test(cfg.disclosureText), 'short notice stays generic');
assert.strictEqual(api.disclosurePath(), '/disclosure.html');

const liveCucumber = cfg.plants.cucumber;
const html = api.lineHtml('cucumber', 'Shop cucumber seeds');
assert.ok(html.indexOf('Seeds:') === 0);
assert.ok(html.includes('target="_blank"'));
assert.ok(html.includes('rel="sponsored nofollow noopener"'));
assert.ok(html.includes('href="' + api.esc(liveCucumber) + '"'));
assert.ok(html.includes('Shop cucumber seeds'));
assert.ok(html.includes('Full disclosure'));
assert.ok(html.includes('href="/disclosure.html"'));
assert.ok(html.includes(cfg.disclosureText));

const savedDefault = cfg.defaultUrl;
const savedPlants = Object.assign({}, cfg.plants);
cfg.defaultUrl = '';
Object.keys(cfg.plants).forEach(function (k) { cfg.plants[k] = ''; });
assert.strictEqual(api.urlFor('cucumber'), '', 'urlFor is empty when unset');
assert.strictEqual(api.lineHtml('cucumber'), '', 'Seeds line is empty when unset');

cfg.plants.cucumber = 'https://example-shop.test/cucumber?ref=test';
assert.strictEqual(api.urlFor('cucumber'), 'https://example-shop.test/cucumber?ref=test');
assert.strictEqual(api.urlFor('basil'), '', 'other plants stay empty without a default');

cfg.plants.cucumber = 'http://insecure.test/x';
assert.strictEqual(api.urlFor('cucumber'), '', 'non-https plant URLs are ignored');
cfg.plants.cucumber = 'javascript:alert(1)';
assert.strictEqual(api.urlFor('cucumber'), '', 'non-https schemes are ignored');
cfg.plants.cucumber = '  https://ok.test/c  ';
assert.strictEqual(api.urlFor('cucumber'), 'https://ok.test/c', 'https URLs are trimmed');

cfg.defaultUrl = 'https://ok.test/home';
cfg.plants.cucumber = '';
assert.strictEqual(api.urlFor('cucumber'), 'https://ok.test/home', 'plant falls back to defaultUrl');
assert.strictEqual(api.urlFor(''), 'https://ok.test/home', 'defaultUrl is used with no plant id');
assert.strictEqual(api.urlFor('garlic'), 'https://ok.test/home');

const buy = api.seedLinkHtml('https://ok.test/home', 'Buy seeds');
assert.strictEqual(buy, '<a href="https://ok.test/home" target="_blank" rel="sponsored nofollow noopener">Buy seeds</a>');

cfg.defaultUrl = savedDefault;
cfg.plants = savedPlants;

const disc = fs.readFileSync(path.join(root, 'disclosure.html'), 'utf8');
assert.ok(disc.includes('We may earn a small commission if you buy through this link'));
assert.ok(disc.includes('Seeds Now'));
assert.ok(disc.includes('yardMeta("/disclosure.html")'));

['cucumber', 'bean', 'basil', 'garlic', 'carrot'].forEach(function (id) {
  const page = fs.readFileSync(path.join(root, 'plants', id + '.html'), 'utf8');
  assert.ok(page.includes('data-seed-plant="' + id + '"'), id + ' plant page has a Seeds line');
  assert.ok(page.includes('affiliate-config.js') && page.includes('affiliate.js'), id + ' loads the seed scripts');
});

const frost = fs.readFileSync(path.join(root, 'tools/frost-dates.html'), 'utf8');
assert.ok(/class="seed-line"[^>]*data-seed-default/.test(frost), 'frost-dates has a default Seeds line');
assert.ok(frost.includes('affiliate-config.js'));

const plan = fs.readFileSync(path.join(root, 'plan.html'), 'utf8');
assert.ok(plan.includes('js/affiliate-config.js') && plan.includes('js/affiliate.js'));

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
assert.ok(sitemap.includes('<loc>https://bloomandbedgarden.com/disclosure.html</loc>'));


/* Every plant and general seasonal placement uses a tracked, disclosed link. */
vm.runInContext(fs.readFileSync(path.join(root, 'js/plants.js'), 'utf8'), ctx);
const plantList = ctx.YardPlants.list;
assert.strictEqual(plantList.length, 30);
assert.deepStrictEqual(Object.keys(cfg.plants).sort(), Array.from(plantList, function (p) { return p.id; }).sort());

function checkLinks(rendered, label) {
  const links = rendered.match(/<a href="https:[^"]+"[^>]*>/g) || [];
  assert.ok(links.length > 0, label + ' has an affiliate link');
  links.forEach(function (a) {
    const url = new URL(a.match(/href="([^"]+)"/)[1].replace(/&amp;/g, '&'));
    assert.strictEqual(url.origin, 'https://www.seedsnow.com', label);
    assert.deepStrictEqual(url.searchParams.getAll('rfsn'), ['9446175.15dcdb'], label + ' tracking');
    assert.ok(a.includes('rel="sponsored nofollow noopener"'), label + ' rel');
  });
  assert.ok(rendered.includes('Affiliate link: We may earn a small commission'), label + ' disclosure');
  assert.ok(rendered.includes('href="/disclosure.html"'), label + ' full disclosure');
}

plantList.forEach(function (p) {
  const page = fs.readFileSync(path.join(root, 'plants', p.id + '.html'), 'utf8');
  const tags = page.match(/<p class="seed-line"[^>]*>/g) || [];
  assert.strictEqual(tags.length, 1, p.id + ' has one Seeds line');
  const attrs = {};
  tags[0].replace(/([a-z-]+)="([^"]*)"/g, function (_, k, v) { attrs[k] = v; return _; });
  assert.strictEqual(attrs['data-seed-plant'], p.id);
  const at = page.indexOf(tags[0]);
  assert.ok(at > page.indexOf('Plan this bed</a> <a class="btn secondary" href="/plants/"'), p.id + ' seed line follows the content and planner link');
  assert.ok(at < page.indexOf('<h2>Sources</h2>'));
  assert.ok(page.includes('/js/affiliate-config.js') && page.includes('/js/affiliate.js'));
  const rendered = api.lineHtml(p.id, attrs['data-seed-label'], '', attrs['data-seed-intro']);
  checkLinks(rendered, p.id);
  assert.notStrictEqual(cfg.plants[p.id], cfg.defaultUrl, p.id + ' has a crop-specific link');
});
assert.ok(api.lineHtml('garlic').includes('Browse garlic bulbs at Seeds Now'));
assert.ok(api.lineHtml('potato').includes('Browse seed potatoes at Seeds Now'));
assert.ok(api.lineHtml('wintersquash').includes('Browse winter squash seeds at Seeds Now'));

const frostResult = frost.slice(frost.indexOf('<div class="card frost-results"'), frost.indexOf('<section class="card notes-signup"'));
assert.ok(frostResult.includes('id="frostSeeds"') && frostResult.includes('data-seed-topic="indoor"') && frostResult.includes('data-seed-second-topic="cool"'), 'frost seed links are inside results');
assert.ok(frostResult.indexOf('id="planLink"') < frostResult.indexOf('id="frostSeeds"'), 'free tools come before frost seed links');
checkLinks(api.lineHtml('', 'Indoor', 'indoor', 'If you need seeds:', 'cool', 'Cool'), 'frost');

const frostGuide = fs.readFileSync(path.join(root, 'guides/frost-date.html'), 'utf8');
assert.strictEqual((frostGuide.match(/class="seed-line"/g) || []).length, 1);
assert.ok(frostGuide.includes('/js/affiliate-config.js') && frostGuide.includes('/js/affiliate.js'));
['tools/soil-calculator.html', 'guides/raised-bed.html'].forEach(function (f) {
  assert.ok(!/seed-line|seedsnow\.com/.test(fs.readFileSync(path.join(root, f), 'utf8')), f + ' has no seed placement');
});
assert.ok(!/seed-line|seedsnow\.com/.test(fs.readFileSync(path.join(root, 'guides/spacing.html'), 'utf8')), 'spacing guide has no seed placement');

const plannerJs = fs.readFileSync(path.join(root, 'js/planner.js'), 'utf8');
const shopBlock = plannerJs.slice(plannerJs.indexOf('const shop = Logic.shopping('), plannerJs.indexOf("\n    const notes = [];"));
assert.ok(shopBlock.length > 0);
function renderShop(plants, seeds) {
  const el = {};
  vm.runInNewContext(shopBlock, {
    Logic: { shopping: function () { return plants; } },
    state: { plants: [] }, byId: {},
    window: { BloomAffiliateApi: seeds },
    $: function () { return el; },
    esc: api.esc
  });
  return el.innerHTML;
}
const planned = renderShop([
  { id: 'tomato', name: 'Tomato', squares: 2, plants: 1 },
  { id: 'garlic', name: 'Garlic', squares: 1, plants: 4 }
], api);
assert.ok(planned.includes('Seeds for this plan'));
assert.ok(!planned.slice(0, planned.indexOf('</table>')).includes('seedsnow.com'), 'free shopping list has no affiliate links');
assert.ok(planned.indexOf('Affiliate link:') < planned.indexOf('https://www.seedsnow.com'), 'planner disclosure comes before its links');
checkLinks(planned, 'planner');
assert.ok(!renderShop([], api).includes('seedsnow.com'));
assert.ok(renderShop([{ id: 'tomato', name: 'Tomato', squares: 2, plants: 1 }], null).includes('<table>'), 'shopping list works without affiliates');

assert.ok(disc.includes('Every tool on this site stays free to use.'));
assert.ok(disc.includes(cfg.disclosureText));

console.log('affiliate tests passed');
