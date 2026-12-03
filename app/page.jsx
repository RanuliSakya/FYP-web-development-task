import Mascot from "@/components/Mascot";
import OrderBuilder from "@/components/OrderBuilder";
import PassButton from "@/components/PassButton";
import { features, formatLKR, passes, prompts } from "@/lib/data";

export default function Home() {
  const tiers = passes.filter((p) => p.id !== "none");

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="logo" aria-label="Paw Beans home">
            <span aria-hidden="true">🐾</span> Paw Beans
          </a>
          <nav className="nav" aria-label="Main">
            <a href="#features">Why us</a>
            <a href="#order">Menu</a>
            <a href="#pricing">Pricing</a>
            <a href="#built">How we built this</a>
          </nav>
          <a href="#order" className="btn btn-primary btn-small">Order now</a>
        </div>
      </header>

      <main id="top">
        {/* 1. Name, tagline, button + 2. mascot speaks */}
        <section className="hero">
          <div className="container hero-inner">
            <div className="hero-copy">
              <p className="eyebrow">Cat café · Colombo</p>
              <h1>Paw Beans</h1>
              <p className="tagline">Fresh coffee. Warm laps. Happy purrs.</p>
              <p className="lead">
                Sip hand-brewed Sri Lankan coffee while one of our rescue cats curls up beside you.
                Order ahead, pick a cuddle pass, and we&apos;ll have your seat ready.
              </p>
              <div className="hero-actions">
                <a href="#order" className="btn btn-primary">Build your order</a>
                <a href="#pricing" className="btn btn-secondary">See cuddle passes</a>
              </div>
            </div>
            <div className="hero-mascot">
              <Mascot
                size={220}
                message="Hi, I'm Mocha, head of cuddles at Paw Beans! Pull up a chair, I've kept it warm for you. ☕"
              />
            </div>
          </div>
        </section>

        {/* 3. Three features */}
        <section id="features" className="section">
          <div className="container">
            <p className="eyebrow">Why Paw Beans</p>
            <h2>More than a coffee break</h2>
            <div className="feature-grid">
              {features.map((f) => (
                <article key={f.title} className="feature-card">
                  <span className="feature-icon" aria-hidden="true">{f.icon}</span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Interactive element */}
        <section id="order" className="section section-tint">
          <div className="container">
            <p className="eyebrow">Order ahead</p>
            <h2>Build your Paw Beans order</h2>
            <p className="section-lead">Tap + to add items. Mocha keeps an eye on your total.</p>
            <OrderBuilder />
          </div>
        </section>

        {/* 5. Pricing in LKR */}
        <section id="pricing" className="section">
          <div className="container">
            <p className="eyebrow">Cuddle passes</p>
            <h2>Pick how long you&apos;d like to stay</h2>
            <div className="pricing-grid">
              {tiers.map((t) => (
                <article key={t.id} className={`price-card ${t.popular ? "is-popular" : ""}`}>
                  {t.popular && <span className="badge">Most popular</span>}
                  <h3>{t.name}</h3>
                  <p className="price">
                    {formatLKR(t.price)}
                    <span>{t.id === "whisker-club" ? " / month" : " / visit"}</span>
                  </p>
                  <ul>
                    {t.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <PassButton passId={t.id} className={`btn btn-block ${t.popular ? "btn-primary" : "btn-secondary"}`}>
                    Choose {t.name}
                  </PassButton>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6. How we built this */}
        <section id="built" className="section section-dark">
          <div className="container">
            <p className="eyebrow">How we built this</p>
            <h2>Made with an AI agent</h2>
            <div className="built-grid">
              <div className="agent-card">
                <h3>Our AI agent</h3>
                <p>
                  <strong>Claude</strong> by Anthropic, working in the Claude app with GitHub connected.
                  It read the task slide, asked a few questions, wrote this Next.js site and pushed it to GitHub.
                  Vercel then put it live.
                </p>
              </div>
              <ol className="prompt-list">
                {prompts.map((p, i) => (
                  <li key={p.label}>
                    <span className="prompt-label">Prompt {i + 1} · {p.label}</span>
                    <blockquote>&ldquo;{p.text}&rdquo;</blockquote>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Footer */}
      <footer className="site-footer">
        <div className="container footer-inner">
          <p className="logo"><span aria-hidden="true">🐾</span> Paw Beans</p>
          <p>
            Made by <strong>Ranuli Sakya</strong> · Built in 15 minutes with AI
          </p>
        </div>
      </footer>
    </>
  );
}
