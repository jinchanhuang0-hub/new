import { minimumOrder } from "../lib/minimumOrder";
import StaticPage from "../components/StaticPage";
import { halloweenProducts } from "./halloweenProducts";
import { footerHtml } from "../components/footerHtml";
import { getCategoryKeyForItem, getCategoryPath, getProductPath, productCategories, productItemCategoryKey } from "../lib/siteRoutes";
import { compareProductEntriesBySkuDesc } from "../lib/productSorting";
import { siteHeaderHtml } from "../components/siteHeaderHtml";
import {
  buildProcurementContentHtml,
  productProcurementProfiles,
} from "./procurementContent";


export const productItems = {
  ...halloweenProducts,
  "uv-printed-masquerade-day-lapel-pin": {
    title: "UV Printed Masquerade Day Lapel Pin",
    image: "assets/images/type-pins-uv-printed-masquerade-day.png",
    alt: "UV printed masquerade day lapel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Full color UV printing with clear epoxy coating",
    sku: "UP-PIN-017",
    usage: "Event merchandise, retail gifts, photo artwork pins",
    categories: "Lapel Pins, UV Printed Pins, Full Color Printed Pins",
    quoteProduct: "Lapel Pins",
    lead: "This UV printed masquerade day lapel pin uses full color UV printing to reproduce photo-style artwork, crisp color transitions and glossy surface detail for event merchandise, retail gifts and promotional collections."
  },
  "skull-axe-3d-zinc-alloy-lapel-pin": {
    title: "Skull Axe 3D Zinc Alloy Lapel Pin",
    image: "assets/images/type-pins-3d-zinc-alloy.png",
    alt: "Skull axe 3D zinc alloy lapel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "3D die casting and antique plating",
    sku: "UP-PIN-016",
    usage: "Retail collections, club merchandise, events",
    categories: "Lapel Pins, 3D Lapel Pins, Zinc Alloy Pins",
    quoteProduct: "Lapel Pins",
    lead: "This skull axe 3D zinc alloy lapel pin features sculpted metal relief, antique plating and bold dimensional detail for retail collections, club merchandise, event giveaways and promotional gifts."
  },
  "aaa-antique-round-lapel-pin": {
    title: "AAA Antique Round Lapel Pin",
    image: "assets/images/type-pins-aaa-antique-round.png",
    alt: "AAA antique round lapel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and antique plating",
    sku: "UP-PIN-015",
    usage: "Club merchandise, awards, retail gifts",
    categories: "Lapel Pins, Antique Pins, Round Pins",
    quoteProduct: "Lapel Pins",
    lead: "This AAA antique round lapel pin uses raised metal lettering, textured recessed detail and antique plating for club merchandise, recognition gifts, retail collections and event promotions."
  },
  "halloween-letter-s-soft-enamel-pin": {
    title: "Halloween Letter S Soft Enamel Pin",
    image: "assets/images/type-pins-halloween-letter-s-soft-enamel.png",
    alt: "Halloween letter S soft enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-015",
    usage: "Halloween merchandise, retail collections, events",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This Halloween letter S soft enamel pin features a custom letter shape, seasonal artwork and colorful recessed enamel for retail collections, event merchandise, club campaigns and promotional gifts."
  },
  "fire-breathing-queen-soft-enamel-pin": {
    title: "Fire Breathing Queen Soft Enamel Pin",
    image: "assets/images/type-pins-fire-breathing-queen-soft-enamel.png",
    alt: "Fire Breathing Queen soft enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-014",
    usage: "Statement merchandise, retail collections, events",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This Fire Breathing Queen soft enamel pin features bold lettering, flame artwork and vivid recessed enamel for statement merchandise, retail collections, events and promotional gifts."
  },
  "winged-anime-character-soft-enamel-pin-set": {
    title: "Winged Anime Character Soft Enamel Pin Set",
    image: "assets/images/type-pins-winged-anime-character-soft-enamel-set.png",
    alt: "Winged anime character soft enamel pin set",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-013",
    usage: "Fan merchandise, retail collections, events",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This winged anime character soft enamel pin set features detailed character artwork, raised metal outlines and colorful recessed enamel for fan merchandise, retail collections, events and promotional gifts."
  },
  "wizard-bunny-soft-enamel-pin-set": {
    title: "Wizard Bunny Soft Enamel Pin Set",
    image: "assets/images/type-pins-wizard-bunny-soft-enamel-set.png",
    alt: "Wizard bunny soft enamel pin set",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-012",
    usage: "Cute merchandise, retail collections, events",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This wizard bunny soft enamel pin set features cute bunny artwork, polished gold plating and colorful recessed enamel for retail collections, event merchandise, club campaigns and promotional gifts."
  },
  "horror-guts-soft-enamel-pin": {
    title: "Horror Guts Soft Enamel Pin",
    image: "assets/images/type-pins-horror-guts-soft-enamel.png",
    alt: "Horror guts soft enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-011",
    usage: "Horror merchandise, retail collections, events",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This horror guts soft enamel pin features bold comic-style artwork, vivid recessed enamel color and raised dark metal outlines for retail collections, event merchandise, fan campaigns and promotional gifts."
  },
  "rosemount-irish-soft-enamel-pin": {
    title: "Rosemount Irish Soft Enamel Pin",
    image: "assets/images/type-pins-rosemount-irish-soft-enamel.png",
    alt: "Rosemount Irish soft enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-010",
    usage: "School spirit, sports events, retail gifts",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This Rosemount Irish soft enamel pin features bold school spirit lettering, a mascot emblem and colorful recessed enamel for sports events, alumni programs, retail collections and promotional gifts."
  },
  "tiger-face-soft-enamel-pin": {
    title: "Tiger Face Soft Enamel Pin",
    image: "assets/images/type-pins-tiger-face-soft-enamel.png",
    alt: "Tiger face soft enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-009",
    usage: "Animal merchandise, retail collections, events",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This tiger face soft enamel pin features colorful animal artwork, recessed enamel color and raised dark metal outlines for retail collections, event merchandise, club campaigns and promotional gifts."
  },
  "christmas-enamel-pin-set": {
    title: "Christmas Enamel Pin Set",
    image: "assets/images/latest-christmas-enamel-pins.jpg",
    alt: "Christmas enamel pin set",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-PIN-005",
    usage: "Holiday promotions, retail gifts, events",
    categories: "Lapel Pins, Christmas Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This Christmas enamel pin set includes festive pin designs for holiday retail programs, brand campaigns, gift boxes and seasonal event merchandise."
  },
  "lost-my-way-floral-hard-enamel-pin": {
    title: "Lost My Way Floral Hard Enamel Pin",
    image: "assets/images/type-pins-lost-my-way-floral.jpg",
    alt: "Lost My Way floral hard enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and hard enamel filling",
    sku: "UP-PIN-008",
    usage: "Inspirational gifts, retail collections, events",
    categories: "Lapel Pins, Hard Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This Lost My Way floral hard enamel pin combines a purple compass-style background, floral artwork and smooth enamel for gifts, retail collections, events and club campaigns."
  },
  "yellow-character-hard-enamel-pin": {
    title: "Yellow Character Hard Enamel Pin",
    image: "assets/images/type-pins-yellow-character.jpg",
    alt: "Yellow character hard enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and hard enamel filling",
    sku: "UP-PIN-007",
    usage: "Character merchandise, events, retail gifts",
    categories: "Lapel Pins, Hard Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This yellow character hard enamel pin features bright enamel color, polished smooth surfaces and playful character artwork for event merchandise, retail collections, club campaigns and promotional gifts."
  },
  "auburn-proud-soft-enamel-pin": {
    title: "Auburn Proud Soft Enamel Pin",
    image: "assets/images/type-pins-auburn-proud.jpg",
    alt: "Auburn Proud green soft enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting and soft enamel filling",
    sku: "UP-PIN-006",
    usage: "School spirit, alumni events, retail gifts",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This Auburn Proud soft enamel pin uses green enamel, raised metal outlines and bold lettering for school spirit programs, alumni events, club merchandise and retail gift collections."
  },
  "green-character-soft-enamel-pin-set": {
    title: "Green Character Soft Enamel Pin Set",
    image: "assets/images/type-pins-soft-enamel.jpg",
    alt: "Green character soft enamel pin set",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-PIN-001",
    usage: "Brand events, clubs, retail gifts",
    categories: "Lapel Pins, Soft Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "This custom soft enamel pin set features raised metal outlines and colorful recessed enamel. It is suitable for brand merchandise, club rewards, event giveaways, fan collectibles and retail accessories."
  },
  "box-cat-and-umbrella-cat-enamel-pins": {
    title: "Box Cat and Umbrella Cat Enamel Pins",
    image: "assets/images/type-pins-hard-enamel.jpg",
    alt: "Box cat and umbrella cat hard enamel pins",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-PIN-002",
    usage: "Retail gifts, fan merch, promotional sets",
    categories: "Lapel Pins, Hard Enamel Pins",
    quoteProduct: "Lapel Pins",
    lead: "These colorful cat enamel pins use smooth enamel color fills and polished metal edges. They work well for retail collections, brand mascots, artist merch and gift campaigns."
  },
  "antique-silver-guitar-crest-enamel-pin": {
    title: "Antique Silver Guitar Crest Enamel Pin",
    image: "assets/images/type-pins-die-struck.jpg",
    alt: "Antique silver guitar crest enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-PIN-003",
    usage: "Music events, awards, souvenir pins",
    categories: "Lapel Pins, Die Struck Pins",
    quoteProduct: "Lapel Pins",
    lead: "This antique silver guitar crest pin shows raised relief detail with an aged metal finish. It is suited for music events, collectible awards, venue merchandise and commemorative gifts."
  },
  "glitter-tour-truck-printed-enamel-pin": {
    title: "Glitter Tour Truck Printed Enamel Pin",
    image: "assets/images/type-pins-printed.jpg",
    alt: "Glitter tour truck printed enamel pin",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Printing and enamel filling",
    sku: "UP-PIN-004",
    usage: "Campaign merch, events, retail souvenirs",
    categories: "Lapel Pins, Printed Pins",
    quoteProduct: "Lapel Pins",
    lead: "This truck-shaped printed enamel pin combines detailed artwork with bright color accents. It is ideal for promotional campaigns, roadshow merchandise, souvenir programs and retail gift lines."
  },
  "blank-double-sided-coins-light-gold-brass-tone": {
    title: "Blank Double-Sided Coins with Light Gold Brass-Tone Finish",
    seoTitle: "Blank Double-Sided Coins | Light Gold Brass-Tone Finish",
    image: "assets/images/blank-double-sided-coins-light-gold-brass-tone.webp",
    alt: "Two blank light gold coins with reeded edges, one on a clear acrylic stand and one leaning beside it on a white background.",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Metal alloy",
    process: "Brushed light gold brass-tone finish and reeded edge detailing",
    sku: "UP-COIN-040",
    usage: "Custom commemorative coins, branded tokens and event keepsakes",
    categories: "Challenge Coins, Double Sided Coins, Blank Coins",
    quoteProduct: "Challenge Coins",
    lead: "These blank double-sided coins feature a light gold brass-tone finish, finely brushed faces and narrow raised rims. Reeded edges add a traditional coin detail, while the unmarked front and back provide space for personalized artwork. The subtle surface texture creates a soft metallic sheen.",
    description: "For custom commemorative coins, branded tokens or event keepsakes, the two faces can accommodate different designs—for example, a logo on the front and a date or message on the reverse. Send your artwork, preferred diameter and thickness, order quantity and packaging requirements to discuss the specifications and suitable customization method."
  },
  "victoria-police-st-michael-challenge-coin": {
    title: "Victoria Police St. Michael Challenge Coin",
    image: "assets/images/type-coins-victoria-police-st-michael.png",
    alt: "Victoria Police St. Michael double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and antique plating",
    sku: "UP-COIN-037",
    usage: "Police units, patron saint gifts, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Victoria Police St. Michael challenge coin combines antique silver relief, double-sided police artwork and detailed plating for recognition, commemorative gifts and collector programs."
  },
  "jennifer-jo-cobb-racing-challenge-coin": {
    title: "Jennifer Jo Cobb Racing Challenge Coin",
    image: "assets/images/type-coins-jennifer-jo-cobb-racing.png",
    alt: "Jennifer Jo Cobb Racing double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-036",
    usage: "Racing teams, charity programs, events",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Jennifer Jo Cobb Racing challenge coin features double sided racing artwork, bright enamel color and polished metal texture for motorsport events, charity programs, team recognition and fan merchandise."
  },
  "marine-nationale-commandant-challenge-coin": {
    title: "Marine Nationale Commandant Challenge Coin",
    image: "assets/images/type-coins-marine-nationale-commandant.png",
    alt: "Marine Nationale Commandant double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-035",
    usage: "Naval units, command gifts, ceremonies",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Marine Nationale Commandant challenge coin pairs naval vessel artwork with antique relief and color enamel for naval unit gifts, command recognition, ceremonies and commemorative programs."
  },
  "houston-community-college-emt-challenge-coin": {
    title: "Houston Community College EMT Challenge Coin",
    image: "assets/images/type-coins-houston-community-college-emt.png",
    alt: "Houston Community College EMT double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-034",
    usage: "Medical training, colleges, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Houston Community College EMT challenge coin uses antique copper plating, medical training artwork and double sided relief for EMT programs, college recognition, graduation gifts and award events."
  },
  "dice-dungeons-inspiration-challenge-coin": {
    title: "Dice Dungeons Inspiration Challenge Coin",
    image: "assets/images/type-coins-dice-dungeons-inspiration.png",
    alt: "Dice Dungeons Inspiration double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and antique plating",
    sku: "UP-COIN-033",
    usage: "Gaming clubs, tabletop events, collector gifts",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Dice Dungeons Inspiration challenge coin features a custom octagon shape, antique metal texture and fantasy game artwork for tabletop events, gaming clubs, retail gifts and collector programs."
  },
  "ibew-eastern-wyoming-challenge-coin": {
    title: "IBEW Eastern Wyoming Challenge Coin",
    image: "assets/images/type-coins-ibew-eastern-wyoming.png",
    alt: "IBEW Eastern Wyoming double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-032",
    usage: "Union locals, trade groups, member gifts",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This IBEW Eastern Wyoming challenge coin uses bright enamel color, double sided union artwork and polished metal borders for local chapters, member gifts, trade events and recognition programs."
  },
  "marine-corps-daniel-joseph-moran-challenge-coin": {
    title: "Marine Corps Daniel Joseph Moran Challenge Coin",
    image: "assets/images/type-coins-marine-corps-daniel-joseph-moran.png",
    alt: "Marine Corps Daniel Joseph Moran double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and antique plating",
    sku: "UP-COIN-031",
    usage: "Marine Corps gifts, memorials, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Marine Corps Daniel Joseph Moran challenge coin features antique relief, a rope edge and double-sided memorial artwork for recognition, remembrance events and collector sets."
  },
  "queensland-fire-emergency-service-challenge-coin": {
    title: "Queensland Fire Emergency Service Challenge Coin",
    image: "assets/images/type-coins-queensland-fire-emergency-service.png",
    alt: "Queensland Fire Emergency Service double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-030",
    usage: "Fire services, emergency teams, awards",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Queensland Fire Emergency Service challenge coin combines fire service emblem artwork, deep red enamel and double sided relief for emergency service teams, award ceremonies and commemorative programs."
  },
  "wenatchee-ibew-local-191-challenge-coin": {
    title: "Wenatchee IBEW Local 191 Challenge Coin",
    image: "assets/images/type-coins-wenatchee-ibew-local-191.png",
    alt: "Wenatchee IBEW Local 191 double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-029",
    usage: "Union locals, member recognition, events",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Wenatchee IBEW Local 191 challenge coin highlights double sided union artwork, blue enamel and antique relief for local chapter gifts, member recognition, labor events and collector programs."
  },
  "canada-border-services-pacific-region-challenge-coin": {
    title: "Canada Border Services Pacific Region Challenge Coin",
    image: "assets/images/type-coins-canada-border-services-pacific-region.png",
    alt: "Canada Border Services Pacific Region double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-028",
    usage: "Border services, enforcement teams, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Canada Border Services Pacific Region challenge coin uses official-style emblem artwork, airport details and double-sided enamel color for team recognition, gifts and ceremonies."
  },
  "pow-mia-you-are-not-forgotten-challenge-coin": {
    title: "POW MIA You Are Not Forgotten Challenge Coin",
    image: "assets/images/type-coins-pow-mia-you-are-not-forgotten.png",
    alt: "POW MIA You Are Not Forgotten double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-027",
    usage: "Memorial events, veteran gifts, ceremonies",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This POW MIA You Are Not Forgotten challenge coin uses black enamel, antique relief and double sided memorial artwork for veteran gifts, remembrance ceremonies, service organizations and collector programs."
  },
  "norwegian-defense-family-legion-challenge-coin": {
    title: "Norwegian Defense Family Legion Challenge Coin",
    image: "assets/images/type-coins-norwegian-defense-family-legion.png",
    alt: "Norwegian Defense Family Legion double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-026",
    usage: "Defense groups, family legions, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Norwegian Defense Family Legion challenge coin combines flag enamel, antique silver texture and double sided emblem artwork for defense organizations, family groups, recognition gifts and ceremonies."
  },
  "vancouver-police-retired-challenge-coin": {
    title: "Vancouver Police Retired Challenge Coin",
    image: "assets/images/type-coins-vancouver-police-retired.png",
    alt: "Vancouver Police Retired double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-025",
    usage: "Police departments, retirement gifts, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Vancouver Police Retired challenge coin presents polished gold tone details, double sided department artwork and dark enamel for retirement gifts, police recognition, ceremonies and commemorative collections."
  },
  "marina-de-guerra-peru-challenge-coin": {
    title: "Marina De Guerra Del Peru Challenge Coin",
    image: "assets/images/type-coins-marina-de-guerra-peru.png",
    alt: "Marina De Guerra Del Peru double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-024",
    usage: "Naval academies, military gifts, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Marina De Guerra Del Peru challenge coin features naval academy artwork, antique bronze relief and double sided enamel detail for naval academies, military gifts, ceremonies and collector programs."
  },
  "punish-blue-errors-aggressors-challenge-coin": {
    title: "Punish Blue Errors Aggressors Challenge Coin",
    image: "assets/images/type-coins-punish-blue-errors-aggressors.png",
    alt: "Punish Blue Errors Aggressors double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-023",
    usage: "Air units, defense teams, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Punish Blue Errors Aggressors challenge coin uses red and black enamel, aircraft artwork and double sided relief for air units, defense teams, morale gifts and collector programs."
  },
  "hmcs-bras-dor-royal-canadian-navy-challenge-coin": {
    title: "HMCS Bras D'Or Royal Canadian Navy Challenge Coin",
    image: "assets/images/type-coins-hmcs-bras-dor-royal-canadian-navy.png",
    alt: "HMCS Bras D'Or Royal Canadian Navy double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-022",
    usage: "Navy units, ship commemorations, awards",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This HMCS Bras D'Or Royal Canadian Navy challenge coin combines blue enamel, ship artwork and double sided relief for navy units, ship commemorations, awards and presentation gifts."
  },
  "saint-florian-firefighter-challenge-coin": {
    title: "Saint Florian Firefighter Challenge Coin",
    image: "assets/images/type-coins-saint-florian-firefighter.png",
    alt: "Saint Florian firefighter custom shape challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-021",
    usage: "Fire departments, firefighter gifts, ceremonies",
    categories: "Challenge Coins, Custom Shape Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Saint Florian firefighter challenge coin uses a custom shape, red enamel and raised relief artwork for fire department gifts, firefighter recognition, memorial events and commemorative programs."
  },
  "40-years-port-authority-challenge-coin": {
    title: "40 Years Port Authority Challenge Coin",
    image: "assets/images/type-coins-40-years-port-authority.jpg",
    alt: "40 years port authority double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and antique plating",
    sku: "UP-COIN-020",
    usage: "Service recognition, port authority awards, anniversaries",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This 40 Years Port Authority challenge coin features antique plating, raised service lettering and double sided relief for long service recognition, port authority awards and commemorative programs."
  },
  "stay-sharp-excellence-challenge-coin": {
    title: "Stay Sharp Excellence Challenge Coin",
    image: "assets/images/type-coins-stay-sharp-excellence.jpg",
    alt: "Stay Sharp Excellence double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-019",
    usage: "Team awards, training programs, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Stay Sharp Excellence challenge coin combines bold enamel color, skull artwork and double sided metal relief for team awards, training programs, recognition gifts and collector pieces."
  },
  "congressman-stephen-womack-challenge-coin": {
    title: "Congressman Stephen A. Womack Challenge Coin",
    image: "assets/images/type-coins-congressman-stephen-womack.jpg",
    alt: "Congressman Stephen A. Womack double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-018",
    usage: "Government offices, district gifts, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Congressman Stephen A. Womack challenge coin presents double sided government emblem artwork, enamel color and antique metal detail for district gifts, office recognition and commemorative programs."
  },
  "marine-corps-forces-north-challenge-coin": {
    title: "U.S. Marine Corps Forces North Challenge Coin",
    image: "assets/images/type-coins-marine-corps-forces-north.jpg",
    alt: "U.S. Marine Corps Forces North double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-017",
    usage: "Military units, command gifts, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This U.S. Marine Corps Forces North challenge coin uses double sided emblem artwork, polished gold tone metal and enamel color for military unit gifts, command recognition and ceremonies."
  },
  "united-states-space-force-challenge-coin": {
    title: "United States Space Force Challenge Coin",
    image: "assets/images/type-coins-united-states-space-force.jpg",
    alt: "United States Space Force double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-016",
    usage: "Space force units, technology teams, awards",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This United States Space Force challenge coin features double sided relief, dark enamel fields and dimensional insignia artwork for unit recognition, technology teams, awards and commemorations."
  },
  "cocoa-fire-department-challenge-coin": {
    title: "Cocoa Fire Department Challenge Coin",
    image: "assets/images/type-coins-cocoa-fire-department.jpg",
    alt: "Cocoa Fire Department double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-015",
    usage: "Fire departments, service awards, anniversaries",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Cocoa Fire Department challenge coin pairs double sided fire department artwork with polished enamel color for service anniversaries, department awards, community gifts and commemorative sets."
  },
  "arikara-horns-up-front-challenge-coin": {
    title: "Arikara Horns Up Front Challenge Coin",
    image: "assets/images/type-coins-arikara-horns-up-front.jpg",
    alt: "Arikara Horns Up Front double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-014",
    usage: "Military units, squadron gifts, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Arikara Horns Up Front challenge coin uses antique silver texture, colored enamel and double sided emblem artwork for military units, squadron gifts, recognition and collector programs."
  },
  "dod-cyber-red-team-conference-challenge-coin": {
    title: "DOD Cyber Red Team Conference Challenge Coin",
    image: "assets/images/type-coins-dod-cyber-red-team-conference.jpg",
    alt: "DOD Cyber Red Team Conference double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-013",
    usage: "Cyber teams, conferences, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This DOD Cyber Red Team Conference challenge coin features cyber themed artwork, double sided enamel detail and polished metal edges for conferences, cyber teams, operations groups and recognition gifts."
  },
  "storm-troopers-highway-patrol-challenge-coin": {
    title: "Storm Troopers Highway Patrol Challenge Coin",
    image: "assets/images/type-coins-storm-troopers-highway-patrol.jpg",
    alt: "Storm Troopers Highway Patrol double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-012",
    usage: "Highway patrol units, collector gifts, events",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Storm Troopers Highway Patrol challenge coin combines double sided patrol artwork, antique metal texture and colored enamel for highway patrol units, event gifts, recognition and collector programs."
  },
  "vancouver-police-service-challenge-coin": {
    title: "Vancouver Police Service Challenge Coin",
    image: "assets/images/type-coins-vancouver-police-service.jpg",
    alt: "Vancouver Police Service double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-011",
    usage: "Police units, commemorations, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Vancouver Police Service challenge coin presents double sided police emblems, antique silver texture and detailed edge artwork for department recognition, commemorative gifts and collector programs."
  },
  "emergency-task-force-challenge-coin": {
    title: "Emergency Task Force Challenge Coin",
    image: "assets/images/type-coins-emergency-task-force.jpg",
    alt: "Emergency Task Force double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-010",
    usage: "Task forces, emergency teams, awards",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Emergency Task Force challenge coin combines double sided relief, enamel color and antique metal details for emergency teams, award programs, unit identity and commemorative gifts."
  },
  "enlisted-advisor-military-challenge-coin": {
    title: "Enlisted Advisor Military Challenge Coin",
    image: "assets/images/type-coins-enlisted-advisor.jpg",
    alt: "Enlisted Advisor military double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-009",
    usage: "Military units, advisors, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This enlisted advisor military challenge coin features double sided insignia artwork, deep enamel color and polished metal borders for unit recognition, ceremonies and military gift programs."
  },
  "information-warfare-capabilities-challenge-coin": {
    title: "Information Warfare Capabilities Challenge Coin",
    image: "assets/images/type-coins-information-warfare.jpg",
    alt: "Information Warfare Capabilities double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-008",
    usage: "Military groups, cyber teams, awards",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Information Warfare Capabilities challenge coin uses double sided enamel artwork, raised lettering and polished plating for military groups, cyber teams, commemorations and award programs."
  },
  "musee-de-larmee-1670-challenge-coin": {
    title: "Musee De L'Armee 1670 Challenge Coin",
    image: "assets/images/type-coins-musee-de-larmee-1670.jpg",
    alt: "Musee De L'Armee 1670 double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-007",
    usage: "Museums, anniversaries, commemorations",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Musee De L'Armee 1670 challenge coin highlights double sided architectural artwork, antique silver relief and colored rim detail for museum gifts, anniversaries and commemorative collections."
  },
  "50-years-of-service-challenge-coin": {
    title: "50 Years of Service Challenge Coin",
    image: "assets/images/type-coins-50-years-service.jpg",
    alt: "50 years of service double-sided challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-COIN-006",
    usage: "Anniversaries, service awards, recognition",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This 50 Years of Service challenge coin pairs anniversary artwork with double sided enamel detail for service awards, organization milestones, recognition programs and commemorative gifts."
  },
  "3d-antique-firefighter-challenge-coins": {
    title: "3D Antique Firefighter Challenge Coin",
    image: "assets/images/type-coins-3d.jpg",
    alt: "3D antique firefighter challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-COIN-001",
    usage: "Recognition, departments, commemorations",
    categories: "Challenge Coins, 3D Coins",
    quoteProduct: "Challenge Coins",
    lead: "These antique challenge coins use dimensional relief and enamel details for a premium recognition piece. They are suitable for departments, clubs, memorial events and award programs."
  },
  "double-sided-anniversary-challenge-coin": {
    title: "Double Sided Anniversary Challenge Coin",
    image: "assets/images/type-coins-double-sided.jpg",
    alt: "Double sided anniversary challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-COIN-002",
    usage: "Anniversaries, recognition, ceremonies",
    categories: "Challenge Coins, Double Sided Coins",
    quoteProduct: "Challenge Coins",
    lead: "This double-sided challenge coin carries detailed artwork on both faces with antique metal finishing. It fits anniversary events, recognition ceremonies, unit gifts and collector programs."
  },
  "christmas-bell-challenge-coin": {
    title: "Christmas Bell Challenge Coin",
    image: "assets/images/latest-christmas-bell-challenge-coin.jpg",
    alt: "Christmas bell challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-COIN-005",
    usage: "Holiday gifts, commemorations, brand campaigns",
    categories: "Challenge Coins, Christmas Coins",
    quoteProduct: "Challenge Coins",
    lead: "This Christmas bell challenge coin uses festive raised relief and plated metal details for holiday gifts, commemorative campaigns, seasonal collections and presentation sets."
  },
  "cut-shape-route-map-challenge-coin": {
    title: "Cut Shape Route Map Challenge Coin",
    image: "assets/images/type-coins-cut-shape.jpg",
    alt: "Cut shape route map challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-COIN-003",
    usage: "Travel events, races, commemorations",
    categories: "Challenge Coins, Custom Shape Coins",
    quoteProduct: "Challenge Coins",
    lead: "This custom shaped route coin highlights map artwork with cut edges and colored details. It is useful for travel campaigns, race events, commemorative routes and destination souvenirs."
  },
  "antique-military-squadron-challenge-coins": {
    title: "Antique Military Squadron Challenge Coin",
    image: "assets/images/type-coins-antique.jpg",
    alt: "Antique military squadron challenge coin",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-COIN-004",
    usage: "Squadrons, military groups, awards",
    categories: "Challenge Coins, Antique Coins",
    quoteProduct: "Challenge Coins",
    lead: "These antique squadron coins combine military-style emblems with durable metal relief. They are suited for unit recognition, group identity, veteran gifts and official ceremonies."
  },
  "custom-pickleball-medals": {
    title: "Custom Pickleball Medals",
    image: "assets/images/pickleball-medal-podium-set.webp",
    alt: "Gold, silver and bronze pickleball medals with crossed paddles and color-coded ribbons for first, second and third place",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Metal, selected to suit the design",
    process: "Raised relief and three coordinated metal finishes",
    sku: "UP-MEDAL-047",
    usage: "Pickleball invitationals and tournament podium awards",
    categories: "Medals, Pickleball Medals, Tournament Awards",
    quoteProduct: "Medals",
    metaDescription: "This three-medal set carries the same crossed paddles and net across gold, silver and bronze finishes.",
    lead: "This three-medal set carries the same crossed paddles and net across gold, silver and bronze finishes. The placing appears below the paddle handles. Lime, blue and orange accents on the ribbons make each rank easy to identify at the awards table.",
    description: "Send your tournament name, logo and the number of podiums you need for each division. Specify the wording for each place and your preferred ribbon colors.",
  },
  "custom-pickleball-championship-medal": {
    title: "Custom Pickleball Championship Medal",
    image: "assets/images/pickleball-medal-championship.webp",
    alt: "Gold-tone championship medal with crossed navy paddles, a raised pickleball and an orange-trimmed ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Metal, selected to suit the design",
    process: "Raised detailing and color fill",
    sku: "UP-MEDAL-048",
    usage: "Pickleball championships and club tournament finals",
    categories: "Medals, Pickleball Medals, Tournament Awards",
    quoteProduct: "Medals",
    metaDescription: "A raised gold-tone pickleball sits above two navy paddles on an orange court.",
    lead: "A raised gold-tone pickleball sits above two navy paddles on an orange court. The tournament name runs around the rim, leaving the center clear for the paddle design. A navy ribbon with orange trim picks up the colors on the medal face.",
    description: "Share the championship name and club colors to plan the rim lettering and ribbon artwork.",
  },
  "custom-smash-volley-pickleball-medal": {
    title: "Custom Smash & Volley Pickleball Medal",
    image: "assets/images/pickleball-medal-smash-volley.webp",
    alt: "Smash & Volley medal with a player in relief and a black ribbon with gold stripes",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Metal, selected to suit the design",
    process: "Raised relief and antique-style finish",
    sku: "UP-MEDAL-049",
    usage: "Pickleball leagues and individual player awards",
    categories: "Medals, Pickleball Medals, Tournament Awards",
    quoteProduct: "Medals",
    metaDescription: "A player reaches across the net on this antique bronze-tone medal.",
    lead: "A player reaches across the net on this antique bronze-tone medal. The raised figure and lettering stand out against the dark recessed field. Gold stripes run along the edges of the black ribbon.",
    description: "Choose the wording for the upper and lower arcs. Include your league name or award title in the quote request so the lettering can be sized to fit.",
  },
  "custom-summer-slam-pickleball-medal": {
    title: "Custom Summer Slam Pickleball Medal",
    image: "assets/images/pickleball-medal-summer-slam.webp",
    alt: "Summer Slam medal with a blue and lime court, two paddles and a palm-print ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Metal, selected to suit the design",
    process: "Raised detailing and color fill",
    sku: "UP-MEDAL-050",
    usage: "Summer pickleball tournaments and club events",
    categories: "Medals, Pickleball Medals, Tournament Awards",
    quoteProduct: "Medals",
    metaDescription: "Two paddles flank a lime pickleball on a blue and lime court.",
    lead: "Two paddles flank a lime pickleball on a blue and lime court. The angular black frame widens below the net to hold the Summer Slam title. Palm silhouettes repeat on the matching printed ribbon.",
    description: "Send your summer event name and color palette to customize the title panel and coordinate the ribbon print.",
  },
  "custom-pickleball-open-shield-medal": {
    title: "Custom Pickleball Open Shield Medal",
    image: "assets/images/pickleball-medal-open-shield.webp",
    alt: "Silver-tone Pickleball Open shield with an openwork net, laurel branches and a dark green ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Metal, selected to suit the design",
    process: "Raised relief and antique-style finish",
    sku: "UP-MEDAL-051",
    usage: "Pickleball open tournaments and club awards",
    categories: "Medals, Pickleball Medals, Tournament Awards",
    quoteProduct: "Medals",
    metaDescription: "A raised pickleball sits against an openwork net in the middle of this silver-tone shield.",
    lead: "A raised pickleball sits against an openwork net in the middle of this silver-tone shield. Laurel branches frame the lower banner, and a dark green ribbon passes through the wide top slot.",
    description: "Use the space above the net for the tournament name and the lower banner for the division or award. Send both lines of text when requesting artwork.",
  },
  "custom-thanksgiving-5k-medal-antique-gold-finish": {
    title: "Custom Thanksgiving 5K Medal with Antique Gold Finish",
    image: "assets/images/custom-thanksgiving-5k-medal-antique-gold.webp",
    alt: "Antique gold-tone turkey-shaped 5K finisher medal with autumn-colored feathers and a harvest-print ribbon.",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting, antique gold-tone plating, color filling and printed ribbon assembly",
    sku: "UP-MEDAL-045",
    usage: "Community runs, school fundraisers, charity 5Ks and Thanksgiving finisher awards",
    categories: "Medals, Thanksgiving Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This Thanksgiving 5K finisher medal features a turkey-shaped outline, an antique gold-tone finish and feather details in burgundy, orange and green. The central panel displays the event name, race distance, finisher wording and year, framed by small leaf and acorn accents. A harvest-print neck ribbon connects through metal rings above the medal, complementing its traditional autumn design.",
    description: "For community runs, school fundraisers and charity 5Ks, the central panel can be customized around your event name and recognition message. Coordinate the ribbon artwork with your event colors, and specify any changes to the year or distance when planning repeat editions. Send your logo, required wording, order quantity and delivery date to discuss a custom version for your event."
  },
  "custom-5k-turkey-trot-medal-printed-ribbon": {
    title: "Custom 5K Turkey Trot Medal with Printed Ribbon",
    image: "assets/images/custom-5k-turkey-trot-medal-printed-ribbon.webp",
    alt: "Gold-tone 5KM Turkey Trot medal featuring a running turkey in sneakers and a teal ribbon printed with autumn leaves.",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting, gold-tone plating, color filling and printed ribbon assembly",
    sku: "UP-MEDAL-046",
    usage: "Thanksgiving fun runs, seasonal finisher awards and 5K or 10K race events",
    categories: "Medals, Turkey Trot Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "Large “5KM” lettering on a navy base makes the race distance easy to identify on this custom Turkey Trot medal. A turkey in running shoes appears mid-stride above the lettering, with colorful tail feathers outlined in gold-tone metal. The teal printed ribbon features autumn leaves and running turkey motifs, passing directly through the medal’s integrated top slot.",
    description: "The running design suits Thanksgiving fun runs and seasonal finisher awards where the race distance needs to stand out. For events offering both 5K and 10K races, distinct distance lettering and coordinated ribbon colors can help organizers separate award categories. Share your event branding, quantities for each distance and required arrival date to discuss a matching medal series."
  },
  "custom-christmas-tree-medal": {
    title: "Custom Christmas Tree Medal",
    image: "assets/images/custom-christmas-tree-medal.webp",
    alt: "Custom Christmas tree medal with candy cane details and navy ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and ribbon assembly",
    sku: "UP-MEDAL-044",
    usage: "Christmas gifts, holiday events, winter programs and commemorative awards",
    categories: "Medals, Christmas Medals, Holiday Gifts",
    quoteProduct: "Medals",
    lead: "This custom Christmas tree medal combines a decorated tree, candy cane details and a navy ribbon for seasonal award programs, holiday events and winter gifts."
  },
  "custom-reindeer-christmas-medal": {
    title: "Custom Reindeer Christmas Medal",
    image: "assets/images/custom-reindeer-christmas-medal.webp",
    alt: "Custom reindeer Christmas medal with red and green ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and ribbon assembly",
    sku: "UP-MEDAL-043",
    usage: "Christmas gifts, holiday events, winter programs and commemorative awards",
    categories: "Medals, Christmas Medals, Holiday Gifts",
    quoteProduct: "Medals",
    lead: "This custom reindeer Christmas medal features a reindeer, winter trees and seasonal color details with a red and green ribbon for holiday programs and commemorative gifts."
  },
  "kinderprinz-mascot-ribbon-medal": {
    title: "Kinderprinz Mascot Ribbon Medal",
    image: "assets/images/type-medals-kinderprinz-mascot-ribbon.png",
    alt: "Kinderprinz mascot ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-042",
    usage: "Carnival events, youth awards, festivals",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Kinderprinz mascot ribbon medal combines football net detail, character artwork, green and yellow enamel and a matching ribbon for carnival events, youth awards, festivals and commemorative programs."
  },
  "weiss-blau-prinzenpaar-ribbon-medal": {
    title: "Weiss-Blau Prinzenpaar Ribbon Medal",
    image: "assets/images/type-medals-weiss-blau-prinzenpaar-ribbon.png",
    alt: "Weiss-Blau Prinzenpaar ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-041",
    usage: "Carnival clubs, anniversaries, awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Weiss-Blau Prinzenpaar ribbon medal features two-sided presentation, mascot relief, blue enamel and striped ribbons for carnival clubs, anniversaries, society events and award ceremonies."
  },
  "grielacher-ellene-anniversary-medal": {
    title: "Grielacher Ellene Anniversary Medal",
    image: "assets/images/type-medals-grielacher-ellene-anniversary.png",
    alt: "Grielacher Ellene anniversary medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-040",
    usage: "Club anniversaries, carnival events, commemorations",
    categories: "Medals, Custom Shape Medals",
    quoteProduct: "Medals",
    lead: "This Grielacher Ellene anniversary medal uses openwork lettering, character figures, blue-white enamel and custom ribbon attachment for club anniversaries, carnival events and commemorative celebrations."
  },
  "aachener-stadtkadettchen-carnival-medal": {
    title: "Aachener Stadtkadettchen Carnival Medal",
    image: "assets/images/type-medals-aachener-stadtkadettchen-carnival.png",
    alt: "Aachener Stadtkadettchen carnival medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-039",
    usage: "Carnival corps, city festivals, awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Aachener Stadtkadettchen carnival medal combines skyline relief, ribbon banners, red-blue enamel and a red neck ribbon for carnival corps, city festivals, local events and commemorative awards."
  },
  "oecher-jonge-cathedral-ribbon-medal": {
    title: "Oecher Jonge Cathedral Ribbon Medal",
    image: "assets/images/type-medals-oecher-jonge-cathedral-ribbon.png",
    alt: "Oecher Jonge cathedral ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-038",
    usage: "Carnival societies, city events, commemorative awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Oecher Jonge cathedral ribbon medal uses gold architectural relief, black-green enamel and custom text for carnival societies, city events, anniversaries and commemorative award programs."
  },
  "run-for-a-cause-rectangle-medal": {
    title: "Run for a Cause Rectangle Medal",
    image: "assets/images/type-medals-run-for-a-cause-rectangle.png",
    alt: "Run for a Cause rectangle medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-037",
    usage: "Charity runs, university events, fundraisers",
    categories: "Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This Run for a Cause rectangle medal features antique plating, turquoise enamel, double-sided artwork and a printed ribbon for charity runs, university events, fundraising programs and finisher awards."
  },
  "br-fernsehsitzung-carnival-ribbon-medal": {
    title: "BR Fernsehsitzung Carnival Ribbon Medal",
    image: "assets/images/type-medals-br-fernsehsitzung-carnival-ribbon.jpg",
    alt: "BR Fernsehsitzung carnival ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-036",
    usage: "Carnival clubs, festivals, commemorative events",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This BR Fernsehsitzung carnival ribbon medal uses layered city artwork, blue enamel banners and rhinestone details for carnival clubs, festival sessions, commemorative events and presentation awards."
  },
  "king-william-fair-ribbon-medal": {
    title: "King William Fair Ribbon Medal",
    image: "assets/images/type-medals-king-william-fair-ribbon.jpg",
    alt: "King William Fair ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-035",
    usage: "Fairs, parades, festivals, community events",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This King William Fair ribbon medal combines colorful house artwork, floral details and hanging ribbon streamers for fairs, parades, festivals, community events and commemorative programs."
  },
  "bergroup-beach-cup-ribbon-medal": {
    title: "Bergroup Beach Cup Ribbon Medal",
    image: "assets/images/type-medals-bergroup-beach-cup-ribbon.jpg",
    alt: "Bergroup Beach Cup ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and plating",
    sku: "UP-MEDAL-034",
    usage: "Beach volleyball, sports tournaments, team awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Bergroup Beach Cup ribbon medal features a gold openwork volleyball scene, blue ribbon and custom event lettering for beach sports, volleyball tournaments, team events and award ceremonies."
  },
  "four-winds-kungfu-tournament-medal": {
    title: "Four Winds Kungfu Tournament Medal",
    image: "assets/images/type-medals-four-winds-kungfu-tournament.jpg",
    alt: "Four Winds Kungfu Tournament medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and plating",
    sku: "UP-MEDAL-033",
    usage: "Martial arts tournaments, schools, competitions",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Four Winds Kungfu Tournament medal uses raised martial arts relief, polished gold plating and a red ribbon for kungfu tournaments, martial arts schools, competitions and champion awards."
  },
  "basketball-rope-design-ribbon-medal": {
    title: "Basketball Rope Design Ribbon Medal",
    image: "assets/images/type-medals-basketball-rope-design-ribbon.jpg",
    alt: "Basketball rope design ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-032",
    usage: "Basketball games, school sports, tournaments",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This basketball ribbon medal uses a rope-style open frame, player silhouette and warm enamel accents for basketball games, school sports, club tournaments and athletic awards."
  },
  "dreigestirn-carnival-ribbon-medal": {
    title: "Dreigestirn Carnival Ribbon Medal",
    image: "assets/images/type-medals-dreigestirn-carnival-ribbon.jpg",
    alt: "Dreigestirn carnival ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-031",
    usage: "Carnival clubs, seasonal events, awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Dreigestirn carnival ribbon medal combines blue-white banners, crown artwork and custom names for carnival clubs, seasonal celebrations, commemorative awards and parade events."
  },
  "sea-doo-summer-series-medal-set": {
    title: "Sea-Doo Summer Series Medal Set",
    image: "assets/images/type-medals-sea-doo-summer-series-set.jpg",
    alt: "Sea-Doo Summer Series medal set",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-030",
    usage: "Summer series, water sports, event awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Sea-Doo Summer Series medal set includes colorful fan-shaped medals with marine animal artwork for summer series, water sports events, race awards and themed activity programs."
  },
  "new-zealand-open-jiu-jitsu-medal": {
    title: "New Zealand Open Jiu Jitsu Medal",
    image: "assets/images/type-medals-new-zealand-open-jiu-jitsu.png",
    alt: "New Zealand Open Jiu Jitsu medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-029",
    usage: "Jiu jitsu events, martial arts, tournaments",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This New Zealand Open Jiu Jitsu medal uses a bold shield shape, two-sided presentation and custom ribbon for jiu jitsu tournaments, martial arts events, championship awards and sports clubs."
  },
  "winter-bear-snow-sports-ribbon-medal": {
    title: "Winter Bear Snow Sports Ribbon Medal",
    image: "assets/images/type-medals-winter-bear-snow-sports.png",
    alt: "Winter bear snow sports ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-028",
    usage: "Winter sports, snow events, club awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This winter bear snow sports ribbon medal features mascot artwork, ski goggle detail and a black ribbon for winter sports events, snow clubs, seasonal races and custom award programs."
  },
  "hollywood-carnival-ribbon-medal": {
    title: "Hollywood Carnival Ribbon Medal",
    image: "assets/images/type-medals-hollywood-carnival-ribbon.png",
    alt: "Hollywood carnival ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-027",
    usage: "Carnival clubs, film themes, festivals",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Hollywood carnival ribbon medal combines film reel artwork, marquee styling, purple ribbon and gold plating for carnival clubs, themed festivals, entertainment events and souvenir awards."
  },
  "butterfly-cocoon-ribbon-medal": {
    title: "Butterfly Cocoon Ribbon Medal",
    image: "assets/images/type-medals-butterfly-cocoon-ribbon.png",
    alt: "Butterfly Cocoon ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-026",
    usage: "Community events, charity runs, themed awards",
    categories: "Medals, Custom Shape Medals",
    quoteProduct: "Medals",
    lead: "This Butterfly Cocoon ribbon medal uses a custom butterfly outline, vivid orange enamel and a printed ribbon for charity runs, community activities, themed awards and commemorative events."
  },
  "city-finisher-52195-ribbon-medal": {
    title: "City Finisher 52.195 KM Ribbon Medal",
    image: "assets/images/type-medals-city-finisher-52195-ribbon.jpg",
    alt: "City Finisher 52.195 KM ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and plating",
    sku: "UP-MEDAL-025",
    usage: "Marathons, city races, finisher awards",
    categories: "Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This City Finisher 52.195 KM ribbon medal uses a gold city skyline frame, raised landmark detail and a colorful event ribbon for marathon finishers, city races, running clubs and commemorative awards."
  },
  "dongfeng-trucks-cup-marathon-medal": {
    title: "Dongfeng Trucks Cup Marathon Medal",
    image: "assets/images/type-medals-dongfeng-trucks-cup-marathon.jpg",
    alt: "Dongfeng Trucks Cup marathon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-024",
    usage: "Marathons, truck events, race awards",
    categories: "Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This Dongfeng Trucks Cup marathon medal combines a flowing custom outline, tire center detail and blue ribbon for sponsored races, marathon events, automotive promotions and finisher recognition."
  },
  "medal-depot-carnival-run-ribbon-medal": {
    title: "Medal Depot Carnival Run Ribbon Medal",
    image: "assets/images/type-medals-medal-depot-carnival-run.jpg",
    alt: "Medal Depot Carnival Run ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-023",
    usage: "Carnival runs, festivals, fun races",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Medal Depot Carnival Run ribbon medal pairs a ferris wheel topper with colorful character artwork for carnival runs, festival activities, family fun races and event award programs."
  },
  "halloween-bicycle-race-ribbon-medal": {
    title: "Halloween Bicycle Race Ribbon Medal",
    image: "assets/images/type-medals-halloween-bicycle-race-ribbon.jpg",
    alt: "Halloween bicycle race ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-022",
    usage: "Halloween rides, bicycle races, themed events",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Halloween bicycle race ribbon medal features a skeleton rider, bat wings, orange enamel and a themed ribbon for Halloween rides, cycling events, online races and finisher awards."
  },
  "halloween-finisher-ribbon-medal": {
    title: "Halloween Finisher Ribbon Medal",
    image: "assets/images/type-medals-halloween-finisher-ribbon.jpg",
    alt: "Halloween finisher ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-021",
    usage: "Halloween runs, themed races, finisher medals",
    categories: "Medals, Custom Shape Medals",
    quoteProduct: "Medals",
    lead: "This Halloween finisher ribbon medal uses a bold pumpkin silhouette, bat artwork and black-orange enamel for Halloween runs, themed races, seasonal events and custom finisher medals."
  },
  "swim-ribbon-medal-set": {
    title: "Swim Ribbon Medal Set",
    image: "assets/images/type-medals-swim-ribbon-medal-set.jpg",
    alt: "Swim ribbon medal set",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and printed insert",
    sku: "UP-MEDAL-020",
    usage: "Swim meets, school races, sports awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This swim ribbon medal set includes gold and silver finishes with swimming artwork and blue ribbons for swim meets, school competitions, sports clubs and aquatic event awards."
  },
  "hofgrafen-kalscheuren-carnival-medal": {
    title: "Hofgrafen Kalscheuren Carnival Medal",
    image: "assets/images/type-medals-hofgrafen-kalscheuren-carnival.jpg",
    alt: "Hofgrafen Kalscheuren carnival medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-018",
    usage: "Carnival clubs, festivals, commemorative awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Hofgrafen Kalscheuren carnival medal combines shield artwork, raised banners, enamel color and a red-white ribbon for carnival clubs, festival programs, commemorative awards and local celebrations."
  },
  "world-run-triathlon-medal-set": {
    title: "World Run Triathlon Medal Set",
    image: "assets/images/type-medals-world-run-triathlon-set.jpg",
    alt: "World Run Triathlon medal set",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-017",
    usage: "Triathlon events, charity runs, sports awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This World Run Triathlon medal set combines antique relief, cutout detail and ribbon attachments for triathlon events, charity runs, sports awards and commemorative race programs."
  },
  "ski-federation-ribbon-medal": {
    title: "Ski Federation Ribbon Medal",
    image: "assets/images/type-medals-ski-federation-ribbon.jpg",
    alt: "Ski Federation ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-016",
    usage: "Ski races, winter sports, awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Ski Federation ribbon medal uses a custom cutout ski design, blue enamel detail and a printed ribbon for winter races, ski clubs, regional competitions and award ceremonies."
  },
  "kolding-light-run-ribbon-medal": {
    title: "Kolding Light Run Ribbon Medal",
    image: "assets/images/type-medals-kolding-light-run-ribbon.jpg",
    alt: "Kolding Light Run ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-015",
    usage: "Running events, night races, awards",
    categories: "Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This Kolding Light Run ribbon medal features runner silhouettes, luminous-style enamel and a dark ribbon for night races, fun runs, sports events and finisher awards."
  },
  "bali-hogz-ribbon-medal": {
    title: "Bali Hogz Ribbon Medal",
    image: "assets/images/type-medals-bali-hogz-ribbon.jpg",
    alt: "Bali Hogz ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-014",
    usage: "Team events, sports leagues, awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Bali Hogz ribbon medal combines a bold team mascot, open ring shape and color enamel for sports leagues, community events, team awards and custom tournament prizes."
  },
  "half-marathon-ribbon-medal-set": {
    title: "Half Marathon Ribbon Medal Set",
    image: "assets/images/type-medals-half-marathon-ribbon-set.jpg",
    alt: "Half marathon ribbon medal set",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-013",
    usage: "Half marathons, 5K races, 10K events",
    categories: "Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This half marathon ribbon medal set includes detailed race scenery, bright enamel colors and ribbon attachments for half marathons, 5K and 10K events, running clubs and finisher awards."
  },
  "triko-gas-mask-ribbon-medal": {
    title: "Triko Gas Mask Ribbon Medal",
    image: "assets/images/type-medals-triko-gas-mask-ribbon.jpg",
    alt: "Triko gas mask ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-012",
    usage: "Obstacle races, themed events, awards",
    categories: "Medals, Custom Shape Medals",
    quoteProduct: "Medals",
    lead: "This Triko gas mask ribbon medal uses an angular custom shape, black and red enamel and a printed ribbon for obstacle races, themed events, team challenges and custom awards."
  },
  "hanover-falcons-ribbon-medal": {
    title: "Hanover Falcons Ribbon Medal",
    image: "assets/images/type-medals-hanover-falcons-ribbon.jpg",
    alt: "Hanover Falcons ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MEDAL-011",
    usage: "School sports, team awards, tournaments",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Hanover Falcons ribbon medal features raised mascot artwork, antique plating and a green ribbon for school sports, team tournaments, club awards and athletic recognition."
  },
  "altenhofen-summer-ribbon-medal": {
    title: "Altenhofen Summer Ribbon Medal",
    image: "assets/images/type-medals-altenhofen-summer-ribbon.jpg",
    alt: "Altenhofen summer ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-010",
    usage: "Summer festivals, carnival events, awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Altenhofen summer ribbon medal uses layered scenic artwork, bright enamel and a hanging cord for summer festivals, carnival events, community awards and seasonal celebrations."
  },
  "wimbledon-common-half-marathon-medal": {
    title: "Wimbledon Common Half Marathon Medal",
    image: "assets/images/type-medals-wimbledon-common-half-marathon.jpg",
    alt: "Wimbledon Common half marathon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-009",
    usage: "Half marathons, running clubs, race awards",
    categories: "Medals, Running Medals",
    quoteProduct: "Medals",
    lead: "This Wimbledon Common half marathon medal combines detailed landmark artwork, gold plating and ribbon presentation for running clubs, half marathons, charity races and race awards."
  },
  "carnival-family-ribbon-medal": {
    title: "Carnival Family Ribbon Medal",
    image: "assets/images/type-medals-carnival-family-ribbon.jpg",
    alt: "Carnival family ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-008",
    usage: "Carnival events, festivals, awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Carnival Family ribbon medal features colorful character artwork, bright enamel detail and a striped ribbon for carnival events, festival awards, school activities and commemorative programs."
  },
  "ocher-bojjerwenn-anniversary-ribbon-medal": {
    title: "Ocher Bojjerwenn Anniversary Ribbon Medal",
    image: "assets/images/type-medals-ocher-bojjerwenn-anniversary.png",
    alt: "Ocher Bojjerwenn anniversary ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-007",
    usage: "Anniversaries, festivals, commemorative awards",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This Ocher Bojjerwenn anniversary ribbon medal uses openwork floral detail, enamel color and custom ribbon printing for anniversary celebrations, festival awards and commemorative gift programs."
  },
  "wish-cup-hockey-ribbon-medal": {
    title: "Wish Cup Hockey Ribbon Medal",
    image: "assets/images/type-medals-wish-cup-hockey.png",
    alt: "Wish Cup hockey ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-MEDAL-006",
    usage: "Hockey tournaments, sports awards, events",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This Wish Cup hockey ribbon medal combines a custom sport shape, blue enamel, hockey artwork and printed ribbon for tournaments, school events, sports awards and team recognition."
  },
  "silver-basketball-sports-medal-with-ribbon": {
    title: "Silver Basketball Sports Medal with Ribbon",
    image: "assets/images/type-medals-sports.png",
    alt: "Silver basketball sports medal with ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MEDAL-001",
    usage: "Sports events, tournaments, awards",
    categories: "Medals, Sports Medals",
    quoteProduct: "Medals",
    lead: "This silver basketball medal includes raised sports detail and a presentation ribbon. It is designed for school tournaments, team awards, sports days and community competitions."
  },
  "3d-shield-logo-award-medal": {
    title: "3D Shield Logo Award Medal",
    image: "assets/images/type-medals-3d.png",
    alt: "3D shield logo award medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MEDAL-002",
    usage: "Award programs, races, ceremonies",
    categories: "Medals, 3D Medals",
    quoteProduct: "Medals",
    lead: "This shield-shaped medal uses a 3D raised logo area for a strong award presentation. It is a good fit for races, corporate awards, school ceremonies and recognition events."
  },
  "silver-race-award-medal-with-ribbon": {
    title: "Silver Race Award Medal with Ribbon",
    image: "assets/images/type-medals-award.png",
    alt: "Silver race award medal with ribbon",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MEDAL-003",
    usage: "Race events, awards, competitions",
    categories: "Medals, Award Medals",
    quoteProduct: "Medals",
    lead: "This silver race medal presents event artwork with clean relief and a ribbon attachment. It is suitable for marathon events, competitions, school meets and participant awards."
  },
  "blue-marathon-ribbon-medal": {
    title: "Blue Marathon Ribbon Medal",
    image: "assets/images/type-medals-ribbon.png",
    alt: "Blue marathon ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MEDAL-004",
    usage: "Marathons, running clubs, events",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This marathon medal pairs detailed metal casting with a blue event ribbon. It works well for running events, charity races, sports clubs and finisher recognition."
  },
  "gold-scn-ribbon-medal": {
    title: "Gold SCN Ribbon Medal",
    image: "assets/images/latest-gold-scn-ribbon-medal.webp",
    alt: "Gold SCN ribbon medal",
    categoryLabel: "Medals",
    categoryHref: "/products/custom-medals",
    material: "Zinc alloy",
    process: "Die casting and plating",
    sku: "UP-MEDAL-005",
    usage: "Sports events, awards, finisher medals",
    categories: "Medals, Ribbon Medals",
    quoteProduct: "Medals",
    lead: "This gold SCN ribbon medal combines polished gold plating, black enamel details and a red, white and blue ribbon for race events, sports awards and branded finisher programs."
  },
  "custom-pvc-gingerbread-man-christmas-keychain": {
    title: "Custom PVC Gingerbread Man Christmas Keychain",
    image: "assets/images/custom-pvc-gingerbread-man-christmas-keychain.webp",
    alt: "Custom PVC gingerbread man Christmas keychain with candy cane",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Soft PVC and metal key ring",
    process: "PVC molding, color filling and key ring assembly",
    sku: "UP-KEY-041",
    usage: "Christmas gifts, holiday events, seasonal retail and promotional merchandise",
    categories: "Keychains, PVC Keychains, Christmas Gifts",
    quoteProduct: "Keychains",
    lead: "This custom PVC gingerbread man Christmas keychain features a Santa hat, candy cane and holiday colors for seasonal gifts, festive events and retail merchandise."
  },
  "custom-reindeer-snowflake-metal-keychain": {
    title: "Custom Reindeer Snowflake Metal Keychain",
    image: "assets/images/custom-reindeer-snowflake-metal-keychain.webp",
    alt: "Custom reindeer snowflake metal keychain with gold key ring",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and key ring assembly",
    sku: "UP-KEY-042",
    usage: "Christmas gifts, holiday events, seasonal retail and promotional merchandise",
    categories: "Keychains, Metal Keychains, Christmas Gifts",
    quoteProduct: "Keychains",
    lead: "This custom reindeer snowflake metal keychain combines seasonal foliage, snowflakes and a gold key ring for holiday gifts, winter events and branded merchandise."
  },
  "custom-gingerbread-man-christmas-metal-keychain": {
    title: "Custom Gingerbread Man Christmas Metal Keychain",
    image: "assets/images/custom-gingerbread-man-christmas-metal-keychain.webp",
    alt: "Custom gingerbread man Christmas metal keychain with candy cane",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and key ring assembly",
    sku: "UP-KEY-040",
    usage: "Christmas gifts, holiday events, seasonal retail and promotional merchandise",
    categories: "Keychains, Metal Keychains, Christmas Gifts",
    quoteProduct: "Keychains",
    lead: "This custom gingerbread man Christmas metal keychain features a candy cane, snowflake and gold key ring for festive gift programs, seasonal retail and holiday promotions."
  },
  "oval-office-leather-emblem-keychain": {
    title: "Oval Office Leather Emblem Keychain",
    image: "assets/images/type-keychains-oval-office-leather-emblem.jpg",
    alt: "Oval office leather emblem keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal emblem assembly",
    sku: "UP-KEY-038",
    usage: "Government gifts, corporate events, promotions",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This oval office leather emblem keychain combines a stitched leather holder, metal emblem and swivel clasp hardware for government gifts, corporate events, commemorative programs and promotional accessories."
  },
  "bradley-leather-emblem-keychain": {
    title: "Bradley Leather Emblem Keychain",
    image: "assets/images/type-keychains-bradley-leather-emblem.jpg",
    alt: "Bradley leather emblem keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal emblem assembly",
    sku: "UP-KEY-037",
    usage: "School gifts, alumni events, retail",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This Bradley leather emblem keychain uses a brown stitched leather body, round metal emblem and split ring hardware for school gifts, alumni events, retail merchandise and custom promotions."
  },
  "wolf-emblem-leather-keychain": {
    title: "Wolf Emblem Leather Keychain",
    image: "assets/images/type-keychains-wolf-emblem-leather.jpg",
    alt: "Wolf emblem leather keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal emblem assembly",
    sku: "UP-KEY-036",
    usage: "Club gifts, team merchandise, promotions",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This wolf emblem leather keychain pairs a black stitched leather holder with a dimensional metal emblem and split ring hardware for club gifts, team merchandise and promotional programs."
  },
  "shield-emblem-leather-keychain": {
    title: "Shield Emblem Leather Keychain",
    image: "assets/images/type-keychains-shield-emblem-leather.jpg",
    alt: "Shield emblem leather keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal crest assembly",
    sku: "UP-KEY-035",
    usage: "Organization gifts, uniforms, promotions",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This shield emblem leather keychain features a black stitched leather body, raised metal crest and split ring hardware for organization gifts, uniform accessories and custom promotional merchandise."
  },
  "netherlands-map-leather-keychain": {
    title: "Netherlands Map Leather Keychain",
    image: "assets/images/type-keychains-netherlands-map-leather.jpg",
    alt: "Netherlands map leather keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal emblem assembly",
    sku: "UP-KEY-034",
    usage: "Travel gifts, organization events, retail",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This Netherlands map leather keychain combines a round black leather base, custom metal emblem and split ring hardware for travel gifts, organization events, commemorative programs and retail accessories."
  },
  "rainbow-balloon-pvc-keychain-set": {
    title: "Rainbow Balloon PVC Keychain Set",
    image: "assets/images/type-keychains-rainbow-balloon-pvc.jpg",
    alt: "Rainbow balloon PVC keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Soft PVC and metal ring",
    process: "PVC molding and color filling",
    sku: "UP-KEY-033",
    usage: "Tourism gifts, events, retail",
    categories: "Keychains, PVC Keychains",
    quoteProduct: "Keychains",
    lead: "This rainbow balloon PVC keychain set uses colorful soft PVC artwork, raised details and metal key rings for tourism gifts, event merchandise, retail collections and promotional giveaways."
  },
  "monster-round-pvc-keychain-set": {
    title: "Monster Round PVC Keychain Set",
    image: "assets/images/type-keychains-monster-round-pvc.jpg",
    alt: "Monster round PVC keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Soft PVC and metal ring",
    process: "PVC molding and color filling",
    sku: "UP-KEY-032",
    usage: "Movie gifts, fan merchandise, retail",
    categories: "Keychains, PVC Keychains",
    quoteProduct: "Keychains",
    lead: "This monster round PVC keychain set features bold red and black soft PVC artwork, raised character detail and metal key rings for fan merchandise, event gifts, retail programs and custom promotions."
  },
  "spooky-pumpkin-pvc-keychain": {
    title: "Spooky Pumpkin PVC Keychain",
    image: "assets/images/type-keychains-spooky-pumpkin-pvc.jpg",
    alt: "Spooky pumpkin PVC keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Soft PVC and metal ring",
    process: "PVC molding and color filling",
    sku: "UP-KEY-031",
    usage: "Halloween events, charity walks, retail",
    categories: "Keychains, PVC Keychains",
    quoteProduct: "Keychains",
    lead: "This spooky pumpkin PVC keychain uses a custom cut soft PVC shape, orange pumpkin artwork and metal ring hardware for Halloween events, charity walks, seasonal retail and promotional gifts."
  },
  "297-society-pvc-keychain": {
    title: "297 Society PVC Keychain",
    image: "assets/images/type-keychains-297-society-pvc.jpg",
    alt: "297 Society PVC keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Soft PVC and metal chain",
    process: "PVC molding and color filling",
    sku: "UP-KEY-030",
    usage: "Club gifts, lifestyle brands, retail",
    categories: "Keychains, PVC Keychains",
    quoteProduct: "Keychains",
    lead: "This 297 Society PVC keychain combines a clean rectangular soft PVC design, black-and-white raised artwork and metal chain hardware for club gifts, lifestyle brands, retail accessories and promotions."
  },
  "yellow-mouse-pvc-keychain": {
    title: "Yellow Mouse PVC Keychain",
    image: "assets/images/type-keychains-yellow-mouse-pvc.jpg",
    alt: "Yellow mouse PVC keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Soft PVC and ball chain",
    process: "PVC molding and color filling",
    sku: "UP-KEY-029",
    usage: "Character gifts, kids events, retail",
    categories: "Keychains, PVC Keychains",
    quoteProduct: "Keychains",
    lead: "This yellow mouse PVC keychain features a playful soft PVC character shape, raised facial details and ball chain hardware for character gifts, kids events, retail collections and promotional programs."
  },
  "never-give-up-woven-label-keychain": {
    title: "Never Give Up Woven Label Keychain",
    image: "assets/images/type-keychains-never-give-up-woven-label.jpg",
    alt: "Never give up woven label keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Polyester woven label and metal ring",
    process: "Woven label, merrowed edge and eyelet assembly",
    sku: "UP-KEY-028",
    usage: "Retail gifts, anime merchandise, promotions",
    categories: "Keychains, Woven Label Keychains",
    quoteProduct: "Keychains",
    lead: "This never give up woven label keychain uses soft woven fabric, stitched edges, metal eyelets and split rings for anime merchandise, retail gifts, event giveaways and custom promotional accessories."
  },
  "anime-eyes-woven-label-keychain-set": {
    title: "Anime Eyes Woven Label Keychain Set",
    image: "assets/images/type-keychains-anime-eyes-woven-label.jpg",
    alt: "Anime eyes woven label keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Polyester woven label and metal ring",
    process: "Woven label, overlocked edge and eyelet assembly",
    sku: "UP-KEY-027",
    usage: "Anime goods, fan events, retail",
    categories: "Keychains, Woven Label Keychains",
    quoteProduct: "Keychains",
    lead: "This anime eyes woven label keychain set features detailed woven artwork, black stitched borders and metal key rings for anime goods, fan events, retail collections and custom merchandise."
  },
  "japan-travel-woven-label-keychain-set": {
    title: "Japan Travel Woven Label Keychain Set",
    image: "assets/images/type-keychains-japan-travel-woven-label.jpg",
    alt: "Japan travel woven label keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Polyester woven label and metal ring",
    process: "Woven label, embroidered detail and eyelet assembly",
    sku: "UP-KEY-026",
    usage: "Travel souvenirs, tourism gifts, retail",
    categories: "Keychains, Woven Label Keychains",
    quoteProduct: "Keychains",
    lead: "This Japan travel woven label keychain set combines embroidered text, woven landscape artwork and durable split rings for tourism souvenirs, travel gifts, retail programs and branded accessories."
  },
  "red-performance-woven-label-keychain-set": {
    title: "Red Performance Woven Label Keychain Set",
    image: "assets/images/type-keychains-red-performance-woven-label.jpg",
    alt: "Red performance woven label keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Polyester woven label and metal ring",
    process: "Woven label, stitched border and eyelet assembly",
    sku: "UP-KEY-025",
    usage: "Motorsport gifts, team merchandise, events",
    categories: "Keychains, Woven Label Keychains",
    quoteProduct: "Keychains",
    lead: "This red performance woven label keychain set uses bold woven lettering, contrast stitched borders and metal key rings for motorsport gifts, team merchandise, event giveaways and brand promotions."
  },
  "powerdays-woven-label-keychain-set": {
    title: "Powerdays Woven Label Keychain Set",
    image: "assets/images/type-keychains-powerdays-woven-label.png",
    alt: "Powerdays woven label keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Polyester woven label and metal ring",
    process: "Woven label, stitched edge and eyelet assembly",
    sku: "UP-KEY-024",
    usage: "Club events, racing gifts, promotions",
    categories: "Keychains, Woven Label Keychains",
    quoteProduct: "Keychains",
    lead: "This Powerdays woven label keychain set features black fabric, bright woven lettering, yellow border stitching and metal rings for club events, racing gifts, promotional programs and retail accessories."
  },
  "black-pet-paw-leather-keychain": {
    title: "Black Pet Paw Leather Keychain",
    image: "assets/images/type-keychains-black-pet-paw-leather.jpg",
    alt: "Black pet paw leather keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal assembly",
    sku: "UP-KEY-023",
    usage: "Pet gifts, memorial keepsakes, retail",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This black pet paw leather keychain combines a stitched paw-shaped leather holder, metal ring and lobster clasp for pet gifts, memorial keepsakes, rescue events and retail accessories."
  },
  "memorial-paw-leather-keychain-set": {
    title: "Memorial Paw Leather Keychain Set",
    image: "assets/images/type-keychains-memorial-paw-leather-set.jpg",
    alt: "Memorial paw leather keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and charm assembly",
    sku: "UP-KEY-022",
    usage: "Pet memorials, gift sets, retail",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This memorial paw leather keychain set features paw-shaped leather holders, metal keepsake charms and split ring hardware for pet memorial gifts, retail sets and custom remembrance merchandise."
  },
  "brown-memorial-paw-leather-keychain": {
    title: "Brown Memorial Paw Leather Keychain",
    image: "assets/images/type-keychains-brown-memorial-paw-leather.jpg",
    alt: "Brown memorial paw leather keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and heat transfer printing",
    sku: "UP-KEY-021",
    usage: "Pet memorial gifts, boutiques, promotions",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This brown memorial paw leather keychain uses a paw-shaped stitched leather design with custom text printing and metal key ring hardware for pet memorial gifts, boutiques and promotional programs."
  },
  "colorful-leather-strap-keychain-set": {
    title: "Colorful Leather Strap Keychain Set",
    image: "assets/images/type-keychains-colorful-leather-strap-set.jpg",
    alt: "Colorful leather strap keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Leather and zinc alloy",
    process: "Leather cutting, stitching and metal assembly",
    sku: "UP-KEY-020",
    usage: "Corporate gifts, retail, brand merchandise",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This colorful leather strap keychain set offers multiple leather colors with dark metal hardware, stitched straps and round clasp rings for corporate gifts, retail programs and brand merchandise."
  },
  "basketball-bottle-opener-keychain": {
    title: "Basketball Bottle Opener Keychain",
    image: "assets/images/type-keychains-basketball-bottle-opener.jpg",
    alt: "Basketball bottle opener keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting, plating and printed insert",
    sku: "UP-KEY-019",
    usage: "Sports gifts, fan merchandise, promotions",
    categories: "Keychains, Bottle Opener Keychains",
    quoteProduct: "Keychains",
    lead: "This basketball bottle opener keychain combines a polished metal opener body, round printed insert and split ring hardware for sports gifts, fan merchandise, team promotions and retail accessories."
  },
  "thin-blue-line-spinner-bottle-opener-keychain": {
    title: "Thin Blue Line Spinner Bottle Opener Keychain",
    image: "assets/images/type-keychains-thin-blue-line-spinner-bottle-opener.jpg",
    alt: "Thin blue line spinner bottle opener keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting, plating and spinner assembly",
    sku: "UP-KEY-018",
    usage: "Police gifts, event merchandise, promotions",
    categories: "Keychains, Bottle Opener Keychains",
    quoteProduct: "Keychains",
    lead: "This thin blue line spinner bottle opener keychain features a rotating center emblem, polished metal opener frame and key ring hardware for police gifts, event merchandise and promotional programs."
  },
  "silver-logo-bottle-opener-keychain": {
    title: "Silver Logo Bottle Opener Keychain",
    image: "assets/images/type-keychains-silver-logo-bottle-opener.jpg",
    alt: "Silver logo bottle opener keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting, plating and printed insert",
    sku: "UP-KEY-017",
    usage: "Team gifts, corporate events, retail",
    categories: "Keychains, Bottle Opener Keychains",
    quoteProduct: "Keychains",
    lead: "This silver logo bottle opener keychain uses a smooth plated opener body, custom round logo insert and durable key ring for team gifts, corporate events, retail merchandise and practical giveaways."
  },
  "yellow-team-bottle-opener-keychain": {
    title: "Yellow Team Bottle Opener Keychain",
    image: "assets/images/type-keychains-yellow-team-bottle-opener.jpg",
    alt: "Yellow team bottle opener keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting, plating and printed insert",
    sku: "UP-KEY-016",
    usage: "Sports teams, school events, promotions",
    categories: "Keychains, Bottle Opener Keychains",
    quoteProduct: "Keychains",
    lead: "This yellow team bottle opener keychain pairs a polished metal opener frame with a custom sports logo insert and split ring hardware for school events, team merchandise and promotional gifts."
  },
  "snowflake-charm-cluster-keychain": {
    title: "Snowflake Charm Cluster Keychain",
    image: "assets/images/type-keychains-snowflake-charm-cluster.jpg",
    alt: "Snowflake charm cluster keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and rhinestone setting",
    sku: "UP-KEY-015",
    usage: "Holiday gifts, winter events, retail",
    categories: "Keychains, Charm Keychains",
    quoteProduct: "Keychains",
    lead: "This snowflake charm cluster keychain combines multiple metal snowflake charms, rhinestone detail and a polished ring for holiday gifts, winter events, seasonal retail and promotional accessories."
  },
  "tire-wheel-rim-keychain": {
    title: "Tire Wheel Rim Keychain",
    image: "assets/images/type-keychains-tire-wheel-rim.jpg",
    alt: "Tire wheel rim keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and assembly",
    sku: "UP-KEY-014",
    usage: "Automotive gifts, clubs, promotions",
    categories: "Keychains, Automotive Keychains",
    quoteProduct: "Keychains",
    lead: "This tire wheel rim keychain uses a dimensional wheel design and metal hardware for automotive gifts, car clubs, dealership promotions and retail accessories."
  },
  "black-braided-leather-loop-keychain": {
    title: "Black Braided Leather Loop Keychain",
    image: "assets/images/type-keychains-black-braided-leather-loop.jpg",
    alt: "Black braided leather loop keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy and leather",
    process: "Metal plating and leather assembly",
    sku: "UP-KEY-013",
    usage: "Corporate gifts, automotive brands, retail",
    categories: "Keychains, Leather Keychains",
    quoteProduct: "Keychains",
    lead: "This black braided leather loop keychain combines woven leather texture, metal end caps and a split ring for corporate gifts, automotive brands, retail accessories and premium giveaways."
  },
  "purple-flower-pot-metal-keychain": {
    title: "Purple Flower Pot Metal Keychain",
    image: "assets/images/type-keychains-purple-flower-pot.jpg",
    alt: "Purple flower pot metal keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-KEY-012",
    usage: "Retail gifts, plant shops, promotions",
    categories: "Keychains, Enamel Keychains",
    quoteProduct: "Keychains",
    lead: "This purple flower pot metal keychain uses gold plating, floral enamel artwork and a lobster clasp for plant shops, retail gifts, boutique merchandise and promotional giveaways."
  },
  "plant-shop-storefront-keychain": {
    title: "Plant Shop Storefront Keychain",
    image: "assets/images/type-keychains-plant-shop-storefront.jpg",
    alt: "Plant shop storefront keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-KEY-011",
    usage: "Boutiques, plant shops, retail souvenirs",
    categories: "Keychains, Enamel Keychains",
    quoteProduct: "Keychains",
    lead: "This plant shop storefront keychain presents a detailed retail facade with pastel enamel and gold metal trim for boutiques, plant shops, souvenir collections and brand merchandise."
  },
  "graduate-school-logo-keychain-set": {
    title: "Graduate School Logo Keychain Set",
    image: "assets/images/type-keychains-graduate-school-logo-set.jpg",
    alt: "Graduate school logo keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-KEY-010",
    usage: "Schools, graduations, alumni gifts",
    categories: "Keychains, School Logo Keychains",
    quoteProduct: "Keychains",
    lead: "This graduate school logo keychain set uses round enamel school emblems, plated metal and chain attachments for graduation gifts, alumni programs, campus events and school merchandise."
  },
  "variegated-leaf-enamel-keychain": {
    title: "Variegated Leaf Enamel Keychain",
    image: "assets/images/type-keychains-variegated-leaf.jpg",
    alt: "Variegated leaf enamel keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-KEY-009",
    usage: "Plant shops, lifestyle brands, retail gifts",
    categories: "Keychains, Enamel Keychains",
    quoteProduct: "Keychains",
    lead: "This variegated leaf enamel keychain features a heart-shaped foliage design with layered green enamel and gold plating for plant shops, lifestyle brands, retail gifts and botanical collections."
  },
  "monstera-leaf-glitter-keychain": {
    title: "Monstera Leaf Glitter Keychain",
    image: "assets/images/type-keychains-monstera-leaf-glitter.jpg",
    alt: "Monstera leaf glitter keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and glitter enamel",
    sku: "UP-KEY-008",
    usage: "Plant shops, gift stores, brand merch",
    categories: "Keychains, Glitter Keychains",
    quoteProduct: "Keychains",
    lead: "This monstera leaf glitter keychain combines cutout leaf detail, green sparkle enamel and gold metal lines for plant shops, gift stores, lifestyle brands and retail merchandise."
  },
  "green-heart-leaf-metal-keychain": {
    title: "Green Heart Leaf Metal Keychain",
    image: "assets/images/type-keychains-green-heart-leaf.jpg",
    alt: "Green heart leaf metal keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-KEY-007",
    usage: "Botanical gifts, plant shops, retail",
    categories: "Keychains, Enamel Keychains",
    quoteProduct: "Keychains",
    lead: "This green heart leaf metal keychain uses a simple botanical outline, smooth enamel color and gold plating for botanical gifts, plant shops, retail collections and promotional accessories."
  },
  "round-christmas-logo-keychain-set": {
    title: "Round Christmas Logo Keychain Set",
    image: "assets/images/type-keychains-round-christmas-logo-set.jpg",
    alt: "Round Christmas logo keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and printed insert",
    sku: "UP-KEY-006",
    usage: "Holiday gifts, brand promotions, events",
    categories: "Keychains, Printed Keychains",
    quoteProduct: "Keychains",
    lead: "This round Christmas logo keychain set uses full-color printed artwork in a metal frame for holiday gifts, seasonal promotions, brand events and custom retail giveaways."
  },
  "san-andres-shark-enamel-keychain": {
    title: "San Andres Shark Enamel Keychain",
    image: "assets/images/type-keychains-san-andres-shark.jpg",
    alt: "San Andres shark enamel keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-KEY-005",
    usage: "Tourism gifts, resorts, retail souvenirs",
    categories: "Keychains, Enamel Keychains",
    quoteProduct: "Keychains",
    lead: "This San Andres shark enamel keychain features a playful mascot, wave banner and colored enamel for tourism gifts, resort shops, travel souvenirs and destination merchandise."
  },
  "colorful-flower-metal-keychains": {
    title: "Colorful Flower Metal Keychain Set",
    image: "assets/images/type-keychains-metal.jpg",
    alt: "Colorful flower metal keychain set",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-KEY-001",
    usage: "Retail gifts, promotions, souvenirs",
    categories: "Keychains, Metal Keychains",
    quoteProduct: "Keychains",
    lead: "These colorful flower keychains use metal outlines and bright enamel fills. They are suitable for souvenir shops, brand giveaways, event merchandise and retail gift programs."
  },
  "palm-island-enamel-keychain": {
    title: "Palm Island Enamel Keychain",
    image: "assets/images/type-keychains-enamel.jpg",
    alt: "Palm island enamel keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-KEY-002",
    usage: "Tourism gifts, resorts, retail",
    categories: "Keychains, Enamel Keychains",
    quoteProduct: "Keychains",
    lead: "This palm island keychain combines destination artwork with enamel color. It is ideal for tourism souvenirs, resort gifts, travel campaigns and destination retail collections."
  },
  "round-school-logo-bottle-opener-keychain": {
    title: "Round School Logo Keychain",
    image: "assets/images/type-keychains-opener.jpg",
    alt: "Round school logo keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-KEY-003",
    usage: "Schools, events, promotional gifts",
    categories: "Keychains, School Logo Keychains",
    quoteProduct: "Keychains",
    lead: "This round school logo keychain presents campus artwork in a compact metal gift format. It is well suited for alumni gifts, event merch, fundraisers and promotional giveaways."
  },
  "travel-charm-spinner-keychain": {
    title: "Travel Charm Spinner Keychain",
    image: "assets/images/type-keychains-spinner.jpg",
    alt: "Travel charm spinner keychain",
    categoryLabel: "Keychains",
    categoryHref: "/products/custom-metal-keychains",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-KEY-004",
    usage: "Tourism, retail gifts, promotions",
    categories: "Keychains, Spinner Keychains",
    quoteProduct: "Keychains",
    lead: "This travel charm spinner keychain presents multiple small icons in one moving accessory. It works for tourism campaigns, souvenir stores, brand gifts and event giveaways."
  },
  "celtic-knot-antique-silver-belt-buckle": {
    title: "Celtic Knot Antique Silver Belt Buckle",
    image: "assets/images/type-buckles-celtic-knot-silver.jpg",
    alt: "Celtic knot antique silver belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-020",
    usage: "Fashion belts, heritage gifts, retail",
    categories: "Belt Buckles, Antique Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This antique silver belt buckle features a raised Celtic knot pattern with polished edges and black recessed enamel. It works for fashion belts, heritage gifts, retail accessories and custom merchandise."
  },
  "united-states-eagle-flag-belt-buckle": {
    title: "United States Eagle Flag Belt Buckle",
    image: "assets/images/type-buckles-usa-eagle-flag.jpg",
    alt: "United States eagle flag belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-019",
    usage: "Patriotic gifts, events, retail",
    categories: "Belt Buckles, Enamel Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This oval belt buckle combines eagle artwork, flag enamel details and antique metal texture. It is suitable for patriotic gifts, event merchandise, western stores and retail belt programs."
  },
  "australia-horse-relief-belt-buckle": {
    title: "Australia Horse Relief Belt Buckle",
    image: "assets/images/type-buckles-australia-horse-relief.jpg",
    alt: "Australia horse relief belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-018",
    usage: "Tourism gifts, western wear, retail",
    categories: "Belt Buckles, Relief Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This rectangular Australia horse belt buckle uses deep relief, antique silver plating and western border details. It fits tourism gifts, equestrian events, western wear and retail accessories."
  },
  "blue-knights-mc-antique-belt-buckle": {
    title: "Blue Knights MC Antique Belt Buckle",
    image: "assets/images/type-buckles-blue-knights-mc.jpg",
    alt: "Blue Knights MC antique belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-016",
    usage: "Motorcycle clubs, member gifts, events",
    categories: "Belt Buckles, Club Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This Blue Knights MC belt buckle combines antique gold plating, raised scroll details and a central enamel shield. It suits motorcycle clubs, member gifts, events and custom uniform accessories."
  },
  "sunflower-horse-western-belt-buckle": {
    title: "Sunflower Horse Western Belt Buckle",
    image: "assets/images/type-buckles-sunflower-horse-western.jpg",
    alt: "Sunflower horse western belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-015",
    usage: "Western wear, equestrian gifts, retail",
    categories: "Belt Buckles, Western Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This western belt buckle presents a horse head with sunflower enamel accents and antique gold texture. It is ideal for equestrian gifts, western wear, retail stores and themed events."
  },
  "california-highway-patrol-western-belt-buckle": {
    title: "California Highway Patrol Western Belt Buckle",
    image: "assets/images/type-buckles-california-highway-patrol.jpg",
    alt: "California Highway Patrol western belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-014",
    usage: "Police gifts, western wear, retail accessories",
    categories: "Belt Buckles, Western Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This California Highway Patrol belt buckle uses antique gold plating, blue enamel lettering and raised badge details. It suits police gifts, western retail, collector merchandise and event accessories."
  },
  "motorcycle-rider-relief-belt-buckle": {
    title: "Motorcycle Rider Relief Belt Buckle",
    image: "assets/images/type-buckles-motorcycle-relief.jpg",
    alt: "Motorcycle rider relief belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-013",
    usage: "Motorcycle clubs, events, retail gifts",
    categories: "Belt Buckles, Relief Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This motorcycle rider buckle presents a bold rider and bike in polished relief. It is suitable for motorcycle clubs, biker events, themed stores and custom accessory programs."
  },
  "arizona-antique-relief-belt-buckle": {
    title: "Arizona Antique Relief Belt Buckle",
    image: "assets/images/type-buckles-arizona-antique-relief.jpg",
    alt: "Arizona antique relief belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-012",
    usage: "Tourism gifts, western wear, retail",
    categories: "Belt Buckles, Antique Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This Arizona belt buckle combines antique metal texture with landmark artwork and large raised lettering. It works for tourism gifts, western wear collections, event merchandise and retail accessories."
  },
  "cowboys-music-festival-belt-buckle": {
    title: "Cowboys Music Festival Belt Buckle",
    image: "assets/images/type-buckles-cowboys-music-festival.jpg",
    alt: "Cowboys music festival belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-011",
    usage: "Festivals, western events, retail gifts",
    categories: "Belt Buckles, Festival Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This rectangular festival belt buckle features raised star artwork, beaded borders and antique finishing. It is ideal for music festivals, western events, brand merchandise and gift shops."
  },
  "wood-badge-staff-belt-buckle": {
    title: "Wood Badge Staff Belt Buckle",
    image: "assets/images/type-buckles-wood-badge-staff.jpg",
    alt: "Wood Badge staff belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-010",
    usage: "Staff gifts, clubs, awards",
    categories: "Belt Buckles, Award Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This Wood Badge staff buckle uses antique texture, raised lettering and detailed emblem artwork. It is a strong choice for staff recognition, club gifts, awards and uniform accessories."
  },
  "elephant-triangle-enamel-belt-buckle": {
    title: "Elephant Triangle Enamel Belt Buckle",
    image: "assets/images/type-buckles-elephant-triangle.jpg",
    alt: "Elephant triangle enamel belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-009",
    usage: "Club gifts, retail accessories, events",
    categories: "Belt Buckles, Enamel Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This oval elephant belt buckle pairs textured antique metal with red enamel accents. It fits club gifts, themed retail collections, events and custom brand accessories."
  },
  "nupe-logo-rectangle-belt-buckle": {
    title: "NUPE Logo Rectangle Belt Buckle",
    image: "assets/images/type-buckles-nupe-logo.jpg",
    alt: "NUPE logo rectangle belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-008",
    usage: "Organization gifts, clubs, retail",
    categories: "Belt Buckles, Logo Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This rectangular NUPE logo buckle uses red enamel, polished metal outlines and a clean silver background. It is suitable for organization gifts, club merchandise, events and retail accessories."
  },
  "purple-horseshoe-oval-belt-buckle": {
    title: "Purple Horseshoe Oval Belt Buckle",
    image: "assets/images/type-buckles-purple-horseshoe.jpg",
    alt: "Purple horseshoe oval belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-007",
    usage: "Western wear, clubs, events",
    categories: "Belt Buckles, Enamel Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This oval belt buckle combines antique gold plating with purple enamel horseshoe artwork and raised accents. It works for western wear, club gifts, events and retail collections."
  },
  "gold-monogram-frame-belt-buckle": {
    title: "Gold Monogram Frame Belt Buckle",
    image: "assets/images/type-buckles-gold-monogram-frame.jpg",
    alt: "Gold monogram frame belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-006",
    usage: "Fashion accessories, brand gifts, retail",
    categories: "Belt Buckles, Fashion Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This gold monogram frame belt buckle uses polished plating and openwork logo details for a fashion accessory look. It suits brand gifts, retail belts, apparel lines and promotional products."
  },
  "gold-anchor-monogram-belt-buckle": {
    title: "Gold Anchor Monogram Belt Buckle",
    image: "assets/images/type-buckles-gold-anchor-monogram.jpg",
    alt: "Gold anchor monogram belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-005",
    usage: "Fashion belts, retail, brand accessories",
    categories: "Belt Buckles, Fashion Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This gold anchor monogram buckle features polished plating, rope detail and a shaped logo layout. It is suitable for fashion belts, retail accessories, branded gifts and custom apparel programs."
  },
  "western-skull-relief-belt-buckle": {
    title: "Western Skull Relief Belt Buckle",
    image: "assets/images/type-buckles-western.jpg",
    alt: "Western skull relief belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-001",
    usage: "Western wear, clubs, retail gifts",
    categories: "Belt Buckles, Relief Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This western belt buckle uses bold skull relief and antique metal styling. It is suitable for western wear brands, clubs, themed events and retail accessories."
  },
  "oval-relief-logo-metal-belt-buckle": {
    title: "Oval Relief Logo Metal Belt Buckle",
    image: "assets/images/type-buckles-logo.jpg",
    alt: "Oval relief logo metal belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-002",
    usage: "Brand accessories, awards, clubs",
    categories: "Belt Buckles, Logo Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This oval logo buckle uses raised relief to highlight brand artwork. It is a strong choice for club identity, company gifts, uniform accessories and award merchandise."
  },
  "antique-silver-rectangle-logo-belt-buckle": {
    title: "Antique Silver Rectangle Logo Belt Buckle",
    image: "assets/images/type-buckles-antique.jpg",
    alt: "Antique silver rectangle logo belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-003",
    usage: "Corporate gifts, clubs, uniforms",
    categories: "Belt Buckles, Antique Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This rectangular antique silver buckle presents logo artwork with a durable metal finish. It fits uniform accessories, clubs, corporate gifts and retail belt programs."
  },
  "oval-club-logo-enamel-belt-buckle": {
    title: "Oval Club Logo Enamel Belt Buckle",
    image: "assets/images/type-buckles-enamel.jpg",
    alt: "Oval club logo enamel belt buckle",
    categoryLabel: "Belt Buckles",
    categoryHref: "/products/custom-belt-buckles",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-BUCKLE-004",
    usage: "Clubs, teams, retail accessories",
    categories: "Belt Buckles, Enamel Buckles",
    quoteProduct: "Belt Buckles",
    lead: "This oval enamel buckle combines club artwork with colored enamel areas. It is suitable for sports teams, member gifts, western stores and promotional accessories."
  },
  "worlds-okayist-golfer-golf-hat-clip": {
    title: "World's Okayist Golfer Golf Hat Clip",
    image: "assets/images/type-golf-okayist-golfer-hat-clip.jpg",
    alt: "World's Okayist Golfer golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-019",
    usage: "Golf gifts, club shops, tournaments",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This round golf hat clip marker uses a humorous quote design with clean black-and-white artwork. It is a practical choice for golf gifts, tournament giveaways, club shops and casual retail sets."
  },
  "just-tap-it-in-golf-hat-clip": {
    title: "Just Tap It In Golf Hat Clip",
    image: "assets/images/type-golf-just-tap-it-in-hat-clip.jpg",
    alt: "Just Tap It In golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-018",
    usage: "Golf outings, retail gifts, events",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This golf hat clip marker features bold typography and a simple ball graphic for easy recognition. It works well for golf outings, sponsor gifts, club merchandise and retail accessories."
  },
  "hole-in-one-club-golf-hat-clip": {
    title: "Hole In One Club Golf Hat Clip",
    image: "assets/images/type-golf-hole-in-one-club-hat-clip.jpg",
    alt: "Hole In One Club golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-017",
    usage: "Golf awards, clubs, retail gifts",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This black and gold hat clip marker highlights a Hole In One Club design with strong contrast. It is suited for golf award programs, club gifts, tournament prizes and premium retail sets."
  },
  "golfing-bad-golf-hat-clip": {
    title: "Golfing Bad Golf Hat Clip",
    image: "assets/images/type-golf-golfing-bad-hat-clip.jpg",
    alt: "Golfing Bad golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-016",
    usage: "Golf gifts, club shops, promotions",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This custom golf hat clip uses a playful wordmark layout on a round marker. It is useful for novelty golf gifts, club shop displays, promotional campaigns and event merchandise."
  },
  "weekend-forecast-golf-hat-clip": {
    title: "Weekend Forecast Golf Hat Clip",
    image: "assets/images/type-golf-weekend-forecast-hat-clip.jpg",
    alt: "Weekend Forecast golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-015",
    usage: "Golf gifts, outings, retail",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This weekend forecast golf marker combines a fun beer and golf message with a round hat clip format. It is a good fit for golf outings, social tournaments, retail gifts and brand promotions."
  },
  "usa-flag-golf-divot-tool": {
    title: "USA Flag Golf Divot Tool",
    image: "assets/images/type-golf-usa-flag-divot-tool.jpg",
    alt: "USA flag golf divot tool with ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-014",
    usage: "Golf clubs, patriotic events, gifts",
    categories: "Golf Accessories, Divot Tools",
    quoteProduct: "Golf Accessories",
    lead: "This silver golf divot tool includes a round USA flag marker for course use. It is suitable for patriotic golf events, club gifts, tournaments and souvenir retail."
  },
  "jk-logo-golf-divot-tool-marker": {
    title: "JK Logo Golf Divot Tool Marker",
    image: "assets/images/type-golf-jk-divot-tool-marker.jpg",
    alt: "JK logo golf divot tool ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-013",
    usage: "Golf clubs, corporate gifts, events",
    categories: "Golf Accessories, Divot Tools",
    quoteProduct: "Golf Accessories",
    lead: "This gold-tone divot tool pairs a textured handle with a removable round logo marker. It supports custom club marks, event branding, corporate gifts and premium golf sets."
  },
  "golf-player-divot-tool-gift-set": {
    title: "Golf Player Divot Tool Gift Set",
    image: "assets/images/type-golf-player-divot-tool-set.jpg",
    alt: "Golf player divot tool gift set with ball markers",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-012",
    usage: "Corporate golf, tournaments, gift boxes",
    categories: "Golf Accessories, Divot Tool Sets",
    quoteProduct: "Golf Accessories",
    lead: "This golf gift set combines a player-shaped divot tool with matching markers and presentation packaging. It is designed for tournament gifts, resort shops, corporate golf days and sponsor promotions."
  },
  "price-is-wrong-golf-hat-clip": {
    title: "Price Is Wrong Golf Hat Clip",
    image: "assets/images/type-golf-price-is-wrong-hat-clip.jpg",
    alt: "Price Is Wrong golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-011",
    usage: "Golf gifts, club shops, events",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This golf hat clip marker uses colorful character artwork and a bold novelty message. It is suitable for golf gift programs, club shops, social events and custom retail merchandise."
  },
  "bogey-king-logo-golf-hat-clip": {
    title: "Bogey King Logo Golf Hat Clip",
    image: "assets/images/type-golf-bogey-king-logo-hat-clip.jpg",
    alt: "Bogey King logo golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-010",
    usage: "Golf shops, tournaments, gifts",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This Bogey King hat clip marker presents a clean logo-style design in red, blue and yellow. It fits golf shop merchandise, tournament giveaways, member gifts and promotional accessories."
  },
  "donut-golf-hat-clip-ball-marker": {
    title: "Donut Golf Hat Clip Ball Marker",
    image: "assets/images/type-golf-donut-hat-clip.jpg",
    alt: "Donut golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-009",
    usage: "Golf gifts, retail, events",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This donut-shaped golf hat clip marker adds playful color to practical course accessories. It is suited for novelty golf gifts, event merchandise, club shops and retail promotions."
  },
  "animal-character-golf-ball-marker-set": {
    title: "Animal Character Golf Ball Marker Set",
    image: "assets/images/type-golf-animal-marker-set.jpg",
    alt: "Animal character golf ball marker set",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-008",
    usage: "Golf gifts, clubs, retail sets",
    categories: "Golf Accessories, Ball Marker Sets",
    quoteProduct: "Golf Accessories",
    lead: "This golf marker set includes multiple animal character designs with bright enamel color. It is useful for club shop assortments, themed gifts, tournament packs and souvenir retail."
  },
  "tap-tap-taparoo-golf-hat-clip": {
    title: "Tap Tap Taparoo Golf Hat Clip",
    image: "assets/images/type-golf-tap-taparoo-hat-clip.jpg",
    alt: "Tap Tap Taparoo golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-007",
    usage: "Golf events, club shops, gifts",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This round golf hat clip marker uses illustrated player artwork and bright enamel fields. It is suited for golf events, club shops, team gifts and casual golf merchandise."
  },
  "bogey-king-golf-hat-clip": {
    title: "Bogey King Golf Hat Clip",
    image: "assets/images/type-golf-bogey-king-hat-clip.jpg",
    alt: "Bogey King golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-006",
    usage: "Golf gifts, tournaments, shops",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This Bogey King golf hat clip features raised enamel logo artwork on a round marker. It is a strong option for golf gifts, tournament merchandise, club shops and promotional campaigns."
  },
  "born-to-golf-ball-marker": {
    title: "Born To Golf Ball Marker",
    image: "assets/images/type-golf-born-to-golf-ball-marker.jpg",
    alt: "Born To Golf ball marker with golf quote",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-005",
    usage: "Golf clubs, events, retail gifts",
    categories: "Golf Accessories, Ball Markers",
    quoteProduct: "Golf Accessories",
    lead: "This round golf ball marker uses a clean white quote design with black artwork. It is suitable for golf clubs, tournament gift bags, resort shops and promotional retail programs."
  },
  "life-is-always-good-golf-ball-marker": {
    title: "Life Is Always Good Golf Ball Marker",
    image: "assets/images/type-golf-life-good-ball-marker.jpg",
    alt: "Life Is Always Good golf ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-004",
    usage: "Golf clubs, resort gifts, tournaments",
    categories: "Golf Accessories, Ball Markers",
    quoteProduct: "Golf Accessories",
    lead: "This black and gold golf ball marker highlights a course-themed message with crisp custom artwork. It is ideal for golf clubs, resort gifts, event giveaways and retail accessory sets."
  },
  "antique-golf-club-divot-tool-ball-marker": {
    title: "Antique Golf Club Divot Tool Ball Marker",
    image: "assets/images/type-golf-ball-marker.jpg",
    alt: "Antique golf club divot tool ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-001",
    usage: "Golf clubs, tournaments, gifts",
    categories: "Golf Accessories, Ball Markers",
    quoteProduct: "Golf Accessories",
    lead: "This antique golf divot tool includes a custom ball marker for practical course use. It is ideal for golf clubs, tournaments, sponsor gifts and premium retail sets."
  },
  "avocado-golf-hat-clip-ball-marker": {
    title: "Avocado Golf Hat Clip Ball Marker",
    image: "assets/images/type-golf-hat-clip.jpg",
    alt: "Avocado golf hat clip ball marker",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-002",
    usage: "Golf events, retail, club gifts",
    categories: "Golf Accessories, Hat Clip Markers",
    quoteProduct: "Golf Accessories",
    lead: "This avocado hat clip marker adds playful artwork to a practical golf accessory. It is suited for golf events, club shops, promotional gifts and branded merchandise."
  },
  "color-logo-golf-divot-tool-set": {
    title: "Color Logo Golf Divot Tool Set",
    image: "assets/images/type-golf-divot-tool.jpg",
    alt: "Color logo golf divot tool set",
    categoryLabel: "Golf Accessories",
    categoryHref: "/products/custom-golf-accessories",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-GOLF-003",
    usage: "Golf tournaments, resorts, gifts",
    categories: "Golf Accessories, Divot Tool Sets",
    quoteProduct: "Golf Accessories",
    lead: "This golf divot tool set features custom logo color inserts and useful accessories. It is a good fit for tournaments, resort shops, membership gifts and sponsor promotions."
  },
  "playing-card-metal-bottle-opener": {
    title: "Playing Card Metal Bottle Opener",
    image: "assets/images/type-openers-coin.jpg",
    alt: "Playing card metal bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-OPEN-001",
    usage: "Bars, events, promotions, retail",
    categories: "Bottle Openers, Metal Openers",
    quoteProduct: "Bottle Openers",
    lead: "This playing card bottle opener combines themed artwork with a functional metal opener. It works for bars, game events, brand promotions and retail gift sets."
  },
  "skull-coin-keychain-bottle-opener": {
    title: "Skull Coin Keychain Bottle Opener",
    image: "assets/images/type-openers-keychain.jpg",
    alt: "Skull coin keychain bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-OPEN-002",
    usage: "Events, retail gifts, promotions",
    categories: "Bottle Openers, Keychain Openers",
    quoteProduct: "Bottle Openers",
    lead: "This skull coin keychain opener adds a bold collectible look to a practical item. It is suited for event merchandise, themed retail gifts, bars and promotional campaigns."
  },
  "round-logo-keychain-bottle-opener": {
    title: "Round Logo Keychain Bottle Opener",
    image: "assets/images/type-openers-round-logo-keychain.jpg",
    alt: "Round logo keychain bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting and plating",
    sku: "UP-OPEN-010",
    usage: "Brand promotions, retail gifts, events",
    categories: "Bottle Openers, Keychain Openers",
    quoteProduct: "Bottle Openers",
    lead: "This round logo keychain bottle opener combines a polished metal frame, logo insert and split ring hardware for brand promotions, event gifts, retail accessories and everyday use."
  },
  "fish-shape-keychain-bottle-opener": {
    title: "Fish Shape Keychain Bottle Opener",
    image: "assets/images/type-openers-fish-keychain.jpg",
    alt: "Fish shape keychain bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting and plating",
    sku: "UP-OPEN-009",
    usage: "Resorts, events, retail gifts",
    categories: "Bottle Openers, Shaped Openers",
    quoteProduct: "Bottle Openers",
    lead: "This fish shape keychain bottle opener uses a smooth plated silhouette with key ring hardware. It is useful for resorts, fishing events, coastal shops, promotional gifts and themed retail programs."
  },
  "guitar-metal-bottle-opener": {
    title: "Guitar Metal Bottle Opener",
    image: "assets/images/type-openers-guitar.jpg",
    alt: "Guitar metal bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting and printing",
    sku: "UP-OPEN-008",
    usage: "Music events, bars, retail gifts",
    categories: "Bottle Openers, Shaped Openers",
    quoteProduct: "Bottle Openers",
    lead: "This guitar bottle opener turns music-themed artwork into a functional metal gift. It is suitable for concerts, bars, festivals, band merchandise and custom retail collections."
  },
  "red-logo-keychain-bottle-opener": {
    title: "Red Logo Keychain Bottle Opener",
    image: "assets/images/type-openers-red-keychain.jpg",
    alt: "Red logo keychain bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting and enamel filling",
    sku: "UP-OPEN-007",
    usage: "Sports gifts, events, promotions",
    categories: "Bottle Openers, Keychain Openers",
    quoteProduct: "Bottle Openers",
    lead: "This red logo keychain bottle opener features a bright enamel body, raised logo detail and practical opener cutout for sports gifts, event merchandise, brand promotions and retail giveaways."
  },
  "cap-lifter-keychain-bottle-opener": {
    title: "Cap Lifter Keychain Bottle Opener",
    image: "assets/images/type-openers-cap-lifter-keychain.jpg",
    alt: "Cap lifter keychain bottle opener",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting and polishing",
    sku: "UP-OPEN-006",
    usage: "Bars, breweries, promotional gifts",
    categories: "Bottle Openers, Keychain Openers",
    quoteProduct: "Bottle Openers",
    lead: "This cap lifter keychain opener has a curved metal lifting edge and compact ring attachment for bars, breweries, outdoor events, promotional programs and practical giveaway sets."
  },
  "ring-bottle-opener": {
    title: "Ring Bottle Opener",
    image: "assets/images/type-openers-ring.jpg",
    alt: "Ring bottle opener set",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Stainless steel or zinc alloy",
    process: "Casting, plating and polishing",
    sku: "UP-OPEN-005",
    usage: "Bars, parties, event gifts",
    categories: "Bottle Openers, Ring Openers",
    quoteProduct: "Bottle Openers",
    lead: "This ring bottle opener is a wearable opener style available in multiple finishes. It works well for bars, parties, brewery merchandise, event gifts and fun promotional programs."
  },
  "colorful-aluminum-keychain-bottle-opener": {
    title: "Colorful Aluminum Keychain Bottle Opener",
    image: "assets/images/type-openers-colorful-aluminum-keychain.jpg",
    alt: "Colorful aluminum keychain bottle opener set",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Aluminum alloy",
    process: "Stamping and anodizing",
    sku: "UP-OPEN-004",
    usage: "Promotions, giveaways, outdoor events",
    categories: "Bottle Openers, Aluminum Openers",
    quoteProduct: "Bottle Openers",
    lead: "This colorful aluminum keychain bottle opener is lightweight, practical and available in multiple anodized colors for promotional giveaways, outdoor events and retail programs."
  },
  "souvenir-shape-bottle-opener": {
    title: "Souvenir Shape Bottle Opener",
    image: "assets/images/type-openers-souvenir-shape.jpg",
    alt: "Souvenir shape bottle opener set",
    categoryLabel: "Bottle Openers",
    categoryHref: "/products/custom-bottle-openers",
    material: "Zinc alloy",
    process: "Die casting, antique plating and enamel filling",
    sku: "UP-OPEN-003",
    usage: "Tourism souvenirs, city gifts, retail",
    categories: "Bottle Openers, Souvenir Openers",
    quoteProduct: "Bottle Openers",
    lead: "This souvenir shape bottle opener uses custom silhouettes, antique finishes and enamel details for tourism souvenirs, city gifts, museum shops, destination merchandise and retail collections."
  },
  "blue-carbon-fiber-metal-cufflinks": {
    title: "Blue Carbon Fiber Metal Cufflinks",
    image: "assets/images/type-cufflinks-metal.jpg",
    alt: "Blue carbon fiber metal cufflinks",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Stainless steel",
    process: "Polishing and inlay",
    sku: "UP-CUFF-001",
    usage: "Corporate gifts, formal wear, retail",
    categories: "Cufflinks, Metal Cufflinks",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These blue carbon fiber cufflinks combine polished metal with a refined inlay surface. They are suitable for corporate gifts, formal collections, executive sets and retail accessories."
  },
  "color-plated-metal-tie-clips": {
    title: "Color Plated Metal Tie Clips",
    image: "assets/images/type-cufflinks-enamel.jpg",
    alt: "Color plated metal tie clips",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Stainless steel",
    process: "Stamping and plating",
    sku: "UP-CUFF-002",
    usage: "Corporate gifts, uniforms, retail",
    categories: "Tie Clips, Color Plated Clips",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These plated metal tie clips use clean shapes and color finishes for a professional accessory. They fit corporate gifts, uniforms, event kits and retail menswear collections."
  },
  "black-skull-logo-cufflinks": {
    title: "Black Skull Logo Cufflinks",
    image: "assets/images/type-tie-clips-logo.jpg",
    alt: "Black skull logo cufflinks",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Stainless steel",
    process: "Polishing and plating",
    sku: "UP-CUFF-003",
    usage: "Formal gifts, themed merch, retail",
    categories: "Cufflinks, Logo Cufflinks",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These black skull logo cufflinks provide a sharp themed accessory with a polished finish. They are useful for formal gifts, club merchandise, themed events and boutique retail."
  },
  "custom-colorful-hot-air-balloon-fridge-magnet": {
    title: "Custom Colorful Hot Air Balloon Fridge Magnet",
    image: "assets/images/custom-colorful-hot-air-balloon-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom colorful hot air balloon soft PVC fridge magnet with front and back views",
    alt: "Colorful checker-pattern hot air balloon fridge magnet shown from the front and back",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC with magnetic backing",
    process: "PVC molding, color filling and magnet assembly",
    sku: "UP-MAG-005",
    usage: "Travel souvenirs, balloon festivals, promotions and retail gifts",
    categories: "Fridge Magnets, Soft PVC Magnets, Travel Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This custom hot air balloon fridge magnet features a bright checker pattern and a smooth black magnetic back. It is a playful choice for balloon festivals, travel souvenirs, promotional gifts and retail collections, with custom colors, artwork, size and packaging available for your project."
  },
  "custom-chevron-hot-air-balloon-fridge-magnet": {
    title: "Custom Chevron Hot Air Balloon Fridge Magnet",
    image: "assets/images/custom-chevron-hot-air-balloon-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom chevron hot air balloon soft PVC fridge magnet with black magnetic back",
    alt: "Blue hot air balloon fridge magnet with colorful chevron panels and back view",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC with magnetic backing",
    process: "PVC molding, color filling and magnet assembly",
    sku: "UP-MAG-006",
    usage: "Festival merchandise, travel gifts, attractions and promotions",
    categories: "Fridge Magnets, Soft PVC Magnets, Festival Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This custom balloon magnet combines deep blue ribs with colorful chevron panels and a clean molded outline. It works well for festivals, attractions, destination shops and branded promotions, and can be customized with your own color palette, artwork, dimensions and backing."
  },
  "custom-pittsburgh-skyline-fridge-magnet": {
    title: "Custom Pittsburgh Skyline Fridge Magnet",
    image: "assets/images/custom-pittsburgh-skyline-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Pittsburgh Pennsylvania skyline souvenir fridge magnet",
    alt: "Pittsburgh Pennsylvania skyline souvenir fridge magnet with bridge, football and riverboat",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC or flexible rubber with magnetic backing",
    process: "Layered molding, color filling and magnet assembly",
    sku: "UP-MAG-007",
    usage: "City tourism, destination shops, sports gifts and souvenir retail",
    categories: "Fridge Magnets, City Magnets, Souvenir Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This Pittsburgh souvenir magnet brings together the city skyline, bridge, fountain, football and riverboat in a colorful layered design. It is suited to visitor centers, museum shops, sports promotions and travel retail, with custom landmarks, lettering, colors and packaging available."
  },
  "custom-hangzhou-west-lake-fridge-magnet": {
    title: "Custom Hangzhou West Lake Fridge Magnet",
    image: "assets/images/custom-hangzhou-west-lake-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Hangzhou West Lake landmark metal fridge magnet",
    alt: "Pastel Hangzhou West Lake souvenir magnet with lotus flowers, boat, pagodas and mountains",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, plating and magnet assembly",
    sku: "UP-MAG-008",
    usage: "Tourism, cultural gifts, museum shops and destination retail",
    categories: "Fridge Magnets, Enamel Magnets, Landmark Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This Hangzhou landmark magnet uses soft pastel enamel to depict West Lake scenery with lotus flowers, a boat, pagodas and layered mountains. It is designed for cultural gifts, destination shops and tourism programs, and can be personalized with local landmarks, text, plating and colors."
  },
  "custom-mini-food-fridge-magnet-set": {
    title: "Custom Mini Food Fridge Magnet Set",
    image: "assets/images/custom-mini-food-fridge-magnet-set.webp?v=20260930",
    imageTitle: "Custom miniature food and drink fridge magnet collection",
    alt: "Mini food fridge magnet set with pizza, egg toast, baguettes, espresso and wine basket",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Resin with magnetic backing",
    process: "Detailed casting, hand coloring and magnet assembly",
    sku: "UP-MAG-009",
    usage: "Kitchen decor, food brands, gifts and novelty retail",
    categories: "Fridge Magnets, Food Magnets, Magnet Sets",
    quoteProduct: "Fridge Magnets",
    lead: "This miniature food magnet collection includes pizza, egg toast, baguettes, espresso and a wine basket with dimensional detail. It is ideal for kitchen decor, food promotions, gift shops and novelty retail, and each piece can be customized in shape, color, theme and set packaging."
  },
  "custom-vacation-drink-fridge-magnet-set": {
    title: "Custom Vacation Drink Fridge Magnet Set",
    image: "assets/images/custom-vacation-drink-fridge-magnet-set.webp?v=20260930",
    imageTitle: "Custom tropical vacation drink fridge magnet set",
    alt: "Tropical vacation drink magnet set with colorful cocktails, beach artwork and Vacay Mode text",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Printed acrylic or flexible PVC with magnetic backing",
    process: "Full-color printing, precision cutting and magnet assembly",
    sku: "UP-MAG-010",
    usage: "Resorts, travel gifts, summer events and beverage promotions",
    categories: "Fridge Magnets, Printed Magnets, Vacation Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This tropical fridge magnet set combines colorful cocktail designs with beach scenery, flowers, palms and bold Vacay Mode lettering. It is a lively option for resorts, summer events, beverage brands and travel shops, with custom drink artwork, text, shapes and retail sets available."
  },
  "custom-san-diego-souvenir-fridge-magnet": {
    title: "Custom San Diego Souvenir Fridge Magnet",
    image: "assets/images/custom-san-diego-souvenir-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom San Diego beach souvenir soft PVC fridge magnet",
    alt: "San Diego souvenir fridge magnet with beach, palms, woody car, surfboard and sailboat",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC with magnetic backing",
    process: "PVC molding, color filling and magnet assembly",
    sku: "UP-MAG-011",
    usage: "Beach destinations, tourism, surf shops and souvenir retail",
    categories: "Fridge Magnets, Soft PVC Magnets, City Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This San Diego souvenir magnet presents a sunny beach scene with palm trees, a woody car, surfboard, sailboat and colorful destination lettering. It is made for visitor centers, beach shops and travel retail, with custom city names, scenery, colors and packaging available."
  },
  "custom-san-antonio-landmark-fridge-magnet": {
    title: "Custom San Antonio Landmark Fridge Magnet",
    image: "assets/images/custom-san-antonio-landmark-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom San Antonio Texas landmark metal fridge magnet",
    alt: "Antique silver San Antonio magnet with Texas flag, landmarks, skyline and dancers",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel accents and magnetic backing",
    process: "3D die casting, antique plating, color filling and magnet assembly",
    sku: "UP-MAG-012",
    usage: "Tourism, city gifts, museum shops and souvenir retail",
    categories: "Fridge Magnets, Metal Magnets, Landmark Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This San Antonio metal magnet pairs an antique silver finish with colorful destination lettering, the Texas flag, local landmarks and cultural figures. It is well suited to tourism programs and gift shops, and can be customized with raised artwork, enamel colors, plating and city-specific details."
  },
  "custom-american-eagle-fridge-magnet": {
    title: "Custom American Eagle Metal Fridge Magnet",
    image: "assets/images/custom-american-eagle-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom American eagle metal fridge magnet with front and back views",
    alt: "American eagle metal fridge magnet with red white and blue wings and dual magnetic back",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, plating and dual-magnet assembly",
    sku: "UP-MAG-013",
    usage: "Patriotic gifts, events, attractions and souvenir retail",
    categories: "Fridge Magnets, Metal Magnets, Patriotic Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This custom eagle magnet features dimensional metal feathers, bold red, white and blue wings and two round magnets on the reverse. It is a strong fit for patriotic events, attractions, club merchandise and souvenir retail, with custom finishes, colors, shapes and backings available."
  },
  "custom-magnetic-picture-frame-set": {
    title: "Custom Magnetic Picture Frame Set",
    image: "assets/images/custom-magnetic-picture-frame-set.webp?v=20260930",
    imageTitle: "Custom 5 by 7 magnetic picture frame set",
    alt: "Stack of black magnetic picture frames displaying a family photo in a 5 by 7 format",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Flexible magnetic sheet with printed cover",
    process: "Full-color printing, lamination, die cutting and magnetic assembly",
    sku: "UP-MAG-014",
    usage: "Family photos, promotions, events and branded giveaways",
    categories: "Fridge Magnets, Magnetic Photo Frames, Promotional Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This magnetic picture frame provides a simple way to display family photos, event pictures or branded inserts on a refrigerator. The frame can be made in custom photo sizes, colors, printed layouts and multipack formats for promotions, gifts, schools and retail programs."
  },
  "custom-hawaii-letter-fridge-magnet": {
    title: "Custom Hawaii Letter Fridge Magnet",
    image: "assets/images/custom-hawaii-letter-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Hawaii letter soft PVC souvenir fridge magnet",
    alt: "Colorful HAWAII letter fridge magnet with hula dancer, marlin, volcano, flowers and cowboy",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC with magnetic backing",
    process: "Layered PVC molding, color filling and magnet assembly",
    sku: "UP-MAG-015",
    usage: "Island tourism, resort shops, destination gifts and souvenir retail",
    categories: "Fridge Magnets, Letter Magnets, Travel Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This Hawaii letter magnet fills bold destination typography with island imagery including a hula dancer, ocean life, volcano, flowers and a cowboy scene. It is ideal for resorts and souvenir shops, with custom names, icons, colors, outlines and packaging available."
  },
  "custom-usa-map-fridge-magnet": {
    title: "Custom USA Map Souvenir Fridge Magnet",
    image: "assets/images/custom-usa-map-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom United States map souvenir fridge magnet",
    alt: "United States map fridge magnet with cities, flag, landmarks and travel illustrations",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC with magnetic backing",
    process: "Layered PVC molding, color filling and magnet assembly",
    sku: "UP-MAG-016",
    usage: "National tourism, travel gifts, education and souvenir retail",
    categories: "Fridge Magnets, Map Magnets, Travel Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This USA map magnet combines major cities, national landmarks, regional icons and the American flag in a detailed travel design. It is suitable for tourism, educational gifts and souvenir retail, and can be adapted to any country, state or route with custom labels and artwork."
  },
  "custom-kitchen-food-fridge-magnet-set": {
    title: "Custom Kitchen Food Fridge Magnet Set",
    image: "assets/images/custom-kitchen-food-fridge-magnet-set.webp?v=20260930",
    imageTitle: "Custom miniature kitchen food and drink fridge magnet set",
    alt: "Mini kitchen magnet set with kettle, toaster, coffee, bread, cake, breakfast pan and tomato bag",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Resin with magnetic backing",
    process: "Detailed casting, hand coloring and magnet assembly",
    sku: "UP-MAG-017",
    usage: "Kitchen decor, food promotions, gifts and novelty retail",
    categories: "Fridge Magnets, Food Magnets, Magnet Sets",
    quoteProduct: "Fridge Magnets",
    lead: "This miniature kitchen magnet set includes a kettle, toaster, coffee service, bread basket, layered cake, breakfast pan and tomato bag. The dimensional pieces are suited to food brands, home gifts and novelty retail, with custom menu themes, colors, assortments and packaging available."
  },
  "custom-germany-map-fridge-magnet": {
    title: "Custom Germany Map Souvenir Fridge Magnet",
    image: "assets/images/custom-germany-map-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Germany map souvenir soft PVC fridge magnet",
    alt: "Germany map fridge magnet with flag, cities, landmarks, beer, dancers and regional icons",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC with magnetic backing",
    process: "Layered PVC molding, color filling and magnet assembly",
    sku: "UP-MAG-018",
    usage: "Country tourism, travel gifts, education and souvenir retail",
    categories: "Fridge Magnets, Map Magnets, Country Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This Germany map magnet features major cities, the national flag, the Brandenburg Gate and regional food, clothing and architecture. It is made for travel shops and cultural gift programs, and can be customized for any destination with selected landmarks, labels, colors and local icons."
  },
  "custom-texas-cowboy-boots-fridge-magnet": {
    title: "Custom Texas Cowboy Boots Fridge Magnet",
    image: "assets/images/custom-texas-cowboy-boots-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Texas cowboy boots engraved wood fridge magnet",
    alt: "Round Texas souvenir fridge magnet with engraved cowboy boots, hats, rope and TEXAS banner",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Wood veneer with magnetic backing",
    process: "Laser engraving, precision cutting, color inlay and magnet assembly",
    sku: "UP-MAG-019",
    usage: "Western gifts, Texas tourism, ranch events and souvenir retail",
    categories: "Fridge Magnets, Wood Magnets, Texas Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This Texas souvenir magnet uses engraved wood tones, cowboy boots, hats and rope details inside a round badge with a TEXAS banner. It fits western gift shops, ranch events and destination retail, with custom wood finishes, regional artwork, text and shapes available."
  },
  "custom-texas-bottle-opener-fridge-magnet": {
    title: "Custom Texas Bottle Opener Fridge Magnet",
    image: "assets/images/custom-texas-bottle-opener-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Texas map metal bottle opener fridge magnet",
    alt: "Texas map bottle opener fridge magnet with state flag colors, city labels, cowboy and TEXAS text",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, plating and opener assembly",
    sku: "UP-MAG-020",
    usage: "Bars, tourism, western gifts and souvenir retail",
    categories: "Fridge Magnets, Bottle Opener Magnets, Texas Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This Texas fridge magnet combines a colorful state map, city labels and a cowboy relief with a functional bottle opener. It is a practical souvenir for bars, events and travel shops, and can be customized with regional maps, logos, enamel colors, plating and opener shapes."
  },
  "custom-new-york-skyline-fridge-magnet": {
    title: "Custom New York Skyline Fridge Magnet",
    image: "assets/images/custom-new-york-skyline-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom New York skyline antique silver fridge magnet",
    alt: "Antique silver New York fridge magnet with skyline, Statue of Liberty, taxi, apple and banner",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel accents and magnetic backing",
    process: "3D die casting, antique plating, color filling and magnet assembly",
    sku: "UP-MAG-021",
    usage: "City tourism, landmark gifts, museum shops and souvenir retail",
    categories: "Fridge Magnets, Metal Magnets, New York Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This New York metal magnet combines an antique silver skyline, Statue of Liberty, taxi and sculpted city details with a bright red apple accent. It is designed for landmark shops and travel retail, with custom city scenes, plating, enamel accents and lettering available."
  },
  "custom-tennessee-landmark-fridge-magnet": {
    title: "Custom Tennessee Landmark Fridge Magnet",
    image: "assets/images/custom-tennessee-landmark-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom Tennessee landmark antique silver fridge magnet",
    alt: "Tennessee metal fridge magnet with American flag, guitar, skyline, cowboy boot and bear",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel accents and magnetic backing",
    process: "3D die casting, antique plating, color filling and magnet assembly",
    sku: "UP-MAG-022",
    usage: "Music tourism, state gifts, attractions and souvenir retail",
    categories: "Fridge Magnets, Metal Magnets, Tennessee Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This Tennessee metal magnet layers a guitar, skyline, cowboy boot, bear and American flag behind bold state lettering. It is a strong souvenir for music destinations, attractions and gift stores, and can be customized with local icons, finishes, colors, text and magnetic backing."
  },
  "custom-antique-axe-bottle-opener-fridge-magnet": {
    title: "Custom Antique Axe Bottle Opener Fridge Magnet",
    image: "assets/images/custom-antique-axe-bottle-opener-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom antique brass axe bottle opener fridge magnet with front and back views",
    alt: "Antique brass axe-shaped bottle opener fridge magnet shown from the front and back",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with antique plating and magnetic backing",
    process: "Die casting, antique finishing, opener forming and magnet assembly",
    sku: "UP-MAG-023",
    usage: "Bars, breweries, outdoor gifts, events and promotional merchandise",
    categories: "Fridge Magnets, Bottle Opener Magnets, Novelty Gifts",
    quoteProduct: "Fridge Magnets",
    lead: "This axe-shaped fridge magnet combines an antique brass finish, sculpted handle detail and a functional bottle opener, with two magnets visible on the reverse. It is suitable for breweries, outdoor brands and novelty gifts, with custom logos, finishes, shapes and packaging available."
  },
  "custom-camera-mardi-gras-fridge-magnet-set": {
    title: "Custom Camera and Mardi Gras Fridge Magnet Set",
    image: "assets/images/custom-camera-mardi-gras-fridge-magnet-set.webp?v=20260930",
    imageTitle: "Custom camera and Mardi Gras round metal fridge magnet set",
    alt: "Two round metal fridge magnets featuring a camera graphic and colorful Mardi Gras artwork",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, plating and magnet assembly",
    sku: "UP-MAG-024",
    usage: "Festivals, photography gifts, events and souvenir retail",
    categories: "Fridge Magnets, Enamel Magnets, Magnet Sets",
    quoteProduct: "Fridge Magnets",
    lead: "This custom round magnet set shows how detailed themes such as camera graphics and colorful Mardi Gras artwork can be produced in metal and enamel. It is ideal for festivals, hobby merchandise and souvenir programs, with custom illustrations, lettering, finishes, sizes and set packaging available."
  },
  "custom-beatles-logo-fridge-magnet-set": {
    title: "Custom Beatles Logo Fridge Magnet Set",
    image: "assets/images/custom-beatles-logo-fridge-magnet-set.webp?v=20260930",
    imageTitle: "Custom Beatles logo metal fridge magnet set in two colorways",
    alt: "Two Beatles logo metal fridge magnets in pale blue and black color variations",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, polished plating and magnet assembly",
    sku: "UP-MAG-025",
    usage: "Licensed merchandise, music events, fan gifts and retail collections",
    categories: "Fridge Magnets, Logo Magnets, Music Merchandise",
    quoteProduct: "Fridge Magnets",
    lead: "This logo magnet set demonstrates crisp raised lettering in two enamel colorways with a polished metal border. It is suitable for authorized music merchandise, fan events and retail collections, and can be customized with your approved logo, brand colors, finish, dimensions and packaging."
  },
  "custom-city-fly-drone-fridge-magnet": {
    title: "Custom City Fly Drone Fridge Magnet",
    image: "assets/images/custom-city-fly-drone-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom City Fly drone and landmark enamel fridge magnet",
    alt: "City Fly metal fridge magnet with drone, skyline, ferris wheel, bridge, clouds and flowers",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, plating and magnet assembly",
    sku: "UP-MAG-026",
    usage: "Technology events, city tourism, aviation gifts and souvenir retail",
    categories: "Fridge Magnets, Enamel Magnets, Technology Souvenirs",
    quoteProduct: "Fridge Magnets",
    lead: "This City Fly magnet blends a drone with a modern skyline, ferris wheel, bridge, clouds and floral details in layered enamel. It is a distinctive choice for technology events and city tourism, with custom landmarks, vehicles, lettering, color palettes and metal finishes available."
  },
  "custom-blue-city-car-fridge-magnet": {
    title: "Custom Blue City Car Fridge Magnet",
    image: "assets/images/custom-blue-city-car-fridge-magnet.webp?v=20260930",
    imageTitle: "Custom blue city car metal fridge magnet with front and back views",
    alt: "Blue enamel city car fridge magnet with landmark architecture and dual magnetic back",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy with enamel color and magnetic backing",
    process: "Die casting, enamel filling, plating and dual-magnet assembly",
    sku: "UP-MAG-027",
    usage: "Automotive promotions, city tourism, dealer gifts and souvenir retail",
    categories: "Fridge Magnets, Metal Magnets, Automotive Gifts",
    quoteProduct: "Fridge Magnets",
    lead: "This custom metal magnet combines a detailed blue car with landmark architecture, a bridge, mountains and decorative foliage, supported by two magnets on the reverse. It is suited to automotive promotions and city souvenirs, with custom vehicles, scenes, colors, finishes and backings available."
  },
  "ornate-building-enamel-fridge-magnet": {
    title: "Ornate Building Enamel Fridge Magnet",
    image: "assets/images/type-magnets-enamel.png",
    alt: "Ornate building enamel fridge magnet",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MAG-001",
    usage: "Tourism, city gifts, retail souvenirs",
    categories: "Fridge Magnets, Enamel Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This ornate building fridge magnet uses enamel color and raised metal detail to show landmark artwork. It is ideal for tourist souvenirs, museum shops, city gifts and retail programs."
  },
  "ferris-wheel-3d-metal-fridge-magnet": {
    title: "Ferris Wheel 3D Metal Fridge Magnet",
    image: "assets/images/type-magnets-3d.png",
    alt: "Ferris wheel 3D metal fridge magnet",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MAG-002",
    usage: "Attractions, events, souvenir retail",
    categories: "Fridge Magnets, 3D Metal Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This 3D ferris wheel magnet highlights attraction artwork with raised metal structure. It fits amusement parks, travel destinations, events and souvenir retail collections."
  },
  "cartoon-character-soft-pvc-fridge-magnet": {
    title: "Cartoon Character Soft Fridge Magnet",
    image: "assets/images/type-magnets-soft-pvc.png",
    alt: "Cartoon character soft fridge magnet",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Soft PVC",
    process: "PVC molding",
    sku: "UP-MAG-003",
    usage: "Kids gifts, retail, promotions",
    categories: "Fridge Magnets, Soft Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This cartoon soft magnet uses flexible material and bright character artwork. It is suitable for children's gifts, promotional campaigns, retail souvenirs and mascot merchandise."
  },
  "city-landmark-souvenir-fridge-magnet": {
    title: "City Landmark Souvenir Fridge Magnet",
    image: "assets/images/type-magnets-souvenir.png",
    alt: "City landmark souvenir fridge magnet",
    categoryLabel: "Fridge Magnets",
    categoryHref: "/products/custom-fridge-magnets",
    material: "Zinc alloy",
    process: "Die casting",
    sku: "UP-MAG-004",
    usage: "City gifts, tourism, retail souvenirs",
    categories: "Fridge Magnets, Souvenir Magnets",
    quoteProduct: "Fridge Magnets",
    lead: "This city landmark magnet presents local architecture and destination details in a compact gift format. It is well suited for tourist shops, city promotions, museums and travel retail."
  },
  "custom-woven-dragon-round-patch": {
    title: "Custom Woven Dragon Round Patch",
    image: "assets/images/custom-woven-dragon-round-patch.webp",
    alt: "Blue and gold custom woven dragon round patch",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Woven artwork with stitched border; embroidery options available by design",
    sku: "UP-PATCH-001",
    usage: "Uniforms, apparel, bags, luggage and event merchandise",
    categories: "Patches, Woven Patches, Apparel Patches",
    quoteProduct: "Patches",
    lead: "This custom woven dragon round patch uses blue and gold woven artwork with a stitched border for uniforms, apparel, bags, luggage, club merchandise and event programs."
  },
  "custom-embroidered-cartoon-character-patch": {
    title: "Custom Embroidered Cartoon Character Patch",
    image: "assets/images/custom-embroidered-cartoon-character-patch.webp",
    alt: "Custom embroidered cartoon character patch",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with textured thread and stitched border",
    sku: "UP-PATCH-002",
    usage: "Apparel, uniforms, bags, toys, pet accessories and events",
    categories: "Patches, Embroidered Patches, Character Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered cartoon character patch uses textured thread, bright color areas and a stitched border for apparel, uniforms, bags, toys, pet accessories and promotional events."
  },
  "custom-embroidered-death-patch": {
    title: "Custom Embroidered Death Patch",
    image: "assets/images/custom-embroidered-death-patch.webp",
    alt: "Custom embroidered death patch with skull and scythe artwork",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with textured thread and stitched border",
    sku: "UP-PATCH-003",
    usage: "Jackets, uniforms, clubs, apparel drops and event merchandise",
    categories: "Patches, Embroidered Patches, Apparel Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered death patch uses bold skull artwork, vivid thread colors and a stitched border for jackets, uniforms, clubs, apparel drops and event merchandise."
  },
  "custom-embroidered-squadron-patch": {
    title: "Custom Embroidered Squadron Patch",
    image: "assets/images/custom-embroidered-squadron-patch.webp",
    alt: "Custom embroidered squadron shield patch",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with textured thread and stitched border",
    sku: "UP-PATCH-004",
    usage: "Military units, teams, uniforms, jackets and commemorative programs",
    categories: "Patches, Embroidered Patches, Squadron Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered squadron patch uses shield artwork, detailed thread areas and a stitched border for military units, teams, uniforms, jackets and commemorative programs."
  },
  "custom-embroidered-taco-logo-patch": {
    title: "Custom Embroidered Taco Logo Patch",
    image: "assets/images/custom-embroidered-taco-logo-patch.webp",
    alt: "Custom embroidered taco logo patch",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with textured thread and stitched border",
    sku: "UP-PATCH-005",
    usage: "Food brands, staff uniforms, apparel, events and promotional merchandise",
    categories: "Patches, Embroidered Patches, Logo Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered taco logo patch uses clean text, bold outline stitching and bright food-themed artwork for uniforms, apparel, events and promotional merchandise."
  },
  "custom-embroidered-army-wing-patch": {
    title: "Custom Embroidered Army Wing Patch",
    image: "assets/images/custom-embroidered-army-wing-patch.webp",
    alt: "Custom embroidered army wing patch with camouflage background",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with metallic thread detail and stitched border",
    sku: "UP-PATCH-006",
    usage: "Uniforms, tactical gear, clubs, teams and recognition programs",
    categories: "Patches, Embroidered Patches, Uniform Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered army wing patch combines camouflage fabric, fine emblem details and metallic thread accents for uniforms, tactical gear, clubs, teams and recognition programs."
  },
  "custom-embroidered-spain-flag-patch": {
    title: "Custom Embroidered Spain Flag Patch",
    image: "assets/images/custom-embroidered-spain-flag-patch.webp",
    alt: "Custom embroidered Spain flag patch",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with flag color blocks and stitched border",
    sku: "UP-PATCH-007",
    usage: "Travel gear, uniforms, sports clubs, events and souvenir merchandise",
    categories: "Patches, Embroidered Patches, Flag Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered Spain flag patch uses bright national colors, detailed crest stitching and a shaped border for travel gear, uniforms, sports clubs, events and souvenir merchandise."
  },
  "custom-embroidered-flag-velcro-patch": {
    title: "Custom Embroidered Flag Velcro Patch",
    image: "assets/images/custom-embroidered-flag-velcro-patch.webp",
    alt: "Custom embroidered flag patch with Velcro backing",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with stitched border and hook-and-loop backing option",
    sku: "UP-PATCH-008",
    usage: "Uniforms, bags, outdoor gear, tactical gear and team apparel",
    categories: "Patches, Embroidered Patches, Velcro Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered flag Velcro patch pairs a bright flag front with hook-and-loop backing for uniforms, bags, outdoor gear, tactical gear and team apparel."
  },
  "custom-embroidered-nabi-letter-patch": {
    title: "Custom Embroidered NABI Letter Patch",
    image: "assets/images/custom-embroidered-nabi-letter-patch.webp",
    alt: "Custom embroidered NABI letter patch",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric options",
    process: "Embroidery with shaped letter artwork and stitched border",
    sku: "UP-PATCH-009",
    usage: "School apparel, teams, jackets, bags and branded merchandise",
    categories: "Patches, Embroidered Patches, Letter Patches",
    quoteProduct: "Patches",
    lead: "This custom embroidered NABI letter patch uses oversized letter artwork, layered color stitching and a shaped border for school apparel, teams, jackets, bags and branded merchandise."
  },
  "custom-raccoon-trash-can-embroidered-patch": {
    title: "Custom Raccoon Trash Can Embroidered Patch",
    image: "assets/images/custom-raccoon-trash-can-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom raccoon trash can embroidered patch with green border",
    alt: "Round embroidered patch showing a seated raccoon with It's Called Trash Can Not Trash Cannot lettering",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on twill fabric with a merrowed edge",
    process: "Detailed embroidery with curved stitched lettering and a round merrowed border",
    sku: "UP-PATCH-010",
    usage: "Outdoor clubs, recycling campaigns, scout groups, apparel, bags and novelty merchandise",
    categories: "Patches, Embroidered Patches, Raccoon Patches, Animal Patches",
    quoteProduct: "Patches",
    lead: "This custom raccoon embroidered patch features a relaxed seated character, playful curved lettering and a green round border on a dark background. Its woodland theme and readable slogan suit outdoor clubs, recycling campaigns, scout groups, jackets, backpacks and humorous retail collections; share your artwork, size, thread colors and preferred backing to develop a similar custom project."
  },
  "custom-raccoon-trash-can-character-patch": {
    title: "Custom Raccoon Trash Can Character Patch",
    image: "assets/images/custom-raccoon-trash-can-character-patch.webp?v=20260930-clean",
    imageTitle: "Custom standing raccoon trash can embroidered patch",
    alt: "Round embroidered patch showing a standing raccoon with raised arms and trash can slogan",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on twill fabric with a merrowed edge",
    process: "Full-color character embroidery with curved text and a round merrowed border",
    sku: "UP-PATCH-011",
    usage: "Environmental groups, outdoor clubs, youth programs, jackets, bags and novelty gifts",
    categories: "Patches, Embroidered Patches, Raccoon Patches, Character Patches",
    quoteProduct: "Patches",
    lead: "This custom raccoon character patch presents a cheerful standing animal with raised arms, a mint-green center and bold white lettering around the black outer ring. The energetic pose works well for environmental groups, outdoor clubs, youth programs, jackets, bags and novelty gifts, while the circular layout can be adapted to your own mascot, message and brand colors."
  },
  "custom-cat-fish-embroidered-patch": {
    title: "Custom Cat and Fish Embroidered Patch",
    image: "assets/images/custom-cat-fish-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom playful cat and fish embroidered patch",
    alt: "Shaped embroidered patch showing a playful gray cat hugging an orange fish",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on twill fabric with a satin-stitched edge",
    process: "Layered character embroidery with shaped satin border and detailed color stitching",
    sku: "UP-PATCH-012",
    usage: "Pet brands, fishing clubs, children's apparel, bags, gift shops and character merchandise",
    categories: "Patches, Embroidered Patches, Cat Patches, Character Patches",
    quoteProduct: "Patches",
    lead: "This custom cat and fish embroidered patch combines a mischievous gray cat with an oversized orange fish in a lively shaped composition. Black outlines, warm scale details and expressive facial stitching make the characters easy to recognize, making the design suitable for pet brands, fishing clubs, children's apparel, bags, gift shops and playful promotional projects."
  },
  "custom-floral-black-cat-embroidered-patch": {
    title: "Custom Floral Black Cat Embroidered Patch",
    image: "assets/images/custom-floral-black-cat-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom black cat and daisy embroidered patch",
    alt: "Shaped black cat embroidered patch decorated with white daisies and green leaves",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a satin-stitched edge",
    process: "Detailed floral embroidery with shaped satin border and layered thread colors",
    sku: "UP-PATCH-013",
    usage: "Pet boutiques, garden clubs, fashion labels, tote bags, jackets and lifestyle merchandise",
    categories: "Patches, Embroidered Patches, Cat Patches, Floral Patches",
    quoteProduct: "Patches",
    lead: "This custom floral black cat patch uses a tall seated silhouette accented by cream outlines, white daisies, yellow flower centers and small green leaves. The soft botanical details contrast with the dark fabric for a distinctive handcrafted look suited to pet boutiques, garden clubs, fashion labels, tote bags, jackets and lifestyle merchandise."
  },
  "custom-with-god-all-things-possible-embroidered-patch": {
    title: "Custom With God All Things Are Possible Patch",
    image: "assets/images/custom-with-god-all-things-possible-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom With God all things are possible embroidered patch",
    alt: "Black embroidered scripture patch with gold pink and turquoise lettering reading With God all things are possible",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a satin-stitched edge",
    process: "Multi-style lettering embroidery with dense fill stitching and a shaped border",
    sku: "UP-PATCH-014",
    usage: "Church groups, faith-based events, retreats, apparel, bags and inspirational gifts",
    categories: "Patches, Embroidered Patches, Scripture Patches, Lettering Patches",
    quoteProduct: "Patches",
    lead: "This custom scripture patch layers gold, pink, turquoise and yellow lettering over a black shaped base to highlight the message “With God all things are possible.” Its mixed type styles and high-contrast colors suit church groups, faith-based events, retreats, jackets, bags and inspirational gift collections, and the wording, palette and outline can be customized for each program."
  },
  "custom-energy-skeleton-embroidered-patch": {
    title: "Custom Energy Skeleton Embroidered Patch",
    image: "assets/images/custom-energy-skeleton-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom energy skeleton embroidered patch with colorful lettering",
    alt: "Round black embroidered patch with gold skeleton and pink Energy lettering",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a merrowed edge",
    process: "Detailed figure and lettering embroidery with a round merrowed border",
    sku: "UP-PATCH-015",
    usage: "Fitness communities, dance teams, music events, streetwear, clubs and promotional apparel",
    categories: "Patches, Embroidered Patches, Skeleton Patches, Lettering Patches",
    quoteProduct: "Patches",
    lead: "This custom energy patch combines a gold skeleton flashing a peace sign with sweeping pink script, turquoise accents and a black circular base. The bold graphic rhythm and motivational message fit fitness communities, dance teams, music events, streetwear drops, clubs and promotional apparel, while the text and color scheme can be reworked around a campaign or team identity."
  },
  "custom-god-is-good-embroidered-patch": {
    title: "Custom God Is Good Embroidered Patch",
    image: "assets/images/custom-god-is-good-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom God Is Good embroidered character patch",
    alt: "Shaped embroidered patch with smiling bearded character sunburst and God Is Good text",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a satin-stitched edge",
    process: "Character and lettering embroidery with layered fill stitches and shaped border",
    sku: "UP-PATCH-016",
    usage: "Church groups, worship events, youth ministries, festivals, apparel and faith merchandise",
    categories: "Patches, Embroidered Patches, Faith Patches, Character Patches",
    quoteProduct: "Patches",
    lead: "This custom God Is Good patch features a smiling bearded character with sunglasses, open hands and a radiating gold sunburst above a bold curved message. The warm gold, burgundy, black and white palette creates a friendly statement piece for church groups, worship events, youth ministries, festivals, jackets and faith-based merchandise."
  },
  "custom-bears-mascot-embroidered-patch": {
    title: "Custom Bears Mascot Embroidered Patch",
    image: "assets/images/custom-bears-mascot-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom roaring bears mascot embroidered patch",
    alt: "Black and orange embroidered patch with roaring bear head and BEARS lettering",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a satin-stitched edge",
    process: "Dense mascot embroidery with dimensional linework, lettering and shaped border",
    sku: "UP-PATCH-017",
    usage: "School teams, football clubs, fan apparel, varsity jackets, uniforms and spirit merchandise",
    categories: "Patches, Embroidered Patches, Mascot Patches, Sports Patches",
    quoteProduct: "Patches",
    lead: "This custom Bears mascot patch pairs a roaring bear head with large orange varsity lettering on a strong black shaped base. Layered orange, white and gray stitches emphasize the fur, open mouth and athletic energy, making it ideal for school teams, football clubs, fan apparel, varsity jackets, uniforms and spirit merchandise."
  },
  "custom-cake-embroidered-patch": {
    title: "Custom Celebration Cake Embroidered Patch",
    image: "assets/images/custom-cake-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom celebration cake embroidered patch",
    alt: "Embroidered patch showing a decorated red black and gold celebration cake",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on twill fabric with a satin-stitched edge",
    process: "Multi-color food illustration embroidery with layered fill and shaped border",
    sku: "UP-PATCH-018",
    usage: "Bakeries, cafes, birthday events, food festivals, staff uniforms and gift merchandise",
    categories: "Patches, Embroidered Patches, Food Patches, Bakery Patches",
    quoteProduct: "Patches",
    lead: "This custom cake embroidered patch shows a richly decorated celebration cake with red fruit, cream details, dark icing and warm gold layers. Its clear food illustration and festive palette are well suited to bakeries, cafes, birthday events, food festivals, staff uniforms, aprons and gift merchandise, with ingredients, colors and branding adaptable to the project."
  },
  "custom-eagles-mascot-embroidered-patch": {
    title: "Custom Eagles Mascot Embroidered Patch",
    image: "assets/images/custom-eagles-mascot-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom blue Eagles mascot embroidered patch",
    alt: "Blue black and white embroidered patch with flying eagle mascot and EAGLES lettering",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a satin-stitched edge",
    process: "Detailed mascot embroidery with layered wing stitching, lettering and shaped border",
    sku: "UP-PATCH-019",
    usage: "School teams, sports clubs, aviation groups, uniforms, varsity jackets and fan merchandise",
    categories: "Patches, Embroidered Patches, Eagle Patches, Sports Patches",
    quoteProduct: "Patches",
    lead: "This custom Eagles mascot patch features a white-headed eagle with wide blue wings, raised talons and oversized white team lettering. Deep navy, bright blue, red and gold thread create a forceful athletic look for school teams, sports clubs, aviation groups, uniforms, varsity jackets and fan merchandise."
  },
  "custom-football-poodle-embroidered-patch": {
    title: "Custom Football Poodle Embroidered Patch",
    image: "assets/images/custom-football-poodle-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom football poodle mascot embroidered patch",
    alt: "Black gray and white embroidered patch showing a poodle mascot wearing a football helmet",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on black twill fabric with a satin-stitched edge",
    process: "Mascot embroidery with helmet details, layered texture and shaped satin border",
    sku: "UP-PATCH-020",
    usage: "Youth football teams, school clubs, cheer groups, uniforms, jackets and mascot merchandise",
    categories: "Patches, Embroidered Patches, Dog Patches, Sports Patches",
    quoteProduct: "Patches",
    lead: "This custom football poodle patch turns a curly-haired dog mascot into a helmeted player using crisp black, gray, white and red stitching. The symmetrical face, helmet stripe and star accents create a memorable team emblem for youth football programs, school clubs, cheer groups, uniforms, jackets and mascot merchandise."
  },
  "custom-the-lovers-cat-embroidered-patch": {
    title: "Custom The Lovers Cat Embroidered Patch",
    image: "assets/images/custom-the-lovers-cat-embroidered-patch.webp?v=20260930-clean",
    imageTitle: "Custom The Lovers black and white cat embroidered patch",
    alt: "Pink rectangular embroidered patch with black and white cats forming a heart beneath The Lovers text",
    categoryLabel: "Patches",
    categoryHref: "/products/custom-patches",
    material: "Polyester thread on pink twill fabric with a satin-stitched edge",
    process: "Full-area illustration embroidery with fine outlines, lettering and rectangular border",
    sku: "UP-PATCH-021",
    usage: "Pet brands, couples' gifts, Valentine's collections, boutiques, bags and lifestyle apparel",
    categories: "Patches, Embroidered Patches, Cat Patches, Love Patches",
    quoteProduct: "Patches",
    lead: "This custom The Lovers cat patch uses a tarot-inspired rectangular layout with black and white cats, intertwined heart-shaped tails, layered hearts and soft garden details. Its pink, gold, mint and monochrome palette makes it a distinctive choice for pet brands, couples' gifts, Valentine's collections, boutiques, bags and lifestyle apparel."
  },
  "custom-metal-dog-tag": {
    title: "Custom Metal Dog Tag",
    image: "assets/images/custom-metal-dog-tag.webp",
    alt: "Custom metal dog tag set with engraved pet names",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Stainless steel, brass, aluminum or zinc alloy",
    process: "Laser engraving, stamping, plating and polishing",
    sku: "UP-OTH-001",
    usage: "Pet accessories, retail gifts, promotional merchandise and personalized tags",
    categories: "Others, Dog Tags, Pet Tags",
    quoteProduct: "Others",
    lead: "This custom metal dog tag can be made in personalized bone, round or special shapes with engraved names, icons and logo artwork for pet accessories, retail gifts, promotional merchandise and custom tag projects."
  },
  "custom-silicone-planet-qr-dog-tag": {
    title: "Custom Silicone Planet QR Dog Tag",
    image: "assets/images/custom-silicone-planet-qr-dog-tag.webp",
    alt: "Custom silicone planet QR dog tag",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Silicone rubber",
    process: "Silicone molding, color filling and QR code printing",
    sku: "UP-OTH-002",
    usage: "Pet ID tags, collars, safety tags, retail gifts and custom pet accessories",
    categories: "Others, Silicone Dog Tags, Pet Tags",
    quoteProduct: "Others",
    lead: "This custom silicone planet QR dog tag uses a soft rubber body, raised planet artwork and QR-code ready back design for pet ID tags, collars, safety tags, retail gifts and custom pet accessories."
  },
  "custom-silicone-bone-qr-dog-tag": {
    title: "Custom Silicone Bone QR Dog Tag",
    image: "assets/images/custom-silicone-bone-qr-dog-tag.webp",
    alt: "Custom silicone bone QR dog tag",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Silicone rubber",
    process: "Silicone molding, color filling and QR code printing",
    sku: "UP-OTH-003",
    usage: "Pet ID tags, collars, rescue tags, retail gifts and brand merchandise",
    categories: "Others, Silicone Dog Tags, Pet Tags",
    quoteProduct: "Others",
    lead: "This custom silicone bone QR dog tag combines a classic bone shape, raised color artwork and QR-code ready surface for pet ID tags, collars, rescue tags, retail gifts and brand merchandise."
  },
  "custom-silicone-rocket-qr-dog-tag": {
    title: "Custom Silicone Rocket QR Dog Tag",
    image: "assets/images/custom-silicone-rocket-qr-dog-tag.webp",
    alt: "Custom silicone rocket QR dog tag",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Silicone rubber",
    process: "Silicone molding, color filling and QR code printing",
    sku: "UP-OTH-004",
    usage: "Pet ID tags, collars, safety tags, retail gifts and novelty pet accessories",
    categories: "Others, Silicone Dog Tags, Pet Tags",
    quoteProduct: "Others",
    lead: "This custom silicone rocket QR dog tag uses a playful rocket shape, soft rubber relief and QR-code ready backing for pet ID tags, collars, safety tags, retail gifts and novelty pet accessories."
  },
  "custom-silicone-sausage-dog-tag": {
    title: "Custom Silicone Sausage Dog Tag",
    image: "assets/images/custom-silicone-sausage-dog-tag.webp",
    alt: "Custom silicone sausage dog tag",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Silicone rubber",
    process: "Silicone molding, color filling and QR code printing",
    sku: "UP-OTH-005",
    usage: "Pet ID tags, collars, breed-themed gifts and custom pet accessories",
    categories: "Others, Silicone Dog Tags, Pet Tags",
    quoteProduct: "Others",
    lead: "This custom silicone sausage dog tag features a soft rubber silhouette, layered color details and QR-code ready backing for pet ID tags, collars, breed-themed gifts and custom pet accessories."
  },
  "custom-silicone-pink-bone-dog-tag": {
    title: "Custom Silicone Pink Bone Dog Tag",
    image: "assets/images/custom-silicone-pink-bone-dog-tag.webp",
    alt: "Custom silicone pink bone dog tag with pet name and phone number",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Silicone rubber",
    process: "Silicone molding, color filling and printed personalization",
    sku: "UP-OTH-006",
    usage: "Pet ID tags, collars, personalized gifts, retail sets and pet accessories",
    categories: "Others, Silicone Dog Tags, Pet Tags",
    quoteProduct: "Others",
    lead: "This custom silicone pink bone dog tag supports personalized names, phone numbers and color options in a soft rubber tag format for pet ID tags, collars, personalized gifts, retail sets and pet accessories."
  },
  "custom-gold-snowflake-metal-ornament": {
    title: "Custom Gold Snowflake Metal Ornament",
    image: "assets/images/custom-gold-snowflake-metal-ornament.webp?v=20260903",
    alt: "Custom gold snowflake metal ornament with hanging cord",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Zinc alloy",
    process: "Die casting, polishing, gold plating and hanging cord assembly",
    sku: "UP-OTH-012",
    usage: "Christmas gifts, seasonal retail programs, holiday events and branded ornaments",
    categories: "Others, Christmas Metal Ornaments, Holiday Gifts",
    quoteProduct: "Others",
    lead: "This custom gold snowflake metal ornament uses an openwork snowflake shape, polished finish and hanging cord for Christmas gifts, seasonal retail programs and holiday events."
  },
  "custom-christmas-tree-metal-ornament": {
    title: "Custom Christmas Tree Metal Ornament",
    image: "assets/images/custom-christmas-tree-metal-ornament.webp?v=20260903",
    alt: "Custom Christmas tree metal ornament with red hanging ribbon",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and hanging ribbon assembly",
    sku: "UP-OTH-011",
    usage: "Christmas gifts, seasonal retail programs, holiday events and branded ornaments",
    categories: "Others, Christmas Metal Ornaments, Holiday Gifts",
    quoteProduct: "Others",
    lead: "This custom Christmas tree metal ornament combines a shaped holiday design, enamel color and a hanging ribbon for seasonal gifts, retail collections and event merchandise."
  },
  "custom-snowman-metal-ornament": {
    title: "Custom Snowman Metal Ornament",
    image: "assets/images/custom-snowman-metal-ornament.webp?v=20260903",
    alt: "Custom snowman metal ornament with green hanging ribbon",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and hanging ribbon assembly",
    sku: "UP-OTH-010",
    usage: "Christmas gifts, holiday events, seasonal retail programs and branded ornaments",
    categories: "Others, Christmas Metal Ornaments, Holiday Gifts",
    quoteProduct: "Others",
    lead: "This custom snowman metal ornament features a festive enamel design and hanging ribbon for Christmas gift programs, retail collections and seasonal event merchandise."
  },
  "custom-candy-cane-metal-ornament": {
    title: "Custom Candy Cane Metal Ornament",
    image: "assets/images/custom-candy-cane-metal-ornament.webp?v=20260903",
    alt: "Custom candy cane metal ornament with blue hanging ribbon",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and hanging ribbon assembly",
    sku: "UP-OTH-009",
    usage: "Christmas gifts, holiday events, seasonal retail programs and branded ornaments",
    categories: "Others, Christmas Metal Ornaments, Holiday Gifts",
    quoteProduct: "Others",
    lead: "This custom candy cane metal ornament pairs a classic holiday shape with colored enamel and a hanging ribbon for retail displays, gifts and Christmas promotions."
  },
  "custom-gingerbread-man-metal-ornament": {
    title: "Custom Gingerbread Man Metal Ornament",
    image: "assets/images/custom-gingerbread-man-metal-ornament.webp?v=20260903",
    alt: "Custom gingerbread man metal ornament with red hanging ribbon",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and hanging ribbon assembly",
    sku: "UP-OTH-008",
    usage: "Christmas gifts, holiday events, seasonal retail programs and branded ornaments",
    categories: "Others, Christmas Metal Ornaments, Holiday Gifts",
    quoteProduct: "Others",
    lead: "This custom gingerbread man metal ornament uses a familiar holiday character, enamel color and a hanging ribbon for Christmas gift sets, events and seasonal retail programs."
  },
  "custom-classic-snowflake-metal-ornament": {
    title: "Custom Classic Snowflake Metal Ornament",
    image: "assets/images/custom-classic-snowflake-metal-ornament.webp?v=20260903",
    alt: "Custom classic snowflake metal ornament with hanging ribbon",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Zinc alloy",
    process: "Die casting, polishing, gold plating and hanging ribbon assembly",
    sku: "UP-OTH-007",
    usage: "Christmas gifts, seasonal retail programs, holiday events and branded ornaments",
    categories: "Others, Christmas Metal Ornaments, Holiday Gifts",
    quoteProduct: "Others",
    lead: "This custom classic snowflake metal ornament uses a detailed openwork pattern, polished finish and hanging ribbon for holiday gifts, retail collections and seasonal promotions."
  },
  "custom-santa-claus-metal-lapel-pin": {
    title: "Custom Santa Claus Metal Lapel Pin",
    image: "assets/images/custom-santa-claus-metal-lapel-pin.webp",
    alt: "Custom Santa Claus metal lapel pin with gold finish",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and pin attachment assembly",
    sku: "UP-PIN-020",
    usage: "Christmas gifts, seasonal retail, holiday events and branded lapel pins",
    categories: "Lapel Pins, Christmas Pins, Holiday Gifts",
    quoteProduct: "Lapel Pins",
    lead: "This custom Santa Claus metal lapel pin features a shaped holiday design, colored details and a gold-tone finish for Christmas gifts, seasonal retail and event merchandise."
  },
  "custom-christmas-bow-metal-lapel-pin": {
    title: "Custom Christmas Bow Metal Lapel Pin",
    image: "assets/images/custom-christmas-bow-metal-lapel-pin.webp",
    alt: "Custom Christmas bow metal lapel pin with candy canes and holly",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "Zinc alloy",
    process: "Die casting, color filling, gold plating and pin attachment assembly",
    sku: "UP-PIN-019",
    usage: "Christmas gifts, seasonal retail, holiday events and branded lapel pins",
    categories: "Lapel Pins, Christmas Pins, Holiday Gifts",
    quoteProduct: "Lapel Pins",
    lead: "This custom Christmas bow metal lapel pin combines candy canes, holly leaves and a red bow in a shaped holiday design for seasonal gifts, retail collections and event merchandise."
  },
  "custom-pvc-snowman-lapel-pin": {
    title: "Custom PVC Snowman Lapel Pin",
    image: "assets/images/custom-pvc-snowman-lapel-pin.webp",
    alt: "Custom PVC snowman lapel pin with red and green scarf",
    categoryLabel: "Lapel Pins",
    categoryHref: "/products/custom-enamel-pins",
    material: "PVC",
    process: "PVC molding, color filling and pin attachment assembly",
    sku: "UP-PIN-018",
    usage: "Christmas gifts, seasonal retail, holiday events and branded lapel pins",
    categories: "Lapel Pins, PVC Pins, Christmas Pins, Holiday Gifts",
    quoteProduct: "Lapel Pins",
    lead: "This custom PVC snowman lapel pin uses a flexible molded PVC format with festive color details for Christmas gifts, seasonal retail and holiday event merchandise."
  },
  "custom-snowman-winter-challenge-coin": {
    title: "Custom Snowman Winter Challenge Coin",
    image: "assets/images/custom-snowman-winter-challenge-coin.webp",
    alt: "Custom snowman winter challenge coin with snowflakes and evergreen trees",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting, color filling, plated finish and edge detailing",
    sku: "UP-COIN-039",
    usage: "Christmas gifts, winter events, seasonal retail and commemorative programs",
    categories: "Challenge Coins, Christmas Coins, Winter Gifts",
    quoteProduct: "Challenge Coins",
    lead: "This custom snowman winter challenge coin combines a snowman, evergreen trees and snowflake details in a full-color seasonal design for holiday gifts, winter events and retail collections."
  },
  "custom-reindeer-christmas-challenge-coin": {
    title: "Custom Reindeer Christmas Challenge Coin",
    image: "assets/images/custom-reindeer-christmas-challenge-coin.webp",
    alt: "Custom reindeer Christmas challenge coin with gold edge detail",
    categoryLabel: "Challenge Coins",
    categoryHref: "/products/custom-challenge-coins",
    material: "Zinc alloy",
    process: "Die casting, color filling, plated finish and edge detailing",
    sku: "UP-COIN-038",
    usage: "Christmas gifts, winter events, seasonal retail and commemorative programs",
    categories: "Challenge Coins, Christmas Coins, Winter Gifts",
    quoteProduct: "Challenge Coins",
    lead: "This custom reindeer Christmas challenge coin features a winter forest scene, colored details and a defined coin edge for holiday gifts, commemorative programs and seasonal retail."
  },
  "custom-silver-filigree-red-cufflinks": {
    title: "Custom Silver Filigree Red Cufflinks",
    image: "assets/images/custom-silver-filigree-red-cufflinks.webp",
    imageTitle: "Custom Silver Filigree Red Cufflinks",
    alt: "Round silver-tone cufflinks with ornate filigree patterns over deep red centers on a white background",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal selected for the approved silver-tone finish and colored center",
    process: "Metal forming, filigree detailing, color application, polishing and cufflink assembly",
    sku: "UP-CUFF-011",
    usage: "Formal accessories, heritage-inspired gifts, wedding parties, corporate presentations and retail collections",
    categories: "Cufflinks, Filigree Cufflinks, Formal Accessories",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These round silver-tone cufflinks combine an ornate filigree face with a deep red center and a textured border. The decorative pattern suits formal accessories, heritage-inspired gifts, wedding parties, corporate presentations and retail collections. Center color, filigree artwork, border detail, finish and packaging can be reviewed for a custom project."
  },
  "custom-purple-iridescent-stripe-cufflinks": {
    title: "Custom Purple and Iridescent Stripe Cufflinks",
    image: "assets/images/custom-purple-iridescent-stripe-cufflinks.webp",
    imageTitle: "Custom Purple and Iridescent Stripe Cufflinks",
    alt: "Square silver-tone cufflinks with diagonal purple and iridescent white stripes on a white background",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal with colored and iridescent inlay selected to match the approved design",
    process: "Metal forming, polishing, precision inlay fitting and cufflink assembly",
    sku: "UP-CUFF-010",
    usage: "Corporate gifts, formal wear, wedding accessories, executive sets and menswear retail",
    categories: "Cufflinks, Inlay Cufflinks, Striped Cufflinks",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These square silver-tone cufflinks feature diagonal purple and iridescent white stripes in a clean geometric layout. They are suitable for corporate gifts, formal wear, wedding accessories, executive sets and menswear retail. Stripe colors, inlay pattern, metal finish, shape and presentation packaging can be customized around the approved artwork."
  },
  "custom-black-sugar-skull-cufflinks": {
    title: "Custom Black Sugar Skull Cufflinks",
    image: "assets/images/custom-black-sugar-skull-cufflinks.webp",
    imageTitle: "Custom Black Sugar Skull Cufflinks",
    alt: "Black skull-shaped cufflinks with silver-tone floral scrollwork and white facial details",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal selected for shaped relief, contrasting color and polished edges",
    process: "Metal forming, relief detailing, black and white color application, polishing and cufflink assembly",
    sku: "UP-CUFF-009",
    usage: "Themed events, fashion accessories, clubs, novelty gifts and boutique retail",
    categories: "Cufflinks, Skull Cufflinks, Themed Accessories",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These black skull-shaped cufflinks use silver-tone floral scrollwork and white facial details to create a bold themed accessory. They work well for themed events, fashion collections, clubs, novelty gifts and boutique retail. Skull artwork, color placement, finish, size and packaging can be adjusted for the approved design."
  },
  "custom-american-flag-round-cufflinks": {
    title: "Custom American Flag Round Cufflinks",
    image: "assets/images/custom-american-flag-round-cufflinks.webp",
    imageTitle: "Custom American Flag Round Cufflinks",
    alt: "Round silver-tone cufflinks with red, white and blue American flag designs",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal selected for the approved polished finish and colored flag details",
    process: "Metal forming, polishing, recessed color application and cufflink assembly",
    sku: "UP-CUFF-008",
    usage: "Patriotic events, association gifts, commemorative programs, formal wear and promotional merchandise",
    categories: "Cufflinks, Flag Cufflinks, Commemorative Accessories",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These round silver-tone cufflinks display a red, white and blue American flag design with defined recessed lines and a polished border. They are suitable for patriotic events, association gifts, commemorative programs, formal wear and promotional merchandise. Flag artwork, color, finish, size and packaging can be prepared for the intended program."
  },
  "custom-blue-globe-cufflinks": {
    title: "Custom Blue Globe Cufflinks",
    image: "assets/images/custom-blue-globe-cufflinks.webp",
    imageTitle: "Custom Blue Globe Cufflinks",
    alt: "Silver-tone cufflinks with rounded blue globe-style centers and gold grid line details",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal with a blue globe-style insert selected to match the approved design",
    process: "Metal forming, polishing, decorative insert fitting, line detailing and cufflink assembly",
    sku: "UP-CUFF-007",
    usage: "Travel brands, international conferences, corporate gifts, aviation events and executive accessories",
    categories: "Cufflinks, Globe Cufflinks, Travel Gifts",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These silver-tone cufflinks feature rounded blue globe-style centers with fine gold grid lines and map-inspired details. They are suited to travel brands, international conferences, corporate gifts, aviation events and executive accessories. Globe artwork, center color, metal finish, dimensions and presentation packaging can be reviewed for the project."
  },
  "custom-two-tone-metal-knot-cufflinks": {
    title: "Custom Two-Tone Metal Knot Cufflinks",
    image: "assets/images/custom-two-tone-metal-knot-cufflinks.webp",
    imageTitle: "Custom Two-Tone Metal Knot Cufflinks",
    alt: "Silver-tone and dark gunmetal-tone knot cufflink pairs with ribbed interwoven bands",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal selected for the approved silver-tone or dark gunmetal-tone finish",
    process: "Metal forming, ribbed texture detailing, polishing, plating and cufflink assembly",
    sku: "UP-CUFF-006",
    usage: "Business gifts, wedding parties, formalwear sets, executive accessories and menswear retail",
    categories: "Cufflinks, Knot Cufflinks, Formal Accessories",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These metal knot cufflinks use interwoven ribbed bands in polished silver-tone and dark gunmetal-tone finishes. Their classic shape is suitable for business gifts, wedding parties, formalwear sets, executive accessories and menswear retail. Knot profile, finish, dimensions, fastening hardware and packaging can be reviewed for a custom order."
  },
  "custom-assorted-metal-tie-clip-collection": {
    title: "Custom Assorted Metal Tie Clip Collection",
    image: "assets/images/custom-assorted-metal-tie-clip-collection.webp",
    imageTitle: "Custom Assorted Metal Tie Clip Collection",
    alt: "Assorted long and short metal tie clips in silver, gold, black, blue and antique-tone finishes",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal selected for the approved clip structure, surface texture and finish",
    process: "Metal stamping, forming, polishing, plating, surface detailing and spring clip assembly",
    sku: "UP-CUFF-005",
    usage: "Corporate uniforms, employee gifts, wedding parties, menswear brands and promotional accessory programs",
    categories: "Tie Clips, Metal Tie Clips, Corporate Accessories",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "This assorted metal tie clip collection shows long and short profiles in silver, gold, black, blue and antique-tone finishes with smooth, brushed and patterned surfaces. The range suits corporate uniforms, employee gifts, wedding parties, menswear brands and promotional accessory programs. Clip length, profile, finish, logo treatment and packaging can be quoted by design."
  },
  "custom-rainbow-stripe-square-cufflinks": {
    title: "Custom Rainbow Stripe Square Cufflinks",
    image: "assets/images/custom-rainbow-stripe-square-cufflinks.webp",
    imageTitle: "Custom Rainbow Stripe Square Cufflinks",
    alt: "Square silver-tone cufflinks with bright horizontal rainbow stripes on a white background",
    categoryLabel: "Cufflinks & Tie Clips",
    categoryHref: "/products/custom-cufflinks-tie-clips",
    material: "Metal selected for the approved polished border and multicolor face",
    process: "Metal forming, polishing, multicolor artwork application and cufflink assembly",
    sku: "UP-CUFF-004",
    usage: "Pride events, community organizations, celebration gifts, formal accessories and retail collections",
    categories: "Cufflinks, Rainbow Cufflinks, Event Accessories",
    quoteProduct: "Cufflinks & Tie Clips",
    lead: "These square silver-tone cufflinks feature bright horizontal rainbow stripes inside a polished metal border. They are suitable for Pride events, community organizations, celebration gifts, formal accessories and retail collections. Stripe layout, colors, border finish, shape and presentation packaging can be customized for the approved project."
  },
  "custom-brushed-silver-metal-business-card": {
    title: "Custom Brushed Silver Metal Business Card with Geometric Cutouts",
    image: "assets/images/custom-brushed-silver-metal-business-card.webp",
    imageTitle: "Custom Brushed Silver Metal Business Card with Geometric Cutouts",
    alt: "Brushed silver metal business card with geometric cutouts, engraved lettering, and rounded corners on a white background",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Metal selected to match the approved brushed silver finish and artwork",
    process: "Brushed finishing, precision cutouts, engraved lettering and rounded-edge finishing",
    sku: "UP-OTH-014",
    usage: "Designers, architects, creative agencies, business professionals, meetings, trade shows and networking events",
    categories: "Others, Metal Business Cards, Custom Business Cards",
    quoteProduct: "Others",
    lead: "A brushed silver metal business card featuring geometric cutouts, engraved lettering and rounded corners. The textured silver surface and openwork details create a distinctive, modern presentation for designers, architects, creative agencies and business professionals. Customize the logo, cutout pattern and contact details to reflect your brand at meetings, trade shows and networking events."
  },
  "custom-multicolor-metal-feather-bookmark-set": {
    title: "Custom Multicolor Metal Feather Bookmark Set",
    image: "assets/images/custom-multicolor-metal-feather-bookmark-set.webp",
    imageTitle: "Custom Multicolor Metal Feather Bookmark Set",
    alt: "Eight detailed metal feather bookmarks in gold, silver, rose gold, bronze and black finishes on a white background",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Metal selected to match the approved feather detail and plated finish",
    process: "Metal forming, feather texture detailing, polishing and assorted plated finishing",
    sku: "UP-OTH-020",
    usage: "Bookstores, literary events, museum shops, reading clubs, gift sets and promotional merchandise",
    categories: "Others, Metal Bookmarks, Feather Bookmarks, Literary Gifts",
    quoteProduct: "Others",
    lead: "This multicolor metal feather bookmark set features detailed feather textures in gold, silver, rose gold, bronze and black-tone finishes. The slim decorative format is suitable for bookstores, literary events, museum shops, reading clubs, gift sets and promotional merchandise. Feather shape, finish assortment, branding and packaging can be reviewed for the proposed project."
  },
  "custom-gold-cutout-metal-bookmark-set": {
    title: "Custom Gold Cutout Metal Bookmark Set",
    image: "assets/images/custom-gold-cutout-metal-bookmark-set.webp",
    imageTitle: "Custom Gold Cutout Metal Bookmark Set",
    alt: "Four rectangular gold-tone metal bookmarks with intricate bird, bamboo and floral cutout designs and red hanging cords",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Metal selected for the approved openwork detail and gold-tone finish",
    process: "Precision metal cutting, decorative openwork, polishing, gold-tone finishing and cord assembly",
    sku: "UP-OTH-019",
    usage: "Cultural gifts, bookstores, museums, libraries, literary events and branded gift programs",
    categories: "Others, Metal Bookmarks, Cutout Bookmarks, Cultural Gifts",
    quoteProduct: "Others",
    lead: "This gold-tone metal bookmark set uses rectangular frames with intricate bird, bamboo and floral cutout scenes, each finished with a red hanging cord. It is suitable for cultural gifts, bookstores, museums, libraries, literary events and branded gift programs. Artwork, openwork pattern, logo area, finish and cord color can be prepared around the approved design."
  },
  "custom-gold-botanical-metal-bookmark-set": {
    title: "Custom Gold Botanical Metal Bookmark Set with Chains",
    image: "assets/images/custom-gold-botanical-metal-bookmark-set.webp",
    imageTitle: "Custom Gold Botanical Metal Bookmark Set with Chains",
    alt: "Four gold-tone metal bookmarks shaped like a lotus, ginkgo leaf, four-leaf clover and maple leaf with chains and small charms",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Metal selected for fine botanical cutouts and the approved gold-tone finish",
    process: "Precision metal cutting, botanical line detailing, polishing, gold-tone finishing and chain assembly",
    sku: "UP-OTH-018",
    usage: "Bookstores, garden museums, cultural shops, reader gifts, event merchandise and retail gift sets",
    categories: "Others, Metal Bookmarks, Botanical Bookmarks, Reader Gifts",
    quoteProduct: "Others",
    lead: "This gold-tone botanical metal bookmark set includes lotus, ginkgo, four-leaf clover and maple-leaf designs with fine line cutouts, hanging chains and small matching charms. It is suitable for bookstores, garden museums, cultural shops, reader gifts, event merchandise and retail gift sets. Botanical artwork, finish, chain length, charm and packaging can be reviewed for the proposed collection."
  },
  "custom-black-gold-metal-rpg-dice-set": {
    title: "Custom Black and Gold Metal RPG Dice Set",
    image: "assets/images/custom-black-gold-metal-rpg-dice-set.webp",
    imageTitle: "Custom Black and Gold Metal RPG Dice Set",
    alt: "Black polyhedral role-playing dice with gold-tone edges and engraved numbers on a white background",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Metal selected to match the approved weight and black-and-gold finish",
    process: "Metal forming, black color application, gold-tone finishing and engraved numbering",
    sku: "UP-OTH-017",
    usage: "Tabletop gaming brands, role-playing events, collector gift sets, game stores and promotional merchandise",
    categories: "Others, Metal Dice, RPG Dice Sets, Gaming Accessories",
    quoteProduct: "Others",
    lead: "This black and gold-tone metal polyhedral dice set combines multiple role-playing die shapes with engraved numbers and high-contrast panel coloring. It is suitable for tabletop gaming brands, role-playing events, collector gift sets, game stores and promotional merchandise. Logo details, finish, number styling, set configuration and packaging can be reviewed for the proposed project."
  },
  "custom-white-drinking-game-dice-set": {
    title: "Custom White Drinking Game Dice Set",
    image: "assets/images/custom-white-drinking-game-dice-set.webp",
    imageTitle: "Custom White Drinking Game Dice Set",
    alt: "White drinking game dice printed with colorful prompts on a white background",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Plastic or resin selected for print clarity and intended use",
    process: "Dice molding, multicolor surface printing and protective finishing",
    sku: "UP-OTH-016",
    usage: "Party games, promotional gifts, bar events and private-label merchandise",
    categories: "Others, Drinking Game Dice, Printed Dice, Party Games",
    quoteProduct: "Others",
    lead: "This white drinking game dice set uses colorful printed prompts across multiple six-sided dice to create a compact party-game format. It is suitable for promotional gift sets, bar events, party games and private-label merchandise. Wording, print colors, language, set quantity and packaging can be prepared around the approved game rules and artwork."
  },
  "custom-colorful-translucent-dice-set": {
    title: "Custom Colorful Translucent Dice Set",
    image: "assets/images/custom-colorful-translucent-dice-set.webp",
    imageTitle: "Custom Colorful Translucent Dice Set",
    alt: "Stacked translucent red, yellow, blue, green and purple six-sided dice with white pips",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Transparent plastic or resin selected for color and intended use",
    process: "Transparent dice molding, color matching and contrasting pip filling",
    sku: "UP-OTH-015",
    usage: "Board games, educational sets, promotional games and retail gaming accessories",
    categories: "Others, Translucent Dice, Game Dice, Gaming Accessories",
    quoteProduct: "Others",
    lead: "This colorful translucent dice set combines red, yellow, blue, green and purple six-sided dice with contrasting white pips. It is suitable for board games, educational sets, promotional games and retail gaming accessories. Color assortment, pip style, set quantity and packaging can be reviewed for the intended program."
  },
  "custom-black-gold-metal-business-card": {
    title: "Custom Black and Gold Metal Business Card",
    image: "assets/images/custom-black-gold-metal-business-card.webp",
    imageTitle: "Custom Black and Gold Metal Business Card",
    alt: "Brushed black metal business card with a gold geometric logo, gold lettering, and a thin gold border on a white background",
    categoryLabel: "Others",
    categoryHref: "/products/others",
    material: "Metal selected to match the approved brushed black and gold-tone finish",
    process: "Brushed finishing, black coating, gold-tone logo, lettering and border detailing",
    sku: "UP-OTH-013",
    usage: "Executive introductions, real estate businesses, consultants, hospitality brands, client meetings and business events",
    categories: "Others, Metal Business Cards, Black Metal Cards",
    quoteProduct: "Others",
    lead: "A brushed black metal business card featuring a gold geometric logo, matching lettering and a slim gold border. The black and gold contrast gives the logo and name a clear visual focus, making this style suitable for executive introductions, real estate businesses, consultants and hospitality brands. Customize the artwork and contact details for a coordinated brand presentation at client meetings and business events."
  },
};

const trimMetaDescription = (value) => {
  if (value.length <= 158) return value;
  return `${value.slice(0, 155).replace(/\s+\S*$/, "")}...`;
};

export const getProductItemMetaDescription = (item) => {
  if (item.metaDescription) return item.metaDescription;
  const category = (item.quoteProduct || item.categoryLabel || "metal gifts").toLowerCase();
  const usage = item.usage ? item.usage.toLowerCase() : "brand and event orders";
  const description = `${item.title} custom ${category} for ${usage}. OEM/ODM support, artwork review and export quotation from Unique Pin.`;

  return trimMetaDescription(description);
};

export async function generateMetadata({ searchParams }) {
  const params = await searchParams;
  const requestedItem = params?.item || Object.keys(productItems)[0];
  const item = productItems[requestedItem] || productItems[Object.keys(productItems)[0]];

  return {
    title: `${item.title} | Product Detail | Unique Pin`,
    description: getProductItemMetaDescription(item)
  };
}

const html = String.raw`
  <script type="application/json" data-product-item-data>${JSON.stringify(productItems)}</script>
  ${siteHeaderHtml({ active: "products" })}

  <main class="single-product-page" data-product-item-page>
    <section class="single-product-hero">
      <div class="container single-product-layout">
        <div class="single-product-gallery" aria-label="Product gallery">
          <nav class="single-product-breadcrumbs" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span class="breadcrumb-separator" aria-hidden="true">&gt;</span>
            <a href="/products">Products</a>
            <span class="breadcrumb-separator" aria-hidden="true">&gt;</span>
            <a href="/products/custom-enamel-pins" data-product-item-category-link><span data-product-item-category>Lapel Pins</span></a>
            <span class="breadcrumb-separator" aria-hidden="true">&gt;</span>
            <span data-product-item-title>Green Character Soft Enamel Pin Set</span>
          </nav>
          <div class="single-product-main">
            <img class="single-product-main-image" data-product-item-image width="800" height="800" src="assets/images/type-pins-soft-enamel.jpg" alt="Green character soft enamel pin set">
          </div>
          <div class="single-product-example-thumb" aria-hidden="true">
            <img data-product-item-image width="800" height="800" src="assets/images/type-pins-soft-enamel.jpg" alt="">
          </div>
        </div>

        <div class="single-product-summary">
          <h1 data-product-item-title>Green Character Soft Enamel Pin Set</h1>
          <p class="single-product-lead" data-product-item-lead>This custom soft enamel pin set features raised metal outlines and colorful recessed enamel. It is suitable for brand merchandise, club rewards, event giveaways, fan collectibles and retail accessories.</p>
          <div class="single-product-specs" aria-label="Product specifications">
            <div><strong>Material</strong><span data-product-spec="material">Zinc alloy</span></div>
            <div><strong>Product Process</strong><span data-product-spec="process">Die casting</span></div>
            <div><strong>SKU</strong><span data-product-spec="sku">UP-PIN-001</span></div>
            <div><strong>MOQ</strong><span data-product-spec="moq">{{minimumQuantity}} pcs</span></div>
            <div><strong>Usage</strong><span data-product-spec="usage">Brand events, clubs, retail gifts</span></div>
            <div><strong>Categories</strong><span data-product-spec="categories">Lapel Pins, Soft Enamel Pins</span></div>
          </div>
          <a class="single-product-inquiry" href="/contact" data-product-inquiry-trigger data-product-inquiry-product="Lapel Pins">Request a Similar Custom Design</a>
          <div class="single-product-quote-benefits" aria-label="Quote benefits">
            <div><span class="quote-benefit-icon quote-benefit-icon-moq" aria-hidden="true"></span><span>Low MOQ</span></div>
            <div><span class="quote-benefit-icon quote-benefit-icon-design" aria-hidden="true"></span><span>FREE DESIGN</span></div>
            <div><span class="quote-benefit-icon quote-benefit-icon-factory" aria-hidden="true"></span><span>FACTORY DIRECT</span></div>
            <div><span class="quote-benefit-icon quote-benefit-icon-oem" aria-hidden="true"></span><span>OEM/ODM</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="design-respect-section" aria-label="Customer design protection">
      <div class="container">
        <div class="design-respect-card">
          <div class="design-respect-visual" aria-hidden="true"><img class="design-respect-shield-image" src="assets/images/design-protection-shield.webp" alt=""></div>
          <div class="design-respect-copy">
            <h2>Your Design, Your Ownership</h2>
            <p>Every custom metal product we create is made exclusively for the customer who provides the concept, artwork, or specifications.</p>
            <p>Our project gallery is intended only to demonstrate our manufacturing experience and craftsmanship. Customer designs, logos, and trademarks remain confidential and will not be copied or reused without permission.</p>
            <p>Need a similar style? Our designers can develop a fresh and original design tailored to your brand identity and project goals.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="single-product-description">
      <div class="container">
        <div class="custom-solutions-layout">
          <table class="custom-solutions-table">
            <thead><tr><th colspan="3">CUSTOM SOLUTIONS</th></tr></thead>
            <tbody>
              <tr><td>1</td><td>Material</td><td>Zinc alloy</td></tr>
              <tr><td>2</td><td>Process</td><td>Soft enamel, hard enamel, printing or plating selected by artwork.</td></tr>
              <tr><td>3</td><td>Size</td><td>Custom size based on artwork and use case.</td></tr>
              <tr><td>4</td><td>Thickness</td><td>Project-based thickness confirmed with the digital proof.</td></tr>
              <tr><td>5</td><td>Accessories</td><td>Attachment options selected for the product type.</td></tr>
              <tr><td>6</td><td>Packaging</td><td>Standard or retail packaging quoted by project.</td></tr>
              <tr><td>7</td><td>Sample lead time</td><td>5-7 working days</td></tr>
              <tr><td>8</td><td>Production lead time</td><td>12-15 working days</td></tr>
            </tbody>
          </table>
          <div class="custom-solutions-visual"><img data-product-item-image width="800" height="800" src="assets/images/type-pins-soft-enamel.jpg" alt="Custom product sample"></div>
        </div>
      </div>
    </section>

    <div data-product-procurement-content></div>

    <section class="single-product-faq-section" aria-label="Frequently asked questions">
      <div class="container">
        <div class="single-product-faq-heading"><span class="single-product-faq-icon" aria-hidden="true"></span><h2>Frequently Asked Questions</h2></div>
        <div class="single-product-faq-list">
          <details><summary><span class="faq-plus" aria-hidden="true"></span><span>What is your minimum order quantity?</span></summary><p>The minimum order is {{minimumQuantity}} pieces. Mold fees and unit prices are calculated by project.</p></details>
          <details><summary><span class="faq-plus" aria-hidden="true"></span><span>Do you offer free art proofs?</span></summary><p>Yes. Every order includes a free digital art proof before production begins. You can request revisions until the design matches your vision. Production does not start until you approve the proof.</p></details>
          <details><summary><span class="faq-plus" aria-hidden="true"></span><span>What file formats do you accept?</span></summary><p>Vector files such as AI, PDF, EPS, CDR and SVG are best. High-resolution PNG, JPG and PSD files can also be used when vector artwork is not available.</p></details>
          <details><summary><span class="faq-plus" aria-hidden="true"></span><span>How to choose the suitable material?</span></summary><p>For designs that need a strong 3D effect, we usually recommend zinc alloy because it is easier to cast detailed raised shapes and dimensional surfaces. If your priority is reducing cost for a simple flat design, iron can be a more economical option.</p></details>
          <details><summary><span class="faq-plus" aria-hidden="true"></span><span>Can urgent orders be expedited?</span></summary><p>We can review the schedule and prioritize urgent projects when production capacity allows. Share your event date as early as possible.</p></details>
        </div>
      </div>
    </section>

    <section class="single-product-related-section" aria-label="You may also like">
      <div class="container">
        <div class="single-product-related-heading">
          <h2>YOU MAY ALSO LIKE</h2>
          <p>Choose a product and start customizing!</p>
        </div>
        <div class="single-product-related-grid" data-product-related-content></div>
      </div>
    </section>

    <div class="product-inquiry-modal" data-product-inquiry-modal hidden>
      <div class="product-inquiry-dialog" role="dialog" aria-modal="true" aria-labelledby="product-item-quote-title">
        <button class="product-inquiry-close" type="button" aria-label="Close inquiry form" data-product-inquiry-close>&times;</button>
        <div class="contact-card product-inquiry-card">
          <h2 id="product-item-quote-title" class="contact-form-title">Request a Similar Custom Design</h2>
          <p class="product-inquiry-note">Use this sample as a style reference. Share your own artwork, logo or deadline, and our team will prepare an original custom quote.</p>
          <form class="form" data-inquiry-form>
            <div class="form-row"><input type="text" name="name" placeholder="Name" required><input type="email" name="email" placeholder="Email" required></div>
            <div class="form-row"><input type="text" name="country" placeholder="Country / Region" required><input type="text" name="whatsapp" placeholder="Phone Number"></div>
            <div class="form-row">
              <select name="product" required><option value="">Product Type</option><option>Lapel Pins</option><option>Medals</option><option>Challenge Coins</option><option>Keychains</option><option>Belt Buckles</option><option>Golf Accessories</option><option>Fridge Magnets</option><option>Bottle Openers</option><option>Cufflinks &amp; Tie Clips</option><option>Patches</option><option>Others</option><option>Other</option></select>
              <input type="text" name="quantity" placeholder="Quantity">
            </div>
            <div class="form-field form-field-full"><label for="product-item-quote-details">What can we help you with?</label><textarea id="product-item-quote-details" name="details" placeholder="Notes, Comments, etc."></textarea></div>
            <div class="form-field form-field-full"><label for="product-item-quote-artwork">Upload Artwork for a Free Proof</label><label class="upload-box" for="product-item-quote-artwork"><input id="product-item-quote-artwork" type="file" name="artwork" accept=".jpg,.jpeg,.png,.pdf,.ai,.eps,.psd,.cdr" aria-label="Upload artwork"><span class="upload-icon" aria-hidden="true">&#8593;</span><span>Upload artwork or reference files for a free proof</span></label></div>
            <button class="btn btn-primary" type="submit">Get a Free Quote</button>
            <p class="form-commitment-note">We reply within 1 business day. Your artwork and project information are kept confidential.</p>
            <p class="form-privacy-note">We use the information you submit to respond to your inquiry. See our <a href="/privacy-policy">Privacy Policy</a>.</p>
            <p data-form-notice aria-live="polite" style="color: var(--navy); font-weight: 800;"></p>
          </form>
        </div>
      </div>
    </div>
  </main>
  ${footerHtml}`;

const escapeHtml = (value = "") => String(value)
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;");

const DEFAULT_CUSTOM_SOLUTION_PROFILE = {
  material: "Metal, PVC, magnet or accessory materials selected for the product structure and finish.",
  process: "Production process matched to the approved artwork, structure and product type.",
  size: "Custom size based on artwork, product use and budget.",
  thickness: "Project-based thickness confirmed with the digital proof.",
  accessories: "Product-specific hardware, attachments or display options available.",
  packaging: "OPP bag as standard; backing card, velvet box, gift box or retail packaging available.",
  sampleLeadTime: "5-7 working days",
  productionLeadTime: "12-15 working days"
};

const CUSTOM_SOLUTION_PROFILES = {
  "Lapel Pins": {
    material: "Zinc alloy or iron base selected by artwork detail, finish and budget.",
    process: "Pin badge production process selected by artwork style, finish and surface effect.",
    size: "Custom shape and size, commonly 0.75-2.0 inches for pin badges.",
    thickness: "Commonly 1.2-2.0 mm, adjusted for 3D relief, printing or enamel areas.",
    accessories: "Butterfly clutch, rubber clutch, deluxe clutch, safety pin, magnet or backing card.",
    packaging: "OPP bag as standard; backing card, carded bag, velvet pouch or retail box available."
  },
  "Medals": {
    material: "Zinc alloy, iron or brass selected for medal size, weight and finish.",
    process: "Metal forming, plating, color detailing, polishing and ribbon assembly.",
    size: "Custom medal diameter or shape, commonly 1.75-3.5 inches.",
    thickness: "Commonly 2.5-5.0 mm depending on relief depth, weight and event budget.",
    accessories: "Ribbon, neck drape, jump ring, medal loop, presentation box or display case.",
    packaging: "Individual OPP bag, velvet box, medal case, gift box or event-ready packing."
  },
  "Challenge Coins": {
    material: "Zinc alloy, brass or iron selected for coin weight, edge detail and finish.",
    process: "Metal relief forming, plating, edge finishing and optional color detailing.",
    size: "Custom round or shaped coin, commonly 1.5-2.5 inches.",
    thickness: "Commonly 3.0-5.0 mm for single-sided or double-sided coin designs.",
    accessories: "Coin capsule, velvet pouch, acrylic case, coin stand or presentation box.",
    packaging: "Individual OPP bag, capsule, velvet box, acrylic case or retail gift box."
  },
  "Keychains": {
    material: "Zinc alloy, iron, stainless steel, acrylic, leather or PVC selected by design.",
    process: "Metal shaping, surface finishing, artwork application and keychain hardware assembly.",
    size: "Custom charm size, commonly 1.0-3.0 inches before ring or chain.",
    thickness: "Commonly 2.0-4.0 mm depending on metal weight, shape and finish.",
    accessories: "Split ring, chain, swivel hook, lobster clasp, bottle opener or custom fitting.",
    packaging: "OPP bag as standard; backing card, hang card, velvet pouch or gift box available."
  },
  "Belt Buckles": {
    material: "Zinc alloy or brass selected for buckle weight, relief detail and belt hardware.",
    process: "Buckle body forming, polishing, plating, color detail and back hardware assembly.",
    size: "Custom buckle size, commonly 2.5-4.5 inches by belt width.",
    thickness: "Commonly 3.5-5.5 mm, adjusted for relief, enamel and back hardware.",
    accessories: "Buckle loop, prong, belt-fit hardware and finish options.",
    packaging: "Individual protective bag, velvet pouch, gift box or retail packaging."
  },
  "Golf Accessories": {
    material: "Zinc alloy, iron or magnetic hardware selected for the golf accessory structure.",
    process: "Golf accessory forming, surface finishing, artwork application and magnetic assembly.",
    size: "Ball marker, hat clip, divot tool or gift set size based on intended use.",
    thickness: "Commonly 1.2-3.0 mm for markers and clips; adjusted for tool structure.",
    accessories: "Magnetic hat clip, divot tool, ball marker tray, backing card or gift set box.",
    packaging: "OPP bag, backing card, clamshell, velvet pouch or golf gift box available."
  },
  "Bottle Openers": {
    material: "Zinc alloy, stainless steel, iron or aluminum selected for opening strength.",
    process: "Opener body forming, polishing, plating, artwork application and key ring assembly.",
    size: "Custom opener size, commonly 2.5-4.5 inches depending on function and shape.",
    thickness: "Commonly 2.5-5.0 mm for durable opening strength and comfortable handling.",
    accessories: "Key ring, chain, magnet, opener insert or custom hanging hardware.",
    packaging: "OPP bag, backing card, gift box or retail-ready packaging available."
  },
  "Cufflinks & Tie Clips": {
    material: "Brass, stainless steel or zinc alloy selected for formal accessory finish.",
    process: "Metal polishing, plating, logo application, inlay work and accessory hardware assembly.",
    size: "Cufflink face and tie clip length are customized for formal accessory use.",
    thickness: "Profile thickness is adjusted for comfort, plating and accessory hardware.",
    accessories: "Cufflink backs, tie clip springs, gift card, velvet pouch or presentation box.",
    packaging: "Individual bag, velvet pouch, cufflink box or premium gift box available."
  },
  "Fridge Magnets": {
    material: "Zinc alloy, soft PVC, acrylic or magnetic backing selected by magnet style.",
    process: "Magnet body forming, artwork application, surface finishing and magnet backing assembly.",
    size: "Custom magnet size, commonly 1.5-4.0 inches for souvenir or retail use.",
    thickness: "Commonly 2.0-5.0 mm depending on metal, PVC or magnet structure.",
    accessories: "Rubber magnet, ferrite magnet, soft magnetic sheet, backing card or display card.",
    packaging: "OPP bag, backing card, retail card or gift packaging available."
  },
  Patches: {
    material: "Polyester fiber, twill fabric, cotton, silk, non-woven fabric or dyed fabric selected by artwork and use.",
    process: "Woven or embroidered patch production based on the approved artwork.",
    size: "Custom size and logo are welcome.",
    thickness: "Patch structure and backing are confirmed with the artwork proof.",
    accessories: "Sew-on, iron-on, hook-and-loop or other backing options can be quoted by request.",
    packaging: "Poly bag, bubble bag, OPP bag, plastic box or gift box available; bulk carton reference: 5000 pcs per carton, 40 x 30 x 35 cm.",
    sampleLeadTime: "3-5 working days",
    productionLeadTime: "6-8 working days"
  }
};

const getProductSearchText = (item) => [
  item.title,
  item.process,
  item.categories,
  item.material,
  item.lead
].filter(Boolean).join(" ").toLowerCase();

const includesAny = (text, terms) => terms.some((term) => text.includes(term));

const getCustomSolutionProfile = (item) => {
  if (item.specifications) return item.specifications;
  const productType = item.quoteProduct || item.categoryLabel;
  const profile = {
    ...DEFAULT_CUSTOM_SOLUTION_PROFILE,
    ...(CUSTOM_SOLUTION_PROFILES[productType] || {})
  };
  const text = getProductSearchText(item);

  if (productType === "Patches") {
    return {
      ...profile,
      material: item.material || profile.material,
      process: item.process || profile.process,
      size: "Custom size and logo are welcome.",
      thickness: "Patch structure and backing are confirmed with the artwork proof.",
      accessories: "Sew-on, iron-on, hook-and-loop or other backing options can be quoted by request.",
      packaging: "Poly bag, bubble bag, OPP bag, plastic box or gift box available; bulk carton reference: 5000 pcs per carton, 40 x 30 x 35 cm.",
      sampleLeadTime: "3-5 working days",
      productionLeadTime: "6-8 working days"
    };
  }

  const isLapelPin = productType === "Lapel Pins";
  if (isLapelPin && includesAny(text, ["uv printed", "uv printing", "full color printed"])) {
    return {
      ...profile,
      material: `${item.material} or iron base with a smooth printable face.`,
      process: "Full-color UV printing, optional clear epoxy coating and plating.",
      size: "Custom shape and size, commonly 0.75-2.0 inches for printed pin badges.",
      thickness: "Commonly 1.0-2.0 mm, adjusted for print area, edge shape and epoxy coating.",
      accessories: "Butterfly clutch, rubber clutch, magnet, safety pin or backing card.",
      packaging: "OPP bag as standard; backing card, carded bag or retail packaging available."
    };
  }

  if (["Lapel Pins", "Keychains", "Fridge Magnets"].includes(productType) && includesAny(text, ["soft pvc", "pvc molding"])) {
    return {
      ...profile,
      material: isLapelPin
        ? item.material
        : "Soft PVC or flexible rubber material matched to the design.",
      process: isLapelPin
        ? item.process
        : "PVC molding, color filling and magnet or accessory assembly.",
      size: "Custom molded size based on character artwork and intended use.",
      thickness: "Custom molded thickness based on character relief and flexibility.",
      accessories: isLapelPin
        ? "Pin attachment and backing card options confirmed on the approved proof."
        : "Magnet backing, key ring, hanging loop, backing card or retail package.",
      packaging: "OPP bag, backing card, retail card or gift packaging available.",
      sampleLeadTime: productType === "Keychains" ? "3-5 working days" : profile.sampleLeadTime,
      productionLeadTime: productType === "Keychains" ? "8-15 working days" : profile.productionLeadTime
    };
  }

  if (productType === "Others" && text.includes("dog tag")) {
    return {
      ...profile,
      material: item.material || "Stainless steel, brass, aluminum or zinc alloy selected by design.",
      process: item.process || "Laser engraving, stamping, plating and polishing.",
      size: "Custom bone, round, rectangle or special shape based on artwork and use.",
      thickness: "Commonly 1.0-2.0 mm, adjusted for metal material, engraving depth and tag size.",
      accessories: "Split ring, chain, clasp, gift card or retail packaging options.",
      packaging: "OPP bag as standard; backing card, gift box or retail-ready packaging available."
    };
  }

  if (!isLapelPin) {
    return {
      ...profile,
      material: item.material || profile.material,
      process: item.process || profile.process
    };
  }

  if (includesAny(text, ["hard enamel"])) {
    return {
      ...profile,
      material: `${item.material} or iron base selected for a smooth polished enamel finish.`,
      process: "Hard enamel color fill, surface polishing and plating.",
      thickness: "Commonly 1.2-2.0 mm, adjusted for polished enamel areas and metal outline.",
      accessories: "Butterfly clutch, rubber clutch, deluxe clutch, safety pin, magnet or backing card."
    };
  }

  if (includesAny(text, ["soft enamel"])) {
    return {
      ...profile,
      material: `${item.material} or iron base selected for raised metal outlines and recessed color.`,
      process: "Soft enamel color fill, plating and protective surface finishing.",
      thickness: "Commonly 1.2-2.0 mm, adjusted for recessed color areas and metal outline.",
      accessories: "Butterfly clutch, rubber clutch, deluxe clutch, safety pin, magnet or backing card."
    };
  }

  if (includesAny(text, ["die struck", "antique", "3d zinc", "3d lapel", "3d metal"])) {
    return {
      ...profile,
      material: `${item.material} selected for raised relief, antique texture or 3D detail.`,
      process: "Raised metal relief, polishing, plating and antique finishing as required.",
      thickness: "Commonly 1.5-2.5 mm for pins, adjusted for relief depth and finish.",
      accessories: "Butterfly clutch, rubber clutch, deluxe clutch, safety pin or backing card."
    };
  }

  if (text.includes("printed") || text.includes("printing")) {
    return {
      ...profile,
      material: `${item.material} base with a print-ready surface.`,
      process: "Full-color printing, optional epoxy coating and plating.",
      thickness: "Commonly 1.0-2.0 mm, adjusted for print area, shape and coating.",
      accessories: "Product-specific hardware selected for the approved design."
    };
  }

  return profile;
};

const getCustomSolutionRows = (item) => {
  const profile = getCustomSolutionProfile(item);

  return [
    ["Material", profile.material],
    ["Process", profile.process],
    ["Size", profile.size],
    ["Thickness", profile.thickness],
    ["Accessories", profile.accessories],
    ["Packaging", profile.packaging],
    ["Sample lead time", profile.sampleLeadTime],
    ["Production lead time", profile.productionLeadTime]
  ];
};

const buildCustomSolutionRowsHtml = (item) => getCustomSolutionRows(item)
  .map(([label, value], index) => `              <tr><td>${index + 1}</td><td>${escapeHtml(label)}</td><td>${escapeHtml(value)}</td></tr>`)
  .join("\n");

const getMobileImageSource = (image, width) => {
  const normalizedImage = image.startsWith("/") ? image : `/${image}`;
  return `/_next/image?url=${encodeURIComponent(normalizedImage)}&w=${width}&q=72`;
};

const renderMobilePicture = ({ image, alt, title, imageTag }) => {
  let renderedImageTag = imageTag
    .replace(/src="[^"]*"/, `src="${escapeHtml(image)}"`)
    .replace(/alt="[^"]*"/, `alt="${escapeHtml(alt)}"`);

  if (title) {
    renderedImageTag = /\stitle="[^"]*"/.test(renderedImageTag)
      ? renderedImageTag.replace(/\stitle="[^"]*"/, ` title="${escapeHtml(title)}"`)
      : renderedImageTag.replace(/>$/, ` title="${escapeHtml(title)}">`);
  }

  return `
              <picture><source media="(max-width: 767px)" srcset="${escapeHtml(getMobileImageSource(image, 640))}">${renderedImageTag}</picture>`;
};

const buildRelatedProductsHtml = (currentSlug, item) => {
  const relatedProducts = Object.entries(productItems)
    .filter(([slug, product]) => slug !== currentSlug && product.categoryLabel === item.categoryLabel)
    .sort(compareProductEntriesBySkuDesc)
    .slice(0, 4);

  return relatedProducts.map(([slug, product]) => {
    const description = product.lead.split(".")[0] + ".";
    const productPath = getProductPath(slug, product);
    const quoteProduct = product.quoteProduct || product.categoryLabel;
    const quotePath = `/contact?product=${encodeURIComponent(quoteProduct)}&item=${encodeURIComponent(product.title)}`;
    return `
          <article class="single-product-related-card">
            <a class="single-product-related-media" href="${escapeHtml(productPath)}"><picture><source media="(max-width: 767px)" srcset="${escapeHtml(getMobileImageSource(product.image, 640))}"><img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt || product.title)}" title="${escapeHtml(product.imageTitle || product.title)}"></picture></a>
            <h3><a href="${escapeHtml(productPath)}">${escapeHtml(product.title)}</a></h3>
            <p>${escapeHtml(description)}</p>
            <div class="single-product-related-actions">
              <a href="${escapeHtml(productPath)}">View Details</a>
              <a href="${escapeHtml(quotePath)}" data-product-inquiry-trigger data-product-inquiry-product="${escapeHtml(quoteProduct)}" data-product-inquiry-title="${escapeHtml(product.title)}">CUSTOMIZE NOW</a>
            </div>
          </article>`;
  }).join("");
};

// Older catalog records can carry only the display labels from the buckle taxonomy.
const buckleCategoryLabels = new Set([
  "belt buckles", "custom belt buckles", "antique buckles", "award buckles",
  "club buckles", "enamel buckles", "fashion buckles", "festival buckles",
  "logo buckles", "relief buckles", "western buckles",
]);

export const renderProductItemHtml = (item, currentSlug) => {
  const bucklePath = getCategoryPath("buckles");
  const labels = [item.categoryLabel, item.categories].flat().join(",").toLowerCase().split(",");
  const isBeltBuckle = productItemCategoryKey[currentSlug] === "buckles" ||
    getCategoryKeyForItem(item) === "buckles" || item.categoryHref === bucklePath ||
    item.categoryHref?.startsWith(`${bucklePath}/`) ||
    labels.some((label) => buckleCategoryLabels.has(label.trim()));
  const minimumQuantity = isBeltBuckle ? minimumOrder.beltBuckles : minimumOrder.otherProducts;
  const catalogKey = isBeltBuckle ? "buckles" : productItemCategoryKey[currentSlug];
  const categoryLabel = item.categoryLabel || productCategories[catalogKey]?.label || "Products";
  const categoryHref = item.categoryHref || (catalogKey ? getCategoryPath(catalogKey) : "/products");
  const safe = Object.fromEntries(
    Object.entries(item).map(([key, value]) => [key, escapeHtml(value)])
  );
  const quoteProduct = item.quoteProduct || categoryLabel;
  const quotePath = escapeHtml(`/contact?product=${encodeURIComponent(quoteProduct)}&item=${encodeURIComponent(item.title)}`);
  const solutionProfile = getCustomSolutionProfile(item);
  const procurementProfile = productProcurementProfiles[currentSlug];
  const displayProcess = escapeHtml(solutionProfile.process);

  return html
    .replace(/^\s*<script type="application\/json" data-product-item-data>[\s\S]*?<\/script>\s*/, "")
    .replace(/<a href="[^"]+" data-product-item-category-link>/, `<a href="${escapeHtml(categoryHref)}" data-product-item-category-link>`)
    .replace(/<span data-product-item-category>[^<]*<\/span>/g, `<span data-product-item-category>${escapeHtml(categoryLabel)}</span>`)
    .replace(/<span data-product-item-title>[^<]*<\/span>/g, `<span data-product-item-title>${safe.title}</span>`)
    .replace(/<h1 data-product-item-title>[^<]*<\/h1>/g, `<h1 data-product-item-title>${safe.title}</h1>`)
    .replace(/<p class="single-product-lead" data-product-item-lead>[\s\S]*?<\/p>/, `<p class="single-product-lead" data-product-item-lead>${safe.lead}</p>${safe.description ? `<p class="single-product-lead">${safe.description}</p>` : ""}`)
    .replace(/<span data-product-spec="material">[^<]*<\/span>/g, `<span data-product-spec="material">${safe.material}</span>`)
    .replace(/<span data-product-spec="process">[^<]*<\/span>/g, `<span data-product-spec="process">${displayProcess}</span>`)
    .replace(/<span data-product-spec="sku">[^<]*<\/span>/g, `<span data-product-spec="sku">${safe.sku || "—"}</span>`)
    .replaceAll("{{minimumQuantity}}", String(minimumQuantity))
    .replace(/<span data-product-spec="usage">[^<]*<\/span>/g, `<span data-product-spec="usage">${safe.usage || "—"}</span>`)
    .replace(/<span data-product-spec="categories">[^<]*<\/span>/g, `<span data-product-spec="categories">${safe.categories || escapeHtml(categoryLabel)}</span>`)
    .replace(/<img([^>]*data-product-item-image[^>]*)>/g, (imageTag) => renderMobilePicture({
      image: item.image,
      alt: item.alt || item.title,
      title: item.imageTitle || item.title,
      imageTag,
    }))
    .replace(/<img([^>]*class="design-respect-shield-image"[^>]*)>/g, (imageTag) => renderMobilePicture({
      image: "assets/images/design-protection-shield.webp",
      alt: "",
      title: "",
      imageTag,
    }))
    .replace(/<a class="single-product-inquiry" href="[^"]*"[^>]*>/, `<a class="single-product-inquiry" href="${quotePath}" data-product-inquiry-trigger data-product-inquiry-product="${escapeHtml(quoteProduct)}" data-product-inquiry-title="${safe.title}">`)
    .replace(/<tbody>\s*<tr><td>1<\/td><td>Material<\/td><td>[\s\S]*?<\/tbody>/, `<tbody>\n${buildCustomSolutionRowsHtml(item)}\n            </tbody>`)
    .replace(/<div data-product-procurement-content><\/div>/, buildProcurementContentHtml(procurementProfile))
    .replace(/<div class="single-product-related-grid" data-product-related-content><\/div>/, `<div class="single-product-related-grid" data-product-related-content>${buildRelatedProductsHtml(currentSlug, item)}
        </div>`)
    .replace(/data-product-inquiry-product="[^"]*"/g, `data-product-inquiry-product="${escapeHtml(quoteProduct)}"`);
};

export default async function Page({ searchParams }) {
  const params = await searchParams;
  const requestedItem = params?.item || Object.keys(productItems)[0];
  const currentSlug = productItems[requestedItem] ? requestedItem : Object.keys(productItems)[0];
  const item = productItems[currentSlug];

  return <StaticPage html={renderProductItemHtml(item, currentSlug)} />;
}
