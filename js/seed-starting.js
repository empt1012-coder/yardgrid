/* Indoor seed-starting schedule counted from the average last spring frost date.
   Offsets are days from the last spring 32°F date. Negative is before it.
   Sources are listed on tools/seed-starting.html. Where the planting calendar
   already has an indoor window for a crop, the same offsets are used here. */
(function (root, factory) {
  var api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.SeedStarting = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  var CROPS = [
    { id: 'onion', name: 'Onions', page: '../plants/onion.html', start: [-112, -84], out: [-28, -14] },
    { id: 'leek', name: 'Leeks', page: '../plants/leek.html', start: [-56, -42], out: [-14, -14] },
    { id: 'broccoli', name: 'Broccoli', page: '../plants/broccoli.html', start: [-77, -49], out: [-28, -14] },
    { id: 'cabbage', name: 'Cabbage', page: '../plants/cabbage.html', start: [-77, -49], out: [-28, -14] },
    { id: 'kale', name: 'Kale', page: '../plants/kale.html', start: [-56, -42], out: [-28, -14], note: 'Optional; often sown directly' },
    { id: 'lettuce', name: 'Leaf lettuce', page: '../plants/lettuce.html', start: [-56, -42], out: [-28, -14], note: 'Optional; often sown directly' },
    { id: 'cauliflower', name: 'Cauliflower', page: '', start: [-63, -35], out: [-14, 0] },
    { id: 'parsley', name: 'Parsley', page: '', start: [-56, -42], out: [0, 0] },
    { id: 'eggplant', name: 'Eggplant', page: '../plants/eggplant.html', start: [-49, -28], out: [14, 14] },
    { id: 'pepper', name: 'Peppers', page: '../plants/pepper.html', start: [-42, -28], out: [14, 14] },
    { id: 'basil', name: 'Basil', page: '../plants/basil.html', start: [-55, -41], out: [1, 1] },
    { id: 'tomato', name: 'Tomatoes', page: '../plants/tomato.html', start: [-35, -21], out: [14, 14] },
    { id: 'marigold', name: 'Marigolds', page: '../plants/marigold.html', start: [-28, -28], out: [0, 0] },
    { id: 'zinnia', name: 'Zinnias', page: '', start: [-28, -28], out: [0, 0] },
    { id: 'cucumber', name: 'Cucumbers', page: '../plants/cucumber.html', start: [-28, -21], out: [0, 7], note: 'Optional; often sown directly' },
    { id: 'squash', name: 'Summer squash', page: '../plants/squash.html', start: [-28, -28], out: [0, 7], note: 'Optional; direct sowing is preferred' },
    { id: 'cantaloupe', name: 'Cantaloupe', page: '../plants/cantaloupe.html', start: [-7, 0], out: [14, 14], note: 'Only if you transplant' },
    { id: 'watermelon', name: 'Watermelon', page: '../plants/watermelon.html', start: [-7, 0], out: [14, 14], note: 'Only if you transplant' },
    { id: 'wintersquash', name: 'Winter squash', page: '../plants/wintersquash.html', start: [-7, 0], out: [14, 14], note: 'Only if you transplant' }
  ];

  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }

  function statusFor(today, from, to) {
    var t = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
    var day = 86400000;
    if (t > to.getTime()) return { key: 'past', label: 'Passed' };
    if (t >= from.getTime()) return { key: 'now', label: 'Start now' };
    if (from.getTime() - t <= 21 * day) return { key: 'soon', label: 'Coming up' };
    return { key: 'later', label: 'Later' };
  }

  /* frost: Date of the average last spring frost for the season being planned. */
  function schedule(frost, today) {
    return CROPS.map(function (c) {
      var startFrom = addDays(frost, c.start[0]);
      var startTo = addDays(frost, c.start[1]);
      return {
        crop: c,
        startFrom: startFrom,
        startTo: startTo,
        outFrom: addDays(frost, c.out[0]),
        outTo: addDays(frost, c.out[1]),
        status: statusFor(today, startFrom, startTo)
      };
    }).sort(function (a, b) {
      return (a.startFrom - b.startFrom) || (a.startTo - b.startTo) || a.crop.name.localeCompare(b.crop.name);
    });
  }

  return { crops: CROPS, schedule: schedule, statusFor: statusFor };
});
