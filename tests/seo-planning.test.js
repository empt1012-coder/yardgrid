/* Dec 27, 2026: soil calculator and January–February planning SEO batch. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const soil = require('../js/soil.js');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const files = [
  'tools/soil-calculator.html', 'tools/frost-dates.html',
  'charts/monthly/january.html', 'charts/monthly/february.html',
  'guides/raised-bed.html', 'guides/frost-date.html', 'plan.html',
  'plants/tomato.html', 'charts/cut-flowers.html', 'guides/spacing.html',
  'plants/lettuce.html', 'plants/broccoli.html', 'zones/zone-5b.html',
  'charts/square-foot-spacing.html'
];

files.forEach(function (f) {
  const s = read(f);
  const title = decode(s.match(/<title>([^<]*)<\/title>/)[1]);
  const desc = decode(s.match(/<meta name="description" content="([^"]+)">/)[1]);
  assert.ok(title.length >= 50 && title.length <= 60, f + ' title length ' + title.length + ': ' + title);
  assert.ok(desc.length >= 140 && desc.length <= 155, f + ' description length ' + desc.length + ': ' + desc);
  const main = (s.match(/<main\b[\s\S]*?<\/main>/) || [''])[0];
  if (f.startsWith('guides/') || f.startsWith('charts/monthly/')) {
    assert.ok(!/plus\.html/i.test(main), f + ' has no Plus pitch in the guide');
  }
  if (f !== 'plan.html') {
    const content = main.split('<nav class="tool-links"')[0];
    const links = [...content.matchAll(/href="([^"]+)"/g)].map(m => new URL(m[1], 'https://bloomandbedgarden.com/' + f).pathname);
    ['/plan.html', '/tools/soil-calculator.html', '/tools/frost-dates.html'].forEach(function (target) {
      if ('/' + f !== target) assert.ok(links.includes(target), f + ' links in context to ' + target);
    });
  }
});

const soilPage = read('tools/soil-calculator.html');
assert.ok(soilPage.indexOf('id="beds"') < soilPage.indexOf('id="depth-and-mix"'), 'calculator stays before explanatory content');
const topUp = soil.calculate({ shape: 'rect', length: 8, lengthUnit: 'ft', width: 4, widthUnit: 'ft', depth: 2, depthUnit: 'in', count: 1 });
assert.strictEqual(soil.formatVolume(topUp.cubicFeet), '5.33');
assert.strictEqual(topUp.bags['1'], 6);
assert.ok(soilPage.includes('<tr><th scope="row">0.75</th><td>0.03</td><td>1</td><td>1</td><td>1</td></tr>'));

const frost = read('tools/frost-dates.html');
assert.ok(!/2026/.test(frost), 'frost tool no longer refers to 2026 planting');
assert.ok(frost.includes('not a forecast for 2027'));

console.log('seo planning tests passed', files.length, 'pages');
