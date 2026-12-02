import { useEffect, useRef, useState } from "react";
import { getPairings } from "../utils/pairings";
import { track } from "../utils/tracking";

export default function PairingsSection({ dish, drinks, rules, cart, onAddDrink }) {
  const pairings = getPairings(dish, drinks, rules);
  const [error, setError] = useState(null);
  const [pendingId, setPendingId] = useState(null);
  const viewedFor = useRef(null);

  const hasPairings = pairings.length > 0;

  // pairing_section_viewed : une seule fois par ouverture de fiche
  useEffect(() => {
    if (!hasPairings || viewedFor.current === dish.id) return;
    viewedFor.current = dish.id;
    track("pairing_section_viewed", {
      dish_id: dish.id,
      restaurant_id: "demo-restaurant",
      pairing_count: pairings.length,
      source: "restaurant",
    });
  }, [hasPairings, dish.id, pairings.length]);

  if (!hasPairings) return null;

  async function handleAdd(drink, position) {
    setError(null);
    setPendingId(drink.id);
    try {
      await onAddDrink(drink);
      track("pairing_drink_added", {
        dish_id: dish.id,
        drink_id: drink.id,
        source: "restaurant",
        position,
      });
    } catch {
      setError("Impossible d'ajouter la boisson. Votre panier n'a pas été modifié, réessayez.");
    } finally {
      setPendingId(null);
    }
  }

  return (
    <section className="pairings" aria-label="Accords boissons">
      <h3 className="pairings-title">Accords boissons</h3>
      <ul className="pairings-list">
        {pairings.map((drink, index) => {
          const quantity = cart.find((item) => item.id === drink.id)?.quantity ?? 0;
          return (
            <li key={drink.id} className="pairing-item">
              <span className="pairing-emoji">{drink.emoji}</span>
              <div className="pairing-details">
                <span className="pairing-name">{drink.name}</span>
                <span className="pairing-desc">
                  {drink.description}
                  {drink.alcohol && " · Alcool, 18+"}
                  {quantity > 0 && <strong> · Dans le panier x{quantity}</strong>}
                </span>
                <span className="pairing-partner">Vendu par le partenaire {drink.partner}</span>
              </div>
              <span className="pairing-price">€{drink.price.toFixed(2)}</span>
              <button
                type="button"
                className="add-btn pairing-add"
                disabled={pendingId === drink.id}
                onClick={() => handleAdd(drink, index + 1)}
              >
                Ajouter
              </button>
            </li>
          );
        })}
      </ul>
      {error && <p className="pairings-error" role="alert">{error}</p>}
    </section>
  );
}
