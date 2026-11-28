/* Monthly planting checklists are free, print-friendly, and not gated. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const months = ['december', 'january', 'february'];
const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');

months.forEach(function (month) {
  const rel = 'printables/' + month + '-checklist.html';
  const html = fs.readFileSync(path.join(root, rel), 'utf8');
  const label = month.charAt(0).toUpperCase() + month.slice(1);
  assert.ok(html.includes('<h1>' + label + ' planting checklist</h1>'), rel + ' has the month heading');
  assert.ok(html.includes('id="print"') && html.includes('Print this checklist'), rel + ' has a print button');
  assert.ok(html.includes('class="printable-checklist"'), rel + ' uses printable styles');
  assert.ok(html.includes('check-list'), rel + ' has checkbox-style lists');
  assert.ok(/nothing here is gated/i.test(html) || /do not require a sign-up|no sign-up|not require a sign-up/i.test(html) || html.includes('Nothing here is gated'), rel + ' says it is not gated');
  assert.ok(!/sign up to (download|print|get)|email required|subscribe to download/i.test(html), rel + ' does not gate the checklist');
  assert.ok(html.includes('/charts/monthly/' + month + '.html'), rel + ' links the monthly to-do page');
  assert.ok(html.includes('/tools/frost-dates.html'), rel + ' links the frost tool');
  assert.ok(html.includes('/charts/what-to-plant.html'), rel + ' links what-to-plant');
  assert.ok(html.includes('gardeningsolutions.ifas.ufl.edu'), rel + ' cites UF/IFAS');
  assert.ok(html.includes('extension.umn.edu'), rel + ' cites University of Minnesota');
  assert.ok(html.includes('extension.psu.edu'), rel + ' cites Penn State');
  assert.ok(sitemap.includes('<loc>https://bloomandbedgarden.com/' + rel + '</loc>'), rel + ' is in the sitemap');
});

const frost = fs.readFileSync(path.join(root, 'tools/frost-dates.html'), 'utf8');
months.forEach(function (month) {
  assert.ok(frost.includes('/printables/' + month + '-checklist.html'), 'frost tool links ' + month);
});

months.forEach(function (month) {
  const html = fs.readFileSync(path.join(root, 'charts/monthly/' + month + '.html'), 'utf8');
  assert.ok(html.includes('Print this checklist'), month + ' monthly page offers the printable');
  assert.ok(html.includes('/printables/' + month + '-checklist.html'), month + ' monthly page links the printable');
});

const checklist = fs.readFileSync(path.join(root, 'charts/checklist.html'), 'utf8');
assert.ok(checklist.includes('/printables/december-checklist.html'), 'seasonal checklist links the December printable');

const css = fs.readFileSync(path.join(root, 'css/site.css'), 'utf8');
assert.ok(css.includes('.printable-checklist .check-list'), 'print checklist styles exist');
assert.ok(css.includes('.print-banner'), 'print banner style exists');

console.log('printables tests passed');
