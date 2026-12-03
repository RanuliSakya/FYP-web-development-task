"use client";

import { useRouter } from "next/navigation";
import Mascot from "./Mascot";
import OrderSummary from "./OrderSummary";
import { useCart } from "./CartContext";
import { formatLKR, menu, passes } from "@/lib/data";

function mascotLine(cart) {
  if (cart.isEmpty) return "Your tray is empty… I'm judging you a little. Add something tasty!";
  if (cart.itemCount === 0) return "Cuddles first? I respect that. Grab a drink too!";
  if (cart.total >= 5000) return "Big order! I'm saving you the sunniest spot by the window.";
  if (cart.passId === "none") return "Smells purr-fect! Add a cuddle pass so I can sit on you.";
  return "Coffee and cuddles, now that's my kind of human.";
}

export default function OrderBuilder() {
  const cart = useCart();
  const router = useRouter();

  return (
    <div className="builder">
      <div className="builder-menu">
        <h3>1. Pick your drinks and treats</h3>
        <ul className="menu-list">
          {menu.map((m) => {
            const count = cart.qty[m.id] || 0;
            return (
              <li key={m.id} className={`menu-item ${count ? "is-selected" : ""}`}>
                <span className="menu-emoji" aria-hidden="true">{m.emoji}</span>
                <div className="menu-text">
                  <strong>{m.name}</strong>
                  <span>{m.note}</span>
                  <span className="menu-price">{formatLKR(m.price)}</span>
                </div>
                <div className="stepper">
                  <button type="button" onClick={() => cart.change(m.id, -1)} disabled={!count} aria-label={`Remove one ${m.name}`}>−</button>
                  <span aria-live="polite">{count}</span>
                  <button type="button" onClick={() => cart.change(m.id, 1)} aria-label={`Add one ${m.name}`}>+</button>
                </div>
              </li>
            );
          })}
        </ul>

        <h3>2. Add a cuddle pass</h3>
        <div className="pass-options" role="radiogroup" aria-label="Cuddle pass">
          {passes.map((p) => (
            <label key={p.id} className={`pass-option ${cart.passId === p.id ? "is-selected" : ""}`}>
              <input
                type="radio"
                name="pass"
                value={p.id}
                checked={cart.passId === p.id}
                onChange={() => cart.setPassId(p.id)}
              />
              <span className="pass-name">{p.name}</span>
              <span className="pass-meta">{p.price ? formatLKR(p.price) : "Free"} · {p.short}</span>
            </label>
          ))}
        </div>
      </div>

      <aside className="builder-summary" aria-label="Your order">
        <Mascot message={mascotLine(cart)} size={120} mood={cart.total >= 5000 ? "excited" : "happy"} />
        <div className="summary-card">
          <h3>Your order</h3>
          <OrderSummary />
          <button
            type="button"
            className="btn btn-primary btn-block"
            onClick={() => router.push("/checkout")}
            disabled={cart.isEmpty}
          >
            Go to checkout →
          </button>
          {!cart.isEmpty && (
            <button type="button" className="link-button" onClick={cart.clear}>Clear order</button>
          )}
        </div>
      </aside>
    </div>
  );
}
