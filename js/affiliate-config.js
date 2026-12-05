/* Partner shop URLs for the planner "Buy seeds" button and the Seeds line
   on plant pages. Leave every URL empty until a program is approved and
   you have a real tracking link. The button and Seeds lines stay hidden
   when the resolved URL is empty, so there is never a dead link.

   Fill:
     defaultUrl  — fallback tracking link (program homepage is fine)
     plants.*    — optional deep links for a plant (cucumber, bean, basil,
                   garlic, carrot, and any other js/plants.js id)

   Do not add third-party scripts or tracking pixels. HTTPS URLs only. */
(function (root) {
  root.BloomAffiliate = {
    defaultUrl: '',
    plants: {
      cucumber: '',
      bean: '',
      basil: '',
      garlic: '',
      carrot: ''
    },
    disclosureText: 'We may earn a small commission if you buy through this link. It doesn\'t change the price, and every tool stays free.',
    disclosureHref: '/disclosure.html'
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
