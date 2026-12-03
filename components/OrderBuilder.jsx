"use client";

import { useEffect, useState } from "react";
import Mascot from "./Mascot";
import { formatLKR, menu, passes } from "@/lib/data";

function mascotLine(itemCount, passId, total) {
  if (itemCount === 0 && passId === "none") return "Your tray is empty… I'm judging you a little. Add something tasty!";
  if (itemCount === 0) return "Cuddles first? I respect that. Grab a drink too!";
  if (total >= 5000) return "Big order! I'm saving you the sunniest spot by the window.";
  if (passId === "none") return "Smells purr-fect! Add a cuddle pass so I can sit on you.";
  return "Coffee and cuddles, now that's my kind of human.";
}

export default function OrderBuilder() {
  const [qty, setQty] = useState({});
  const [passId, setPassId] = useState("none");
  const [placed, setPlaced] = useState(null);

  // Pricing cards send a "select pass" event so their buttons fill in this form.
  useEffect(() => {
    const onSelect = (e) => {
      setPassId(e.detail);
      setPlaced(null);
    };
    window.addEventListener("pawbeans:select-pass", onSelect);
    return () => window.removeEventListener("pawbeans:select-pass", onSelect);
  }, []);

  const change = (id, delta) => {
    setPlaced(null);
    setQty((q) => {
      const next = Math.max(0, Math.min(9, (q[id] || 0) + delta));
      return { ...q, [id]: next };
    });
  };

  const pass = passes.find((p) => p.id === passId);
  const lines = menu.filter((m) => qty[m.id] > 0);
  const itemCount = lines.reduce((n, m) => n + qty[m.id], 0);
  const itemsTotal = lines.reduce((sum, m) => sum + m.price * qty[m.id], 0);
  const total = itemsTotal + pass.price;
  const isEmpty = itemCount === 0 && passId === "none";

  const placeOrder = () => {
    if (isEmpty) return;
    setPlaced("PB-" + Math.floor(1000 + Math.random() * 9000));
  };

  const reset = () => {
    setQty({});
    setPassId("none");
    setPlaced(null);
  };

  const message = placed
    ? `Order ${placed} is brewing! Show this number at the counter and I'll come say hi. 🐾`
    : mascotLine(itemCount, passId, total);

  return (
    <div className="builder">
      <div className="builder-menu">
        <h3>1. Pick your drinks and treats</h3>
        <ul className="menu-list">
          {menu.map((m) => (
            <li key={m.id} className={`menu-item ${qty[m.id] ? "is-selected" : ""}`}>
              <span className="menu-emoji" aria-hidden="true">{m.emoji}</span>
              <div className="menu-text">
                <strong>{m.name}</strong>
                <span>{m.note}</span>
                <span className="menu-price">{formatLKR(m.price)}</span>
              </div>
              <div className="stepper">
                <button type="button" onClick={() => change(m.id, -1)} disabled={!qty[m.id]} aria-label={`Remove one ${m.name}`}>−</button>
                <span aria-live="polite">{qty[m.id] || 0}</span>
                <button type="button" onClick={() => change(m.id, 1)} aria-label={`Add one ${m.name}`}>+</button>
              </div>
            </li>
          ))}
        </ul>

        <h3>2. Add a cuddle pass</h3>
        <div className="pass-options" role="radiogroup" aria-label="Cuddle pass">
          {passes.map((p) => (
            <label key={p.id} className={`pass-option ${passId === p.id ? "is-selected" : ""}`}>
              <input
                type="radio"
                name="pass"
                value={p.id}
                checked={passId === p.id}
                onChange={() => {
                  setPassId(p.id);
                  setPlaced(null);
                }}
              />
              <span className="pass-name">{p.name}</span>
              <span className="pass-meta">{p.price ? formatLKR(p.price) : "Free"} · {p.short}</span>
            </label>
          ))}
        </div>
      </div>

      <aside className="builder-summary" aria-label="Your order">
        <Mascot message={message} size={120} mood={placed || total >= 5000 ? "excited" : "happy"} />
        <div className="summary-card">
          <h3>Your order</h3>
          {isEmpty ? (
            <p className="muted">Nothing here yet.</p>
          ) : (
            <ul className="summary-lines">
              {lines.map((m) => (
                <li key={m.id}>
                  <span>{qty[m.id]} × {m.name}</span>
                  <span>{formatLKR(m.price * qty[m.id])}</span>
                </li>
              ))}
              {pass.price > 0 && (
                <li>
                  <span>{pass.name} pass</span>
                  <span>{formatLKR(pass.price)}</span>
                </li>
              )}
            </ul>
          )}
          <div className="summary-total">
            <span>Total</span>
            <strong>{formatLKR(total)}</strong>
          </div>
          {placed ? (
            <button type="button" className="btn btn-secondary btn-block" onClick={reset}>Start a new order</button>
          ) : (
            <button type="button" className="btn btn-primary btn-block" onClick={placeOrder} disabled={isEmpty}>
              Place order
            </button>
          )}
          <p className="fine-print">Demo order: pay at the counter when you arrive.</p>
        </div>
      </aside>
    </div>
  );
}
