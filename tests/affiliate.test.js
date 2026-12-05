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
assert.ok(html.includes('rel="sponsored noopener"'));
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
assert.strictEqual(buy, '<a href="https://ok.test/home" target="_blank" rel="sponsored noopener">Buy seeds</a>');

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

console.log('affiliate tests passed');
