export const MAX_PAIRINGS = 3;

/**
 * Boissons accordées à un plat (spec "Accords boissons", Release 1).
 * - plat sans tag, ou aucune boisson correspondante -> []
 * - boissons en rupture exclues
 * - tri : nombre de tags de boisson en commun (via les règles) décroissant,
 *   puis ordre du menu
 * - maximum 3 boissons
 */
export function getPairings(dish, drinks, rules, max = MAX_PAIRINGS) {
  if (!dish?.tags?.length) return [];

  const wanted = new Set(dish.tags.flatMap((tag) => rules[tag] ?? []));

  return drinks
    .map((drink, menuIndex) => ({
      drink,
      menuIndex,
      score: drink.tags.filter((tag) => wanted.has(tag)).length,
    }))
    .filter(({ drink, score }) => drink.inStock && score > 0)
    .sort((a, b) => b.score - a.score || a.menuIndex - b.menuIndex)
    .slice(0, max)
    .map(({ drink }) => drink);
}
