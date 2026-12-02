// Sommelier de démonstration : réponses préécrites choisies par mots-clés.
// Aucune IA, aucun appel réseau, aucun coût.
import { getPairings } from "./pairings.js";

// Comparaison sans accents ni majuscules.
const normalize = (text) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const NO_ALCOHOL = /sans alcool|pas d.alcool|pas boire|enceinte|conduis|conduire|volant|mineur|enfant|\b1[0-7] ans\b|soft/;

export function demoReply(question, dish, drinks, rules) {
  const q = normalize(question);
  const available = drinks.filter((d) => d.inStock);
  const paired = getPairings(dish, drinks, rules);
  const soft = available.filter((d) => !d.alcohol);
  const answer = (reply, list) => ({ reply, drinkIds: list.slice(0, 3).map((d) => d.id) });

  // La règle "sans alcool" passe avant toutes les autres.
  if (NO_ALCOHOL.test(q)) {
    return answer(`Sans alcool, voici ce que je vous propose avec votre ${dish.name}.`, soft);
  }
  if (/moins cher|pas cher|budget|economi/.test(q)) {
    const cheapest = [...paired].sort((a, b) => a.price - b.price).slice(0, 1);
    return answer(`Le choix le moins cher parmi les accords de votre ${dish.name} :`, cheapest);
  }
  if (/\bvins?\b|rouge|blanc/.test(q)) {
    const wines = available.filter((d) => d.tags.some((t) => t.startsWith("vin")));
    const color = /rouge/.test(q) ? "rouge" : /blanc/.test(q) ? "blanc" : null;
    return answer("Voici ce que nous avons côté vin.", color ? wines.filter((d) => d.tags.some((t) => t.includes(color))) : wines);
  }
  if (/biere|ipa|blonde/.test(q)) {
    return answer("Côté bière, vous avez le choix suivant.", available.filter((d) => d.tags.some((t) => t.startsWith("bière"))));
  }
  if (/change|decouvr|original|autre|surpren/.test(q)) {
    const others = available.filter((d) => !paired.includes(d));
    return answer("Pour sortir des accords habituels, vous pouvez essayer ceci.", others);
  }
  if (/accord|conseil|boi(s|re|sson)|recommand|quoi/.test(q)) {
    return answer(`Avec votre ${dish.name}, je commencerais par celle-ci.`, paired.slice(0, 1));
  }
  return answer(
    "En mode démo, je comprends seulement les questions sur le sans alcool, le prix, le vin, la bière ou la découverte.",
    []
  );
}
