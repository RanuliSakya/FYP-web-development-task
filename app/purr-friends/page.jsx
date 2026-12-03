import Link from "next/link";
import CatGallery from "@/components/CatGallery";
import Mascot from "@/components/Mascot";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: "Purr Friends · Paw Beans",
  description: "Meet the eight rescue cats who live at Paw Beans cat café.",
};

export default function PurrFriendsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="page-hero">
          <div className="container page-hero-inner">
            <div>
              <p className="eyebrow">Purr Friends</p>
              <h1 className="page-title">Meet the cats of Paw Beans</h1>
              <p className="lead">
                Eight rescue cats, eight very different personalities. Filter by mood to find your
                perfect cuddle buddy, then come and say hello.
              </p>
            </div>
            <Mascot size={150} message="These are my friends! Be gentle, and Oreo is probably asleep. 😴" />
          </div>
        </section>

        <section className="section section-tight">
          <div className="container">
            <CatGallery />
          </div>
        </section>

        <section className="section section-tint">
          <div className="container cta-band">
            <div>
              <h2>Found your favourite?</h2>
              <p className="muted">Grab a cuddle pass and we&apos;ll tell you where they&apos;re napping today.</p>
            </div>
            <div className="hero-actions">
              <Link href="/#pricing" className="btn btn-primary">See cuddle passes</Link>
              <Link href="/#order" className="btn btn-secondary">Build your order</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
