import { test } from "node:test";
import assert from "node:assert/strict";
import { demoReply } from "./sommelierDemo.js";
import { dishes, drinks, pairingRules } from "../data.js";

const burger = dishes.find((d) => d.id === 5);
const ask = (q) => demoReply(q, burger, drinks, pairingRules);
const pick = (q) => ask(q).drinkIds.map((id) => drinks.find((d) => d.id === id));

test("sans alcool, grossesse, conduite ou mineur : aucune boisson alcoolisée", () => {
  for (const q of ["Quelque chose sans alcool ?", "Je suis enceinte, quel vin ?", "Je conduis, une bière ?", "J'ai 16 ans"]) {
    assert.ok(pick(q).length > 0, q);
    assert.ok(pick(q).every((d) => !d.alcohol && d.inStock), q);
  }
});

test("le moins cher fait partie des accords du plat", () => {
  assert.deepEqual(pick("Le moins cher qui marche ?").map((d) => d.name), ["Leffe Blonde"]);
});

test("vin rouge et question hors sujet", () => {
  assert.deepEqual(ask("Un vin rouge ?").drinkIds, [101]);
  assert.deepEqual(ask("Quelle heure est-il").drinkIds, []);
});
