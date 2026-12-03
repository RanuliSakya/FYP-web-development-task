"use client";

import Link from "next/link";
import { useState } from "react";
import Mascot from "./Mascot";
import OrderSummary from "./OrderSummary";
import Steps from "./Steps";
import { useCart } from "./CartContext";
import { formatLKR } from "@/lib/data";

const times = ["As soon as possible", "In 15 minutes", "In 30 minutes", "In 1 hour"];

export default function CheckoutForm() {
  const cart = useCart();
  const [form, setForm] = useState({ name: "", phone: "", visit: "dine-in", time: times[0], payment: "card", notes: "" });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(null);

  const hasPass = cart.passId !== "none";
  const visit = hasPass ? "dine-in" : form.visit;

  const update = (field) => (e) => {
    setForm((f) => ({ ...f, [field]: e.target.value }));
    setErrors((er) => ({ ...er, [field]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^0\d{9}$/.test(form.phone.replace(/[\s-]/g, ""))) next.phone = "Enter a 10-digit phone number, like 077 123 4567.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setDone({
      number: "PB-" + Math.floor(1000 + Math.random() * 9000),
      name: form.name.trim().split(" ")[0],
      total: cart.total,
      visit,
      time: form.time,
      payment: form.payment,
    });
    cart.clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done) {
    return (
      <div className="checkout-done">
        <Steps current={2} />
        <Mascot
          size={170}
          mood="excited"
          message={`Thanks, ${done.name}! Order ${done.number} is brewing. I'll be waiting by the door. 🐾`}
        />
        <div className="summary-card confirm-card">
          <h2>Order confirmed</h2>
          <dl className="confirm-list">
            <div><dt>Order number</dt><dd>{done.number}</dd></div>
            <div><dt>Total</dt><dd>{formatLKR(done.total)}</dd></div>
            <div><dt>{done.visit === "dine-in" ? "Dine in" : "Takeaway"}</dt><dd>{done.time}</dd></div>
            <div><dt>Payment</dt><dd>{done.payment === "card" ? "Card at the counter" : "Cash at the counter"}</dd></div>
          </dl>
          <p className="fine-print">Show your order number at the counter. This is a demo, so no payment has been taken.</p>
          <div className="hero-actions">
            <Link href="/purr-friends" className="btn btn-primary">Meet the cats</Link>
            <Link href="/" className="btn btn-secondary">Back to home</Link>
          </div>
        </div>
      </div>
    );
  }

  if (!cart.loaded) return <p className="muted">Loading your order…</p>;

  if (cart.isEmpty) {
    return (
      <div className="checkout-empty">
        <Mascot size={150} message="Your tray is empty! Pick a coffee first and I'll meet you back here." />
        <Link href="/order" className="btn btn-primary">Go to the menu</Link>
      </div>
    );
  }

  return (
    <>
      <Steps current={1} />
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={submit} noValidate>
          <fieldset>
            <legend>Your details</legend>
            <label className="field">
              <span>Name</span>
              <input type="text" autoComplete="name" value={form.name} onChange={update("name")} aria-invalid={!!errors.name} aria-describedby="name-error" />
              {errors.name && <small id="name-error" className="field-error">{errors.name}</small>}
            </label>
            <label className="field">
              <span>Phone number</span>
              <input type="tel" inputMode="tel" autoComplete="tel" placeholder="077 123 4567" value={form.phone} onChange={update("phone")} aria-invalid={!!errors.phone} aria-describedby="phone-error" />
              {errors.phone && <small id="phone-error" className="field-error">{errors.phone}</small>}
            </label>
          </fieldset>

          <fieldset>
            <legend>How are you joining us?</legend>
            <div className="choice-row">
              <label className={`choice ${visit === "dine-in" ? "is-selected" : ""}`}>
                <input type="radio" name="visit" value="dine-in" checked={visit === "dine-in"} onChange={update("visit")} />
                <span>🛋️ Dine in with the cats</span>
              </label>
              <label className={`choice ${visit === "takeaway" ? "is-selected" : ""} ${hasPass ? "is-disabled" : ""}`}>
                <input type="radio" name="visit" value="takeaway" checked={visit === "takeaway"} onChange={update("visit")} disabled={hasPass} />
                <span>🥡 Takeaway</span>
              </label>
            </div>
            {hasPass && <small className="muted">Your {cart.pass.name} pass includes time in the cat lounge, so this order is dine-in.</small>}
            <label className="field">
              <span>When?</span>
              <select value={form.time} onChange={update("time")}>
                {times.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </fieldset>

          <fieldset>
            <legend>Payment</legend>
            <div className="choice-row">
              <label className={`choice ${form.payment === "card" ? "is-selected" : ""}`}>
                <input type="radio" name="payment" value="card" checked={form.payment === "card"} onChange={update("payment")} />
                <span>💳 Card at the counter</span>
              </label>
              <label className={`choice ${form.payment === "cash" ? "is-selected" : ""}`}>
                <input type="radio" name="payment" value="cash" checked={form.payment === "cash"} onChange={update("payment")} />
                <span>💵 Cash at the counter</span>
              </label>
            </div>
            <label className="field">
              <span>Notes <em className="muted">(optional)</em></span>
              <textarea rows={3} placeholder="Oat milk, extra hot, or a cat you'd love to meet…" value={form.notes} onChange={update("notes")} />
            </label>
          </fieldset>

          <button type="submit" className="btn btn-primary btn-block">Place order · {formatLKR(cart.total)}</button>
          <Link href="/order" className="link-button center">← Back to the menu</Link>
        </form>

        <aside className="summary-card checkout-summary" aria-label="Order summary">
          <h3>Order summary</h3>
          <OrderSummary />
          <Link href="/order" className="link-button">Edit order</Link>
        </aside>
      </div>
    </>
  );
}
