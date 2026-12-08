import { pickleballMedalGuide } from "./pickleballMedalGuide";
import { topCustomMedalManufacturers } from "./topCustomMedalManufacturers";
import { blogArticles as catalog } from "./articles";
import { policeShoulderPatchCoins } from "./policeShoulderPatchCoins";

export const blogArticles = {
  "pickleball-medal-insert-vs-full-design": pickleballMedalGuide,
  "top-custom-medal-manufacturers": topCustomMedalManufacturers,
  "police-challenge-coins-shoulder-patch": policeShoulderPatchCoins,
  ...catalog,
};
