import CheckoutForm from "@/components/CheckoutForm";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: "Checkout · Paw Beans",
};

export default function CheckoutPage() {
  return (
    <>
      <SiteHeader />
      <main className="section section-tight page-shell">
        <div className="container">
          <p className="eyebrow">Checkout</p>
          <h1 className="page-title">Almost there</h1>
          <CheckoutForm />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
