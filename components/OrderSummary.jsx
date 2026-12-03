"use client";

import { useCart } from "./CartContext";
import { formatLKR } from "@/lib/data";

export default function OrderSummary() {
  const cart = useCart();

  return (
    <>
      {cart.isEmpty ? (
        <p className="muted">Nothing here yet.</p>
      ) : (
        <ul className="summary-lines">
          {cart.lines.map((l) => (
            <li key={l.id}>
              <span>{l.qty} × {l.name}</span>
              <span>{formatLKR(l.price * l.qty)}</span>
            </li>
          ))}
          {cart.pass.price > 0 && (
            <li>
              <span>{cart.pass.name} pass</span>
              <span>{formatLKR(cart.pass.price)}</span>
            </li>
          )}
        </ul>
      )}
      <div className="summary-total">
        <span>Total</span>
        <strong>{formatLKR(cart.total)}</strong>
      </div>
    </>
  );
}
