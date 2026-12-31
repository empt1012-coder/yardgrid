/* Dec 31, 2026: free "when to start seeds indoors" tool. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const seed = require('../js/seed-starting.js');
const plants = require('../js/plants.js').list;

assert.strictEqual(seed.crops.length, 19, '19 crops');

// Indoor windows match the planting calendar / plant library where it has one.
seed.crops.forEach(function (c) {
  const p = plants.find(x => x.id === c.id);
  if (p && p.indoor && ['broccoli', 'cabbage', 'leek', 'tomato', 'pepper', 'eggplant', 'marigold', 'cantaloupe', 'watermelon', 'wintersquash'].includes(c.id)) {
    assert.deepStrictEqual(c.start, p.indoor, c.id + ' indoor window matches the plant library');
  }
  if (c.page) assert.ok(fs.existsSync(path.join(root, 'tools', c.page)), c.id + ' plant page exists');
});

// Boston, last frost Apr 4, 2027. Today Dec 31, 2026.
const rows = seed.schedule(new Date(2027, 3, 4), new Date(2026, 11, 31));
for (let i = 1; i < rows.length; i++) assert.ok(rows[i - 1].startFrom <= rows[i].startFrom, 'sorted by start date');
const onion = rows.find(r => r.crop.id === 'onion');
assert.strictEqual(onion.status.key, 'now', 'onions are in their window on Dec 31 in Boston');
const tomato = rows.find(r => r.crop.id === 'tomato');
assert.strictEqual(tomato.startFrom.getMonth(), 1, 'tomato start in February for an Apr 4 frost');
assert.strictEqual(tomato.startFrom.getDate(), 28);
assert.strictEqual(tomato.outFrom.getMonth(), 3);
assert.strictEqual(tomato.outFrom.getDate(), 18);

const html = read('tools/seed-starting.html');
assert.ok(html.includes('<link rel="canonical" href="https://bloomandbedgarden.com/tools/seed-starting.html">'), 'canonical');
assert.ok(html.includes('data/charts/lookup.js') && html.includes('YardCharts.zipPlace'), 'reuses the frost ZIP lookup');
assert.ok(html.includes('href="/supplies.html#seed-starting"'), 'supplies next step');
assert.ok(html.indexOf('id="results"') < html.indexOf('id="seedNext"'), 'next step is after the results');
assert.ok(html.includes('data-seed-topic="indoor"'), 'Seeds Now indoor link');
assert.strictEqual((html.split('<main')[1].split('</main>')[0].match(/href="[^"]*supplies\.html/g) || []).length, 1, 'one Supplies link in the main content');
assert.strictEqual((html.match(/data-seed-topic="indoor"/g) || []).length, 1, 'one Seeds Now link');
assert.ok(/id="seedTable"[\s\S]*?<\/table>\s*<\/div>\s*<div id="seedNext"/.test(html), 'note is directly below the results table');
assert.ok(html.includes('<div class="card seed-results" id="results" hidden>'), 'results and note start hidden');
assert.ok(html.includes('Why these dates:') && html.includes('5–7 for tomatoes and 6–8 for peppers'), 'note matches tomato and pepper windows');
assert.ok(!/amazon/i.test(html.split('<footer')[0]), 'no Amazon links on the seed tool');
assert.ok(!/plus\.html/i.test(html.split('<footer')[0]), 'no Plus pitch');
assert.ok(read('sitemap.xml').includes('<loc>https://bloomandbedgarden.com/tools/seed-starting.html</loc>'), 'in sitemap');
['tools/frost-dates.html', 'charts/planting-calendar.html', 'charts/monthly/january.html', 'supplies.html', 'index.html'].forEach(function (f) {
  assert.ok(read(f).includes('seed-starting.html'), f + ' links to the seed tool');
});
const plan = read('plan.html');
assert.ok(plan.includes('id="plusSignal"') && plan.includes('$5 a month or $30 a year'), 'planner Plus convenience line');
console.log('seed-starting tests passed');
