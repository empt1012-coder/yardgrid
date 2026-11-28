/* Newsletter signup is a plain link to Beehiiv, with no embed or Plus pitch. */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const SUBSCRIBE = 'https://bloomandbedgarden.beehiiv.com/subscribe';
const HEADING = 'Get the weekly garden notes';
const COPY = 'Each Saturday email includes what to plant that week and the month\'s printable checklist. Free, unsubscribe anytime.';
const pages = [
  'index.html',
  'plan.html',
  'tools/frost-dates.html',
  'tools/soil-calculator.html',
  'charts/what-to-plant.html',
  'charts/monthly/december.html',
  'charts/monthly/january.html',
  'charts/monthly/february.html',
  'printables/december-checklist.html',
  'printables/january-checklist.html',
  'printables/february-checklist.html'
];

pages.forEach(function (rel) {
  const html = fs.readFileSync(path.join(root, rel), 'utf8');
  assert.ok(html.includes('class="') && /class="[^"]*notes-signup/.test(html), rel + ' has the signup block');
  assert.ok(html.includes(HEADING), rel + ' has the signup heading');
  assert.ok(html.includes(COPY), rel + ' has the signup copy');
  assert.ok(!/<iframe\b/i.test(html), rel + ' has no iframe');
  assert.ok(!/beehiiv\.com\/[^"']+\.js|subscribe-form|embed\.beehiiv/i.test(html), rel + ' has no Beehiiv script');
  const signup = html.match(/<section class="[^"]*notes-signup[^"]*"[\s\S]*?<\/section>/);
  assert.ok(signup, rel + ' has a signup section');
  assert.ok(signup[0].includes('href="' + SUBSCRIBE + '"'), rel + ' button points at the subscribe page');
  assert.ok(signup[0].includes('target="_blank"'), rel + ' opens the subscribe page in a new tab');
  assert.ok(!/plus/i.test(signup[0]), rel + ' signup does not pitch Plus');
  const footer = html.match(/<nav class="nav" aria-label="Footer">[\s\S]*?<\/nav>/);
  assert.ok(footer, rel + ' has a footer nav');
  assert.ok(footer[0].includes('href="' + SUBSCRIBE + '"'), rel + ' footer links to the subscribe page');
  assert.ok(footer[0].includes('Garden notes'), rel + ' footer names the notes');
  assert.ok(footer[0].includes('target="_blank"'), rel + ' footer opens the subscribe page in a new tab');
});

/* Frost dates: the signup sits right after the result card. */
const frost = fs.readFileSync(path.join(root, 'tools/frost-dates.html'), 'utf8');
const frostIdx = frost.indexOf('id="results"');
const signupIdx = frost.indexOf('notes-signup');
const proseIdx = frost.indexOf('What these dates mean');
assert.ok(frostIdx !== -1 && signupIdx > frostIdx && proseIdx > signupIdx, 'frost signup is after the result card');

/* Planner: the signup stays outside the save / keep panel and does not sit in the editing UI. */
const plan = fs.readFileSync(path.join(root, 'plan.html'), 'utf8');
const keepBlock = plan.slice(plan.indexOf('id="keepGarden"'), plan.indexOf('id="plantsToggle"'));
assert.ok(!/notes-signup|beehiiv\.com\/subscribe/.test(keepBlock), 'planner signup is not inside the save panel');
assert.ok(plan.indexOf('plan-app') < plan.indexOf('plan-notes-signup'), 'planner signup is below the editor');
assert.ok(plan.indexOf('id="printSheet"') < plan.indexOf('plan-notes-signup'), 'planner signup is after the print sheet');

const toml = fs.readFileSync(path.join(root, 'netlify.toml'), 'utf8');
assert.ok(/form-action 'self'/.test(toml), 'forms still stay on this site');

const css = fs.readFileSync(path.join(root, 'css/site.css'), 'utf8');
assert.ok(css.includes('.plan-notes-signup'), 'planner signup has compact styling');

function walk(dir, out) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(function (e) {
    if (e.name === '.git' || e.name === 'node_modules') return;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (e.name.endsWith('.html')) out.push(full);
  });
  return out;
}
walk(root, []).forEach(function (f) {
  const rel = path.relative(root, f).split(path.sep).join('/');
  const html = fs.readFileSync(f, 'utf8');
  const footer = html.match(/<nav class="nav" aria-label="Footer">[\s\S]*?<\/nav>/);
  assert.ok(footer, rel + ' has a footer nav');
  assert.ok(footer[0].includes('href="' + SUBSCRIBE + '"'), rel + ' footer links to the subscribe page');
  assert.ok(footer[0].includes('Garden notes'), rel + ' footer names the notes');
});

console.log('newsletter signup tests passed');
