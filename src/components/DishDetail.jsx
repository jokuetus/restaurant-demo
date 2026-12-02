import { useEffect } from "react";
import PairingsSection from "./PairingsSection";
import Sommelier from "./Sommelier";
import { cartItemCount } from "../utils/cartQuantity";

export default function DishDetail({ dish, drinks, rules, cart, onAddDish, onAddDrink, onClose, onViewCart }) {
  const cartCount = cartItemCount(cart);

  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div className="dish-detail-backdrop" onClick={onClose}>
      <div
        className="dish-detail"
        role="dialog"
        aria-modal="true"
        aria-label={dish.name}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="dish-detail-close" aria-label="Fermer" onClick={onClose}>✕</button>
        <div className="dish-detail-head">
          <span className="dish-detail-emoji">{dish.emoji}</span>
          <div>
            <h2>{dish.name}</h2>
            <p>{dish.description}</p>
            <span className="dish-price">€{dish.price.toFixed(2)}</span>
          </div>
        </div>
        <div className="dish-detail-actions">
          <button type="button" className="add-btn" onClick={() => onAddDish(dish)}>
            Add to cart
          </button>
          <button type="button" className="view-cart-btn" onClick={onViewCart}>
            🛒 Voir le panier{cartCount > 0 && ` (${cartCount})`}
          </button>
        </div>
        <PairingsSection
          key={dish.id}
          dish={dish}
          drinks={drinks}
          rules={rules}
          cart={cart}
          onAddDrink={onAddDrink}
        />
        {dish.tags && (
          <Sommelier key={`s-${dish.id}`} dish={dish} drinks={drinks} rules={rules} cart={cart} onAddDrink={onAddDrink} />
        )}
      </div>
    </div>
  );
}
