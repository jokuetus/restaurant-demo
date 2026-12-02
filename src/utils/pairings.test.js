import { test } from "node:test";
import assert from "node:assert/strict";
import { getPairings } from "./pairings.js";

const rules = {
  "viande rouge": ["vin rouge tannique", "bière IPA"],
  gras: ["bière IPA", "soda sucré"],
};
const drink = (id, tags, inStock = true) => ({ id, tags, inStock });
const vin = drink(1, ["vin rouge tannique"]);
const ipa = drink(2, ["bière IPA"]);
const soda = drink(3, ["soda sucré"]);
const eau = drink(4, ["eau pétillante"]);

test("un plat sans tag n'a aucun accord", () => {
  assert.deepEqual(getPairings({ tags: [] }, [vin], rules), []);
  assert.deepEqual(getPairings({}, [vin], rules), []);
});

test("aucune boisson ne correspond -> liste vide", () => {
  assert.deepEqual(getPairings({ tags: ["viande rouge"] }, [eau], rules), []);
});

test("une boisson en rupture n'est pas affichée", () => {
  const out = drink(5, ["vin rouge tannique"], false);
  assert.deepEqual(getPairings({ tags: ["viande rouge"] }, [out, vin], rules), [vin]);
});

test("tri par tags en commun décroissant, puis ordre du menu", () => {
  const double = drink(6, ["bière IPA", "soda sucré"]);
  const dish = { tags: ["viande rouge", "gras"] };
  // vin(1), ipa(1), soda(1), double(2) -> double d'abord, puis ordre du menu
  const ids = getPairings(dish, [vin, ipa, soda, double], rules).map((d) => d.id);
  assert.deepEqual(ids, [6, 1, 2]);
});

test("maximum 3 boissons", () => {
  const dish = { tags: ["viande rouge", "gras"] };
  assert.equal(getPairings(dish, [vin, ipa, soda, drink(7, ["bière IPA"])], rules).length, 3);
});
