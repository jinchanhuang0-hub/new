import { topCustomKeychainManufacturers } from "./topCustomKeychainManufacturers";
import { patchManufacturerGuide } from "./patchManufacturerGuide";
import { magneticBottleOpenerGuide } from "./magneticBottleOpenerGuide";
import { motorcycleKeyTagLength } from "./motorcycleKeyTagLength";
import { pickleballMedalGuide } from "./pickleballMedalGuide";
import { topCustomMedalManufacturers } from "./topCustomMedalManufacturers";
import { blogArticles as catalog } from "./articles";
import { policeShoulderPatchCoins } from "./policeShoulderPatchCoins";

export const blogArticles = {
  [topCustomKeychainManufacturers.slug]: topCustomKeychainManufacturers,
  "how-to-choose-a-patch-manufacturer": patchManufacturerGuide,
  "magnetic-bottle-opener-fridge-storage-mounted-use": magneticBottleOpenerGuide,
  "motorcycle-key-tag-length": motorcycleKeyTagLength,
  "pickleball-medal-insert-vs-full-design": pickleballMedalGuide,
  "top-custom-medal-manufacturers": topCustomMedalManufacturers,
  "police-challenge-coins-shoulder-patch": policeShoulderPatchCoins,
  ...catalog,
};
