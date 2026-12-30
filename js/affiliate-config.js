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
      basil: 'https://www.seedsnow.com/collections/basil-seeds' + track,
      bean: 'https://www.seedsnow.com/collections/grow-your-own-bush-beans' + track,
      beet: 'https://www.seedsnow.com/collections/shop-beet-seeds' + track,
      broccoli: 'https://www.seedsnow.com/collections/shop-broccoli-seeds' + track,
      cabbage: 'https://www.seedsnow.com/collections/cabbage' + track,
      cantaloupe: 'https://www.seedsnow.com/collections/cantaloupe' + track,
      carrot: 'https://www.seedsnow.com/collections/shop-carrot-seeds' + track,
      chard: 'https://www.seedsnow.com/collections/grow-your-own-heirloom-swiss-chard-100-non-gmo' + track,
      cucumber: 'https://www.seedsnow.com/collections/shop-cucumber-seeds' + track,
      eggplant: 'https://www.seedsnow.com/collections/shop-eggplant-seeds' + track,
      garlic: 'https://www.seedsnow.com/collections/all-garlic-bulbs' + track,
      kale: 'https://www.seedsnow.com/collections/grow-your-own-kale' + track,
      kohlrabi: 'https://www.seedsnow.com/collections/shop-kohlrabi-seeds' + track,
      leek: 'https://www.seedsnow.com/collections/shop-leek-seeds' + track,
      lettuce: 'https://www.seedsnow.com/collections/grow-your-own-lettuce' + track,
      marigold: 'https://www.seedsnow.com/collections/marigold-herb' + track,
      mustard: 'https://www.seedsnow.com/collections/shop-mustard-seeds' + track,
      onion: 'https://www.seedsnow.com/collections/shop-onion-seeds' + track,
      parsnip: 'https://www.seedsnow.com/collections/all-parsnip-seeds' + track,
      pea: 'https://www.seedsnow.com/collections/shop-pea-seeds' + track,
      pepper: 'https://www.seedsnow.com/collections/pepper-seeds' + track,
      potato: 'https://www.seedsnow.com/collections/organic-seed-potato-collection' + track,
      radish: 'https://www.seedsnow.com/collections/grow-your-own-heirloom-radish-100-non-gmo' + track,
      scallion: 'https://www.seedsnow.com/search?q=scallion&type=product&' + track.slice(1),
      spinach: 'https://www.seedsnow.com/collections/spinach-seed-shop' + track,
      squash: 'https://www.seedsnow.com/collections/all-summer-squash' + track,
      tomato: 'https://www.seedsnow.com/collections/shop-tomato-seeds' + track,
      turnip: 'https://www.seedsnow.com/collections/turnip' + track,
      watermelon: 'https://www.seedsnow.com/collections/shop-watermelon-seeds' + track,
      wintersquash: 'https://www.seedsnow.com/collections/all-winter-squash' + track
    },
    /* General placements favor indoor seed starting and cool-season crops
       in late winter and early spring. Review and rotate in later seasons. */
    topics: {
      indoor: 'https://www.seedsnow.com/collections/seed-personality-start-indoors' + track,
      cool: 'https://www.seedsnow.com/collections/cool-season-crops' + track
    },
    disclosureText: 'Affiliate link: We may earn a small commission if you buy through this link. It doesn\'t change the price, and every tool stays free.',
    disclosureHref: '/disclosure.html'
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
