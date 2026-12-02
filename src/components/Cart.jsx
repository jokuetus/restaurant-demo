import { cartSubtotal } from "../utils/cartQuantity";

export default function Cart({ cart, isOpen, onClose, onRemove, onChangeQuantity, onClear, onCheckout }) {
  const subtotal = cartSubtotal(cart);

  const tax = subtotal * 0.20;
  const total = subtotal + tax;

  return (
    <aside id="cart-panel" className={`cart ${isOpen ? "cart--open" : ""}`} aria-hidden={!isOpen} inert={!isOpen}>
      <div className="cart-header">
        <h2>Your Order</h2>
        <button type="button" className="cart-close-btn" aria-label="Close order panel" onClick={onClose}>✕</button>
      </div>

      {cart.length === 0 ? (
        <p className="cart-empty">No items yet.</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.id} className="cart-item">
              <span className="cart-item-emoji">{item.emoji}</span>
              <div className="cart-item-details">
                <span className="cart-item-name">{item.name}</span>
                <div className="qty-controls">
                  <button type="button" className="qty-btn" aria-label={`Diminuer la quantité de ${item.name}`} onClick={() => onChangeQuantity(item.id, -1)}>−</button>
                  <span className="cart-item-qty">x{item.quantity}</span>
                  <button type="button" className="qty-btn" aria-label={`Augmenter la quantité de ${item.name}`} onClick={() => onChangeQuantity(item.id, 1)}>+</button>
                </div>
              </div>
              <span className="cart-item-price">€{(item.price * item.quantity).toFixed(2)}</span>
              <button className="remove-btn" onClick={() => onRemove(item.id)}>✕</button>
            </li>
          ))}
        </ul>
      )}

      {cart.length > 0 && (
        <button type="button" className="clear-cart-btn" onClick={onClear}>
          Vider le panier
        </button>
      )}

      <div className="cart-totals">
        <div className="cart-totals-row">
          <span>Subtotal</span>
          <span>€{subtotal.toFixed(2)}</span>
        </div>
        <div className="cart-totals-row">
          <span>Tax (20%)</span>
          <span>€{tax.toFixed(2)}</span>
        </div>
        <div className="cart-totals-row total">
          <span>Total</span>
          <span>€{total.toFixed(2)}</span>
        </div>
      </div>

      <button
        className="checkout-btn"
        disabled={cart.length === 0}
        onClick={onCheckout}
      >
        Place Order
      </button>
    </aside>
  );
}
