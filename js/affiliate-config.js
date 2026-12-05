/* Partner shop URLs for the planner "Buy seeds" button and the Seeds line
   on plant pages. Seeds Now via Refersion (accepted Dec 5, 2026).
   Tracking parameter: rfsn=9446175.15dcdb, appended to Seeds Now pages
   as documented at https://support.refersion.com/en/articles/1064016-how-to-create-and-use-referral-links
   (https://www.yourdomain.com?rfsn=123456.abc123, and the same parameter
   on a product or collection path for deep links).

   The button and Seeds lines stay hidden when the resolved URL is empty.
   HTTPS URLs only. Do not add third-party scripts or tracking pixels. */
(function (root) {
  var track = '?rfsn=9446175.15dcdb&utm_source=refersion&utm_medium=affiliate&utm_campaign=9446175.15dcdb';
  root.BloomAffiliate = {
    defaultUrl: 'https://www.seedsnow.com/' + track,
    plants: {
      cucumber: 'https://www.seedsnow.com/collections/shop-cucumber-seeds' + track,
      bean: 'https://www.seedsnow.com/collections/grow-your-own-bush-beans' + track,
      basil: 'https://www.seedsnow.com/collections/basil-seeds' + track,
      garlic: 'https://www.seedsnow.com/collections/all-garlic-bulbs' + track,
      carrot: 'https://www.seedsnow.com/collections/shop-carrot-seeds' + track
    },
    disclosureText: 'We may earn a small commission if you buy through this link. It doesn\'t change the price, and every tool stays free.',
    disclosureHref: '/disclosure.html'
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
