import { keychainManufacturersCardHtml, keychainManufacturersArticleHtml } from "./topCustomKeychainManufacturers";
import "./topCustomKeychainManufacturers.css";
import { patchManufacturerCardHtml, patchManufacturerArticleHtml } from "./patchManufacturerGuide";
import "./patchManufacturerGuide.css";
import { magneticBottleOpenerCardHtml, magneticBottleOpenerArticleHtml } from "./magneticBottleOpenerGuide";
import "./magneticBottleOpenerGuide.css";
import { motorcycleKeyTagCardHtml, motorcycleKeyTagArticleHtml } from "./motorcycleKeyTagLength";
import "./motorcycleKeyTagLength.css";
import { blogHtml as catalogHtml } from "./content";
import { policeShoulderPatchCoinsArticleHtml, policeShoulderPatchCoinsCardHtml } from "./policeShoulderPatchCoins";
import { medalManufacturersArticleHtml, medalManufacturersCardHtml } from "./topCustomMedalManufacturers";
import { pickleballMedalCardHtml, pickleballMedalArticleHtml } from "./pickleballMedalGuide";
import "./pickleballMedalGuide.css";
import "./policeShoulderPatchCoins.css";
import "./topCustomMedalManufacturers.css";

const patchGuide = "/blog/police-challenge-coins-shoulder-patch";

// Keep contextual links beside the decisions they illustrate in the existing guides.
const linkedCatalog = catalogHtml
  .replace(
    /(<h2 id="size-and-artwork">[^<]*<\/h2>\s*<p>[\s\S]*?<\/p>)/,
    `$1\n<p>For department artwork, see <a href="${patchGuide}">how to fit a shield-shaped patch on a round coin</a> before choosing between 1.75 and 2 inches.</p>`,
  )
  .replace(
    /(<h2 id="logos-and-text">[^<]*<\/h2>\s*<p>[\s\S]*?<\/p>)/,
    `$1\n<p>This <a href="${patchGuide}">shoulder patch coin layout</a> shows how a bridge arch and a department name can share one face.</p>`,
  )
  .replace(
    '<h2 id="custom-shaped-patches">',
    `<p>If the department also plans to issue coins, see how to <a href="${patchGuide}">adapt a shoulder patch for a round challenge coin</a>.</p>\n$&`,
  );

export const blogHtml = linkedCatalog
  .replace('<div class="blog-card-grid">', (grid) => `${grid}\n${keychainManufacturersCardHtml}\n${patchManufacturerCardHtml}\n${magneticBottleOpenerCardHtml}\n${motorcycleKeyTagCardHtml}\n${pickleballMedalCardHtml}\n${medalManufacturersCardHtml}\n${policeShoulderPatchCoinsCardHtml}`)
  .replace("</main>", () => `${policeShoulderPatchCoinsArticleHtml}\n${medalManufacturersArticleHtml}\n${pickleballMedalArticleHtml}\n${motorcycleKeyTagArticleHtml}\n${magneticBottleOpenerArticleHtml}\n${patchManufacturerArticleHtml}\n${keychainManufacturersArticleHtml}\n</main>`);
