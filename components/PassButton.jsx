"use client";

import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";

export default function PassButton({ passId, children, className }) {
  const cart = useCart();
  const router = useRouter();

  const choose = () => {
    cart.setPassId(passId);
    router.push("/order");
  };

  return (
    <button type="button" className={className} onClick={choose}>
      {children}
    </button>
  );
}
