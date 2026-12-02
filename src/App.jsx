import { useState, useEffect } from "react";
import { dishes, drinks, pairingRules, deliveryInfo } from "./data";
import Menu from "./components/Menu";
import Cart from "./components/Cart";
import PaymentModal from "./components/PaymentModal";
import DishDetail from "./components/DishDetail";
import { addToCart as addItem, cartItemCount, changeQuantity } from "./utils/cartQuantity";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showPayment, setShowPayment] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [openDish, setOpenDish] = useState(null);

  useEffect(() => {
    if (!cartOpen) return;
    const onKeyDown = (e) => { if (e.key === "Escape") setCartOpen(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen]);

  function addToCart(dish) {
    setCart((current) => addItem(current, dish));
  }

  // Ajout d'une boisson suggérée. Ajouter ?pairingError=1 à l'URL pour simuler
  // une erreur réseau (le panier reste alors inchangé).
  async function addPairedDrink(drink) {
    if (new URLSearchParams(window.location.search).has("pairingError")) {
      throw new Error("network");
    }
    setCart((current) => addItem(current, drink));
  }

  function removeFromCart(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  const cartCount = cartItemCount(cart);

  return (
    <div className="app">
      <header className="app-header">
        <div style={{display:"flex",alignItems:"center",gap:"12px"}}>
          <img src={`${import.meta.env.BASE_URL}deliveroo-logo.png`} alt="Deliveroo" height="36" />
          <h1>roo<span style={{color:"#1a271f"}}>food</span></h1>
          <span className="delivery-eta">
            <span className="eta-dot" />
            <span className="eta-icon">🛵</span>
            Delivery in {deliveryInfo.etaMin}–{deliveryInfo.etaMax} min
          </span>
        </div>
        <button
          type="button"
          className="cart-badge-wrapper"
          aria-label="Your order"
          aria-expanded={cartOpen}
          aria-controls="cart-panel"
          onClick={() => setCartOpen((open) => !open)}
        >
          <span className="cart-icon">🛒</span>
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </header>

      <main className="app-main">
        <Menu
          dishes={dishes}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onAddToCart={addToCart}
          onOpenDish={setOpenDish}
        />
      </main>
      <div
        className={`cart-backdrop ${cartOpen ? "cart-backdrop--visible" : ""}`}
        aria-hidden="true"
        onClick={() => setCartOpen(false)}
      />
      <Cart
        cart={cart}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onRemove={removeFromCart}
        onChangeQuantity={(id, delta) => setCart((current) => changeQuantity(current, id, delta))}
        onClear={() => setCart([])}
        onCheckout={() => { setCartOpen(false); setShowPayment(true); }}
      />
      {openDish && (
        <DishDetail
          dish={openDish}
          drinks={drinks}
          rules={pairingRules}
          cart={cart}
          onAddDish={addToCart}
          onAddDrink={addPairedDrink}
          onClose={() => setOpenDish(null)}
          onViewCart={() => { setOpenDish(null); setCartOpen(true); }}
        />
      )}
      {showPayment && (
        <PaymentModal
          cart={cart}
          onClose={() => setShowPayment(false)}
          onSuccess={() => { setCart([]); setShowPayment(false); }}
        />
      )}
    </div>
  );
}
