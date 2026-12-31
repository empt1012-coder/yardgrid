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
    disclosureHref: '/disclosure.html',
    /* Amazon Associates: fallback for garden supplies that Seeds Now doesn't cover.
       Website only; never use these links in newsletters or email. */
    amazon: {
      "tag": "bloomandbed-20",
      "disclosureText": "Affiliate link: As an Amazon Associate we earn from qualifying purchases. It doesn't change the price, and every tool stays free.",
      "products": {
        "soil": {
          "query": "raised bed soil mix",
          "label": "Bagged raised bed soil mix"
        },
        "compost": {
          "query": "bagged garden compost",
          "label": "Bagged garden compost"
        },
        "soilTest": {
          "query": "garden soil test kit",
          "label": "Garden soil test kit"
        },
        "brackets": {
          "query": "raised garden bed corner brackets",
          "label": "Raised bed corner brackets"
        },
        "bedKit": {
          "query": "raised garden bed kit",
          "label": "Raised bed kit"
        },
        "trays": {
          "query": "seed starting trays",
          "label": "Seed-starting trays"
        },
        "seedMix": {
          "query": "seed starting mix",
          "label": "Seed-starting mix"
        },
        "heatMat": {
          "query": "seedling heat mat",
          "label": "Seedling heat mat"
        },
        "growLight": {
          "query": "LED grow lights for seedlings",
          "label": "Grow lights for seedlings"
        },
        "thermometer": {
          "query": "soil thermometer",
          "label": "Soil thermometer"
        },
        "rowCover": {
          "query": "insect netting garden row cover",
          "label": "Garden insect netting"
        },
        "frostCover": {
          "query": "frost protection fabric plants",
          "label": "Frost protection fabric"
        },
        "hoops": {
          "query": "garden row cover hoops",
          "label": "Garden row cover hoops"
        },
        "labels": {
          "query": "plant labels",
          "label": "Plant labels"
        },
        "tomatoCage": {
          "query": "tomato cages",
          "label": "Tomato cage"
        },
        "tomatoTrellis": {
          "query": "tomato trellis",
          "label": "Tomato trellis"
        },
        "cucumberTrellis": {
          "query": "cucumber trellis",
          "label": "Cucumber trellis"
        },
        "peaTrellis": {
          "query": "pea trellis netting",
          "label": "Pea trellis"
        },
        "sturdyTrellis": {
          "query": "heavy duty garden trellis squash",
          "label": "Sturdy garden trellis"
        },
        "slings": {
          "query": "melon support slings",
          "label": "Melon support slings"
        },
        "stakes": {
          "query": "garden plant stakes",
          "label": "Garden plant stakes"
        },
        "soaker": {
          "query": "soaker hose for raised beds",
          "label": "Soaker hose"
        },
        "wateringCan": {
          "query": "watering can with rose",
          "label": "Watering can with a sprinkler head"
        },
        "fork": {
          "query": "garden fork",
          "label": "Garden fork"
        },
        "trowel": {
          "query": "garden hand trowel",
          "label": "Hand trowel"
        },
        "gloves": {
          "query": "gardening gloves",
          "label": "Gardening gloves"
        },
        "snips": {
          "query": "flower snips",
          "label": "Flower snips"
        },
        "bulbPlanter": {
          "query": "bulb planter",
          "label": "Bulb planter"
        },
        "grid": {
          "query": "square foot gardening grid divider 4x4",
          "label": "Square-foot grid divider"
        },
        "tape": {
          "query": "measuring tape",
          "label": "Measuring tape"
        },
        "growBag": {
          "query": "potato grow bags",
          "label": "Potato grow bag"
        },
        "straw": {
          "query": "garden straw mulch",
          "label": "Garden straw mulch"
        },
        "pot": {
          "query": "herb planter pot with drainage",
          "label": "Herb pot with drainage"
        },
        "scissors": {
          "query": "herb scissors",
          "label": "Herb scissors"
        },
        "weeder": {
          "query": "hand weeding tool",
          "label": "Hand weeder"
        },
        "soilBags": {
          "query": "raised bed soil mix",
          "label": "Shop soil bags / compost on Amazon"
        },
        "lumber": {
          "query": "cedar lumber for raised garden beds",
          "label": "raised bed lumber (Amazon)"
        },
        "kitPlain": {
          "query": "raised garden bed kit",
          "label": "raised bed kits (Amazon)"
        },
        "soilPlain": {
          "query": "raised bed soil mix",
          "label": "raised bed soil mix (Amazon)"
        },
        "handTools": {
          "query": "garden hand tools",
          "label": "Hand tools (Amazon)"
        },
        "homeSoil": {
          "query": "raised bed soil mix",
          "label": "Soil bags (Amazon)"
        },
        "homeTrays": {
          "query": "seed starting trays",
          "label": "Seed-starting trays (Amazon)"
        },
        "homeTest": {
          "query": "garden soil test kit",
          "label": "Soil test kits (Amazon)"
        },
        "seed-scallion": {
          "query": "green onion seeds",
          "label": "green onion seeds"
        },
        "seed-bean": {
          "query": "bush bean seeds",
          "label": "bush bean seeds"
        },
        "seed-spinach": {
          "query": "spinach seeds",
          "label": "spinach seeds"
        },
        "seed-garlic": {
          "query": "garlic bulbs for planting",
          "label": "garlic bulbs"
        },
        "seed-lettuce": {
          "query": "leaf lettuce seeds",
          "label": "leaf lettuce seeds"
        },
        "seed-chard": {
          "query": "swiss chard seeds",
          "label": "swiss chard seeds"
        },
        "seed-basil": {
          "query": "basil seeds",
          "label": "basil seeds"
        },
        "seed-broccoli": {
          "query": "broccoli seeds",
          "label": "broccoli seeds"
        },
        "seed-cabbage": {
          "query": "cabbage seeds",
          "label": "cabbage seeds"
        },
        "seed-pepper": {
          "query": "pepper seeds",
          "label": "pepper seeds"
        },
        "seed-eggplant": {
          "query": "eggplant seeds",
          "label": "eggplant seeds"
        },
        "seed-tomato": {
          "query": "tomato seeds",
          "label": "tomato seeds"
        },
        "seed-cucumber": {
          "query": "cucumber seeds",
          "label": "cucumber seeds"
        },
        "seed-squash": {
          "query": "summer squash seeds",
          "label": "summer squash seeds"
        },
        "seed-pea": {
          "query": "pea seeds",
          "label": "pea seeds"
        },
        "seed-kale": {
          "query": "kale seeds",
          "label": "kale seeds"
        },
        "seed-potato": {
          "query": "seed potatoes for planting",
          "label": "seed potatoes"
        },
        "seed-onion": {
          "query": "bulbing onion seeds",
          "label": "bulbing onion seeds"
        },
        "seed-leek": {
          "query": "leek seeds",
          "label": "leek seeds"
        },
        "seed-turnip": {
          "query": "turnip seeds",
          "label": "turnip seeds"
        },
        "seed-kohlrabi": {
          "query": "kohlrabi seeds",
          "label": "kohlrabi seeds"
        },
        "seed-mustard": {
          "query": "mustard seeds",
          "label": "mustard seeds"
        },
        "seed-wintersquash": {
          "query": "winter squash seeds",
          "label": "winter squash seeds"
        },
        "seed-cantaloupe": {
          "query": "cantaloupe seeds",
          "label": "cantaloupe seeds"
        },
        "seed-watermelon": {
          "query": "watermelon seeds",
          "label": "watermelon seeds"
        },
        "seed-marigold": {
          "query": "marigold seeds",
          "label": "marigold seeds"
        }
      },
      "placements": {
        "soilCalculator": {
          "layout": "soil",
          "items": [
            {
              "product": "soilBags",
              "why": ""
            },
            {
              "product": "soilTest",
              "why": "For checking an existing bed."
            }
          ]
        },
        "planner": {
          "gear": "/guides/garden-gear.html#beds",
          "items": [
            {
              "product": "bedKit",
              "why": "A ready-made frame for a new bed. Compare its dimensions with your plan."
            },
            {
              "product": "brackets",
              "why": "Joins the corners if you are building a bed from boards."
            },
            {
              "product": "soaker",
              "why": "Waters along the length of a planted bed, close to the soil."
            }
          ]
        },
        "frostDates": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "trays",
              "why": "Holds seedlings started indoors before your last frost date."
            },
            {
              "product": "heatMat",
              "why": "Provides extra warmth for starting warm-season seeds indoors, such as peppers."
            },
            {
              "product": "frostCover",
              "why": "Offers light protection for transplants when a cold night is forecast."
            }
          ]
        },
        "raisedBedGuide": {
          "layout": "materials",
          "items": [
            {
              "product": "lumber",
              "why": ""
            },
            {
              "product": "kitPlain",
              "why": ""
            },
            {
              "product": "soilPlain",
              "why": ""
            }
          ]
        },
        "frostGuide": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "thermometer",
              "why": "Measures soil temperature, which is a useful check alongside your frost date."
            },
            {
              "product": "trays",
              "why": "For seeds you count backward from the last frost to start indoors."
            },
            {
              "product": "frostCover",
              "why": "Can be placed over tender plants when the forecast calls for frost."
            }
          ]
        },
        "spacingGuide": {
          "gear": "/guides/garden-gear.html#beds",
          "items": [
            {
              "product": "tape",
              "why": "Measures the inside of a bed and the distances between plants."
            },
            {
              "product": "grid",
              "why": "Divides a 4 × 4 foot bed into one-foot squares. You can also mark squares with string."
            },
            {
              "product": "peaTrellis",
              "why": "Lets climbing crops grow upward where the spacing notes call for a trellis."
            }
          ]
        },
        "january": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "trays",
              "why": "For flowers and vegetables started indoors toward the end of January."
            },
            {
              "product": "seedMix",
              "why": "A fine mix made for sowing seeds indoors."
            },
            {
              "product": "growLight",
              "why": "Gives indoor seedlings additional light."
            },
            {
              "product": "soilTest",
              "why": "Lets you check existing garden soil while you plan spring beds."
            }
          ]
        },
        "february": {
          "gear": "/guides/garden-gear.html#soil",
          "items": [
            {
              "product": "trays",
              "why": "For onions, leeks, brassicas, and early tomatoes started indoors."
            },
            {
              "product": "heatMat",
              "why": "Adds warmth for early tomato seedlings started indoors."
            },
            {
              "product": "soilTest",
              "why": "Helps you decide what an existing bed needs before spring planting."
            },
            {
              "product": "compost",
              "why": "Tops up an existing bed or adds organic matter to a new one."
            }
          ]
        },
        "december": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "frostCover",
              "why": "Covers plants growing outdoors through cooler winter nights."
            },
            {
              "product": "hoops",
              "why": "Keeps fabric above the leaves of winter crops."
            },
            {
              "product": "trays",
              "why": "Gets supplies ready for indoor seed starting in the coming weeks."
            }
          ]
        },
        "monthlyTasks": {
          "gear": "/guides/garden-gear.html#soil",
          "items": [
            {
              "product": "soilTest",
              "why": "Checks the soil before spring bed preparation."
            },
            {
              "product": "trays",
              "why": "For starting summer vegetables indoors."
            },
            {
              "product": "fork",
              "why": "Loosens soil and mixes in compost before planting."
            }
          ]
        },
        "plantingCalendar": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "labels",
              "why": "Records what was planted and when."
            },
            {
              "product": "trays",
              "why": "For crops the calendar shows as starting indoors."
            },
            {
              "product": "thermometer",
              "why": "Checks whether the soil is warm enough for outdoor sowing."
            }
          ]
        },
        "spacingChart": {
          "gear": "/guides/garden-gear.html#beds",
          "items": [
            {
              "product": "grid",
              "why": "Marks one-foot sections in a 4 × 4 foot bed."
            },
            {
              "product": "cucumberTrellis",
              "why": "Supports vining crops where the chart notes that they are trellised."
            },
            {
              "product": "labels",
              "why": "Identifies crops planted close together."
            }
          ]
        },
        "cutFlowers": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "bulbPlanter",
              "why": "Makes planting holes for flower bulbs."
            },
            {
              "product": "stakes",
              "why": "Supports tall flower stems."
            },
            {
              "product": "snips",
              "why": "Cuts flower stems for arrangements."
            }
          ]
        },
        "checklist": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "trowel",
              "why": "Handles small planting and transplanting jobs through the season."
            },
            {
              "product": "gloves",
              "why": "Keeps your hands cleaner during weeding, planting, and cleanup."
            },
            {
              "product": "fork",
              "why": "Loosens beds for spring planting and fall cleanup."
            }
          ]
        },
        "plant-tomato": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "trays",
              "why": "For starting tomato seedlings indoors."
            },
            {
              "product": "tomatoCage",
              "why": "Supports tomato plants when put in place at planting time."
            }
          ]
        },
        "plant-cucumber": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "cucumberTrellis",
              "why": "Lets cucumber vines climb and saves bed space."
            },
            {
              "product": "soaker",
              "why": "Waters the soil along the row."
            }
          ]
        },
        "plant-pea": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "peaTrellis",
              "why": "Gives pea vines something to climb."
            },
            {
              "product": "labels",
              "why": "Marks separate sowings if you plant several small batches."
            }
          ]
        },
        "plant-broccoli": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "trays",
              "why": "For starting transplants indoors."
            },
            {
              "product": "rowCover",
              "why": "Acts as a physical barrier against cabbage butterflies and other insects when its edges are secured."
            },
            {
              "product": "hoops",
              "why": "Holds a cover above the leaves."
            }
          ]
        },
        "plant-cabbage": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "trays",
              "why": "For starting transplants indoors."
            },
            {
              "product": "rowCover",
              "why": "Acts as a physical barrier against cabbage butterflies and other insects when its edges are secured."
            },
            {
              "product": "hoops",
              "why": "Holds a cover above the leaves."
            }
          ]
        },
        "plant-kale": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "rowCover",
              "why": "A physical barrier against cabbage butterflies and other insects when its edges are secured."
            },
            {
              "product": "hoops",
              "why": "Holds the cover above the plants."
            }
          ]
        },
        "plant-kohlrabi": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "rowCover",
              "why": "A physical barrier against cabbage butterflies and other insects when its edges are secured."
            },
            {
              "product": "hoops",
              "why": "Holds the cover above the plants."
            }
          ]
        },
        "plant-mustard": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "rowCover",
              "why": "A physical barrier against cabbage butterflies and other insects when its edges are secured."
            },
            {
              "product": "hoops",
              "why": "Holds the cover above the plants."
            }
          ]
        },
        "plant-turnip": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "rowCover",
              "why": "A physical barrier against cabbage butterflies and other insects when its edges are secured."
            },
            {
              "product": "hoops",
              "why": "Holds the cover above the plants."
            }
          ]
        },
        "plant-pepper": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "trays",
              "why": "For starting pepper seedlings indoors."
            },
            {
              "product": "heatMat",
              "why": "Adds warmth below the tray while pepper seeds germinate."
            },
            {
              "product": "stakes",
              "why": "Supports pepper plants as fruit develops."
            }
          ]
        },
        "plant-eggplant": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "trays",
              "why": "For starting eggplant seedlings indoors."
            },
            {
              "product": "heatMat",
              "why": "Adds warmth below the tray while eggplant seeds germinate."
            },
            {
              "product": "stakes",
              "why": "Supports branches as the fruit gets heavier."
            }
          ]
        },
        "plant-leek": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "trays",
              "why": "For sowing leeks indoors before transplanting."
            },
            {
              "product": "growLight",
              "why": "Provides light during the indoor growing period."
            }
          ]
        },
        "plant-carrot": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "fork",
              "why": "Loosens the bed before direct sowing and helps lift roots at harvest."
            },
            {
              "product": "rowCover",
              "why": "Forms a barrier over the bed against carrot flies when secured at the edges."
            }
          ]
        },
        "plant-parsnip": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "fork",
              "why": "Loosens deep soil before sowing and helps lift roots at harvest."
            },
            {
              "product": "labels",
              "why": "Marks the row while parsnip seeds take time to emerge."
            }
          ]
        },
        "plant-lettuce": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "wateringCan",
              "why": "Gives a gentle watering to newly sown seeds and small plants."
            },
            {
              "product": "frostCover",
              "why": "Provides light protection for lettuce on cool nights."
            }
          ]
        },
        "plant-spinach": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "wateringCan",
              "why": "Waters a newly sown patch with a gentle spray."
            },
            {
              "product": "frostCover",
              "why": "Adds a light layer of protection in cool weather."
            }
          ]
        },
        "plant-bean": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "thermometer",
              "why": "Checks soil warmth before direct sowing bush beans."
            },
            {
              "product": "compost",
              "why": "Adds organic matter to the bed before planting."
            }
          ]
        },
        "plant-potato": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "growBag",
              "why": "An option for growing potatoes in a container instead of the ground."
            },
            {
              "product": "fork",
              "why": "Loosens soil around potatoes in a bed when you dig them up."
            }
          ]
        },
        "plant-garlic": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "trowel",
              "why": "Makes small holes for planting individual cloves."
            },
            {
              "product": "straw",
              "why": "Covers the bed over winter after fall planting."
            }
          ]
        },
        "plant-onion": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "trays",
              "why": "For starting onions from seed rather than from sets."
            },
            {
              "product": "weeder",
              "why": "Removes small weeds between closely spaced onions."
            }
          ]
        },
        "plant-squash": {
          "gear": "/guides/garden-gear.html#watering",
          "items": [
            {
              "product": "compost",
              "why": "Adds organic matter to the planting area."
            },
            {
              "product": "soaker",
              "why": "Waters the soil beneath the spreading leaves."
            }
          ]
        },
        "plant-wintersquash": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "sturdyTrellis",
              "why": "Supports the vines if you use the trellised spacing shown on this page."
            },
            {
              "product": "slings",
              "why": "Supports growing fruit on a trellis. Heavy fruit can also be left to grow on the ground."
            },
            {
              "product": "soaker",
              "why": "Brings water to the soil around the base of the plants."
            }
          ]
        },
        "plant-cantaloupe": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "sturdyTrellis",
              "why": "Supports the vines if you use the trellised spacing shown on this page."
            },
            {
              "product": "slings",
              "why": "Supports growing fruit on a trellis. Heavy fruit can also be left to grow on the ground."
            },
            {
              "product": "soaker",
              "why": "Brings water to the soil around the base of the plants."
            }
          ]
        },
        "plant-watermelon": {
          "gear": "/guides/garden-gear.html#protection",
          "items": [
            {
              "product": "sturdyTrellis",
              "why": "Supports the vines if you use the trellised spacing shown on this page."
            },
            {
              "product": "slings",
              "why": "Supports growing fruit on a trellis. Heavy fruit can also be left to grow on the ground."
            },
            {
              "product": "soaker",
              "why": "Brings water to the soil around the base of the plants."
            }
          ]
        },
        "plant-basil": {
          "gear": "/guides/garden-gear.html#hand-tools",
          "items": [
            {
              "product": "pot",
              "why": "Lets you grow basil near the kitchen or on a patio."
            },
            {
              "product": "scissors",
              "why": "Cuts leaves and stem tips when harvesting."
            }
          ]
        },
        "plant-marigold": {
          "gear": "/guides/garden-gear.html#seed-starting",
          "items": [
            {
              "product": "trays",
              "why": "For marigold seeds started indoors."
            },
            {
              "product": "trowel",
              "why": "Makes small holes for setting out seedlings."
            }
          ]
        },
        "gear-seed-starting": {
          "items": [
            {
              "product": "trays",
              "why": "Divides seedlings into separate cells, which makes transplanting easier.",
              "heading": "Sowing seeds indoors"
            },
            {
              "product": "seedMix",
              "why": "Provides a fine, light mix for sowing in any clean container that drains."
            },
            {
              "product": "heatMat",
              "why": "Warms the mix for seeds such as peppers and eggplant; it is optional for many cool-season crops.",
              "heading": "Warmth and light"
            },
            {
              "product": "growLight",
              "why": "Lights seedlings when a window does not provide enough light."
            }
          ],
          "gearSection": true
        },
        "gear-soil": {
          "items": [
            {
              "product": "soilTest",
              "why": "Gives a basic reading before you decide whether to add amendments.",
              "heading": "Checking existing soil"
            },
            {
              "product": "soil",
              "why": "Fills a small raised bed or replaces soil that has settled.",
              "heading": "Filling or topping up a bed"
            },
            {
              "product": "compost",
              "why": "Adds organic matter to a soil mix."
            }
          ],
          "gearSection": true
        },
        "gear-beds": {
          "items": [
            {
              "product": "bedKit",
              "why": "Comes as a set sized for a particular bed.",
              "heading": "Making a new bed"
            },
            {
              "product": "brackets",
              "why": "Joins boards if you build a bed in your own size."
            },
            {
              "product": "grid",
              "why": "Divides a 4 × 4 foot bed into squares; string laid across the bed does the same job.",
              "heading": "Laying out the squares"
            }
          ],
          "gearSection": true
        },
        "gear-protection": {
          "items": [
            {
              "product": "rowCover",
              "why": "Keeps many insects off crops such as broccoli and cabbage when the edges are secured.",
              "heading": "Covering plants"
            },
            {
              "product": "frostCover",
              "why": "Provides light protection against a cold night."
            },
            {
              "product": "hoops",
              "why": "Keeps netting or fabric off the leaves.",
              "heading": "Holding a cover"
            },
            {
              "product": "tomatoCage",
              "why": "Supports tomato plants if installed at planting time.",
              "heading": "Supporting climbing and tall crops"
            },
            {
              "product": "sturdyTrellis",
              "why": "Lets peas, beans, cucumbers, and other vines grow upward; check that it can carry the crop."
            }
          ],
          "gearSection": true
        },
        "gear-watering": {
          "items": [
            {
              "product": "soaker",
              "why": "Delivers water slowly along a bed.",
              "heading": "Watering beds"
            },
            {
              "product": "wateringCan",
              "why": "Suits seedlings, pots, and small beds."
            }
          ],
          "gearSection": true
        },
        "gear-hand-tools": {
          "items": [
            {
              "product": "trowel",
              "why": "Digs small holes for seedlings and transplants.",
              "heading": "Planting and digging"
            },
            {
              "product": "fork",
              "why": "Loosens soil and lifts root crops."
            },
            {
              "product": "weeder",
              "why": "Removes weeds from between plants.",
              "heading": "Weeding and harvesting"
            },
            {
              "product": "snips",
              "why": "Cuts flowers and herbs."
            },
            {
              "product": "thermometer",
              "why": "Measures soil temperature before sowing or transplanting.",
              "heading": "Checking when to plant outdoors"
            },
            {
              "product": "gloves",
              "why": "Keeps soil off your hands during planting and cleanup."
            }
          ],
          "gearSection": true
        },
        "frostSecondary": {
          "layout": "secondary",
          "items": [
            {
              "product": "soilTest",
              "why": "",
              "label": "garden soil test kit"
            }
          ]
        },
        "secondary-carrot": {
          "layout": "secondary",
          "items": [
            {
              "product": "soilTest",
              "why": "",
              "label": "garden soil test kit"
            }
          ]
        },
        "secondary-radish": {
          "layout": "secondary",
          "items": [
            {
              "product": "soilTest",
              "why": "",
              "label": "garden soil test kit"
            }
          ]
        },
        "secondary-scallion": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-scallion",
              "why": "",
              "label": "green onion seeds"
            }
          ]
        },
        "secondary-beet": {
          "layout": "secondary",
          "items": [
            {
              "product": "soilTest",
              "why": "",
              "label": "garden soil test kit"
            }
          ]
        },
        "secondary-bean": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-bean",
              "why": "",
              "label": "bush bean seeds"
            }
          ]
        },
        "secondary-spinach": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-spinach",
              "why": "",
              "label": "spinach seeds"
            }
          ]
        },
        "secondary-garlic": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-garlic",
              "why": "",
              "label": "garlic bulbs"
            }
          ]
        },
        "secondary-lettuce": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-lettuce",
              "why": "",
              "label": "leaf lettuce seeds"
            }
          ]
        },
        "secondary-chard": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-chard",
              "why": "",
              "label": "swiss chard seeds"
            }
          ]
        },
        "secondary-basil": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-basil",
              "why": "",
              "label": "basil seeds"
            }
          ]
        },
        "secondary-broccoli": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-broccoli",
              "why": "",
              "label": "broccoli seeds"
            }
          ]
        },
        "secondary-cabbage": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-cabbage",
              "why": "",
              "label": "cabbage seeds"
            }
          ]
        },
        "secondary-pepper": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-pepper",
              "why": "",
              "label": "pepper seeds"
            }
          ]
        },
        "secondary-eggplant": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-eggplant",
              "why": "",
              "label": "eggplant seeds"
            }
          ]
        },
        "secondary-tomato": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-tomato",
              "why": "",
              "label": "tomato seeds"
            }
          ]
        },
        "secondary-cucumber": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-cucumber",
              "why": "",
              "label": "cucumber seeds"
            }
          ]
        },
        "secondary-squash": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-squash",
              "why": "",
              "label": "summer squash seeds"
            }
          ]
        },
        "secondary-pea": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-pea",
              "why": "",
              "label": "pea seeds"
            }
          ]
        },
        "secondary-kale": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-kale",
              "why": "",
              "label": "kale seeds"
            }
          ]
        },
        "secondary-potato": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-potato",
              "why": "",
              "label": "seed potatoes"
            }
          ]
        },
        "secondary-onion": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-onion",
              "why": "",
              "label": "bulbing onion seeds"
            }
          ]
        },
        "secondary-leek": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-leek",
              "why": "",
              "label": "leek seeds"
            }
          ]
        },
        "secondary-turnip": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-turnip",
              "why": "",
              "label": "turnip seeds"
            }
          ]
        },
        "secondary-kohlrabi": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-kohlrabi",
              "why": "",
              "label": "kohlrabi seeds"
            }
          ]
        },
        "secondary-mustard": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-mustard",
              "why": "",
              "label": "mustard seeds"
            }
          ]
        },
        "secondary-parsnip": {
          "layout": "secondary",
          "items": [
            {
              "product": "soilTest",
              "why": "",
              "label": "garden soil test kit"
            }
          ]
        },
        "secondary-wintersquash": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-wintersquash",
              "why": "",
              "label": "winter squash seeds"
            }
          ]
        },
        "secondary-cantaloupe": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-cantaloupe",
              "why": "",
              "label": "cantaloupe seeds"
            }
          ]
        },
        "secondary-watermelon": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-watermelon",
              "why": "",
              "label": "watermelon seeds"
            }
          ]
        },
        "secondary-marigold": {
          "layout": "secondary",
          "items": [
            {
              "product": "seed-marigold",
              "why": "",
              "label": "marigold seeds"
            }
          ]
        },
        "home": {
          "layout": "home",
          "items": [
            {
              "product": "homeSoil",
              "why": "Fill a small raised bed or top up an existing one."
            },
            {
              "product": "homeTrays",
              "why": "Start seedlings indoors before spring."
            },
            {
              "product": "handTools",
              "why": "Basic tools for planting, weeding, and digging."
            },
            {
              "product": "homeTest",
              "why": "Check existing soil before adding amendments."
            }
          ]
        }
      }
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
