"use client";

export default function PassButton({ passId, children, className }) {
  const choose = () => {
    window.dispatchEvent(new CustomEvent("pawbeans:select-pass", { detail: passId }));
    document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <button type="button" className={className} onClick={choose}>
      {children}
    </button>
  );
}
