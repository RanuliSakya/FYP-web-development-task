import OrderBuilder from "@/components/OrderBuilder";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Steps from "@/components/Steps";

export const metadata = {
  title: "Order coffee · Paw Beans",
  description: "Order coffee, treats and a cuddle pass at Paw Beans cat café.",
};

export default function OrderPage() {
  return (
    <>
      <SiteHeader />
      <main className="section section-tight page-shell section-tint">
        <div className="container">
          <p className="eyebrow">Order ahead</p>
          <h1 className="page-title">Build your Paw Beans order</h1>
          <p className="section-lead">Tap + to add items, pick a cuddle pass, then head to checkout. Mocha keeps an eye on your total.</p>
          <Steps current={0} />
          <OrderBuilder />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
