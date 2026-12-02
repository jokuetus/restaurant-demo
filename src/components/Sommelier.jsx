import { useState } from "react";
import { demoReply } from "../utils/sommelierDemo";

const MAX_TURNS = 12;
const IDEAS = ["Quelque chose sans alcool ?", "Une idée qui change ?", "Le moins cher qui marche ?"];

export default function Sommelier({ dish, drinks, rules, cart, onAddDrink }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState(null);

  const full = messages.length >= MAX_TURNS;

  function send(text) {
    const content = text.trim();
    if (!content || full) return;
    const { reply, drinkIds } = demoReply(content, dish, drinks, rules);
    setMessages([...messages, { role: "user", content }, { role: "assistant", content: reply, drinkIds }]);
    setInput("");
    setError(null);
  }

  async function addDrink(drink) {
    setError(null);
    try {
      await onAddDrink(drink);
    } catch {
      setError("Impossible d'ajouter la boisson. Votre panier n'a pas été modifié, réessayez.");
    }
  }

  if (!open) {
    return (
      <button type="button" className="view-cart-btn sommelier-open" onClick={() => setOpen(true)}>
        💬 Demander au sommelier
      </button>
    );
  }

  return (
    <section className="sommelier" aria-label="Sommelier">
      <h3 className="pairings-title">Votre sommelier (démo)</h3>
      <p className="sommelier-note">Mode démo : réponses préécrites, sans IA. L'alcool est réservé aux 18 ans et plus.</p>

      <div className="sommelier-log" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={`sommelier-msg sommelier-msg--${m.role}`}>
            <p>{m.content}</p>
            {m.drinkIds?.map((id) => {
              const drink = drinks.find((d) => d.id === id);
              if (!drink) return null;
              const quantity = cart.find((item) => item.id === id)?.quantity ?? 0;
              return (
                <div key={id} className="sommelier-drink">
                  <span>
                    {drink.emoji} {drink.name} · €{drink.price.toFixed(2)}
                    <span className="pairing-partner"> Vendu par le partenaire {drink.partner}</span>
                    {quantity > 0 && <span className="sommelier-note">Dans le panier x{quantity}</span>}
                  </span>
                  <button type="button" className="add-btn pairing-add" onClick={() => addDrink(drink)}>
                    Ajouter
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {messages.length === 0 && (
        <div className="sommelier-ideas">
          {IDEAS.map((idea) => (
            <button key={idea} type="button" className="filter-btn" onClick={() => send(idea)}>{idea}</button>
          ))}
        </div>
      )}

      {error && <p className="pairings-error" role="alert">{error}</p>}

      {full ? (
        <p className="sommelier-note">Conversation terminée. Rouvrez la fiche pour recommencer.</p>
      ) : (
        <form className="sommelier-form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={600}
            placeholder="Posez votre question…"
            aria-label="Votre question au sommelier"
          />
          <button type="submit" className="add-btn" disabled={!input.trim()}>Envoyer</button>
        </form>
      )}
    </section>
  );
}
