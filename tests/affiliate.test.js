/* Seed shop config: links stay hidden until a URL is set, and use sponsored attrs. */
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

assert.ok(cfg, 'config is loaded');
assert.strictEqual(cfg.defaultUrl, '', 'defaultUrl starts empty');
assert.strictEqual(cfg.plants.cucumber, '', 'cucumber URL starts empty');
assert.strictEqual(api.urlFor('cucumber'), '', 'urlFor is empty when unset');
assert.strictEqual(api.urlFor('bean'), '', 'bush bean URL is empty when unset');
assert.strictEqual(api.lineHtml('cucumber'), '', 'Seeds line is empty when unset');
assert.ok(cfg.disclosureText.includes('We may earn a small commission if you buy through this link'));
assert.ok(cfg.disclosureText.includes("doesn't change the price"));
assert.ok(cfg.disclosureText.includes('every tool stays free'));
assert.strictEqual(api.disclosurePath(), '/disclosure.html');

cfg.plants.cucumber = 'https://example-shop.test/cucumber?ref=test';
assert.strictEqual(api.urlFor('cucumber'), 'https://example-shop.test/cucumber?ref=test');
assert.strictEqual(api.urlFor('basil'), '', 'other plants stay empty without a default');
const html = api.lineHtml('cucumber', 'Shop cucumber seeds');
assert.ok(html.indexOf('Seeds:') === 0);
assert.ok(html.includes('target="_blank"'));
assert.ok(html.includes('rel="sponsored noopener"'));
assert.ok(html.includes('href="https://example-shop.test/cucumber?ref=test"'));
assert.ok(html.includes('Shop cucumber seeds'));
assert.ok(html.includes('Full disclosure'));
assert.ok(html.includes('href="/disclosure.html"'));
assert.ok(!html.includes('http://example-shop'), 'http URLs are not used');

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

const disc = fs.readFileSync(path.join(root, 'disclosure.html'), 'utf8');
assert.ok(disc.includes('We may earn a small commission if you buy through this link'));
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
