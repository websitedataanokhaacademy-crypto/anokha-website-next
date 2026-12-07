import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Anokha Academy | Digital Marketing Agency in India",
  description: "Anokha Academy is a digital marketing agency in India. A small team judged only by leads, sales and cost per result. Book a free growth audit.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "About Anokha Academy | Digital Marketing Agency in India",
    description: "Anokha Academy is a digital marketing agency in India. A small team judged only by leads, sales and cost per result. Book a free growth audit.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function AboutPage() {
  return (
    <>
      <Header active="about" />
      <main id="top">
        <section className="page-hero">
          {" "}
          <div className="hero-bg" aria-hidden="true">
            <div className="grid-lines" />
            <div className="blob b1" />
          </div>
          {" "}
          <div className="container">
            <nav className="crumbs load-in" aria-label="Breadcrumb">
              <a href="/">Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>About us</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"A small team that treats your budget "}
              <em>like its own.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Anokha Academy is a digital marketing agency. We help businesses get more leads and sales with ads, SEO, content, funnels and automation. One team does it all.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact" className="btn btn-primary magnetic">{"Work with us "}<i className="arr">→</i></a>
              <a href="/work" className="btn btn-ghost magnetic">See our work</a>
            </div>
          </div>
        </section>
        {" "}
        {/* Story: replace with your real founding story */}
        {" "}
        <section className="sec">
          <div className="container split-2">
            <div className="reveal">
              <p className="kicker mono">Our story</p>
              <h2>{"Built for business owners "}<em className="serif">tired of vague reports.</em></h2>
            </div>
            <div className="prose reveal" style={{ "--rd": ".1s" }}>
              <p>
                Anokha Academy started because of one common problem. Business owners paid agencies every month and got reports full of "reach" and "impressions". Nobody told them how many leads or sales they got.
              </p>
              <p>
                {"So we built a different kind of agency. "}
                <strong>A small team that is judged only by the numbers that matter to your business.</strong>
                {" The people who make your ads also run them, and you can message them on WhatsApp."}
              </p>
              <p>
                {"Today we work with clinics, coaching institutes, D2C brands, real estate developers and B2B companies. Next, we're opening "}
                <a className="link" href="/academy">offline classes</a>
                , where we will teach the same methods we use every day.
              </p>
            </div>
          </div>
        </section>
        <section className="stats container" aria-label="Anokha Academy in numbers">
          <div className="stat reveal">
            <b><span data-count="4.2" data-decimals="1" data-prefix="₹">0</span><sup>Cr+</sup></b>
            <p>{"ad spend managed across Meta, Google & YouTube"}</p>
          </div>
          <div className="stat reveal" style={{ "--rd": ".08s" }}>
            <b><span data-count="120">0</span><sup>+</sup></b>
            <p>brands, from local clinics to D2C labels</p>
          </div>
          <div className="stat reveal" style={{ "--rd": ".16s" }}>
            <b><span data-count="3.8" data-decimals="1">0</span><sup>x</sup></b>
            <p>average return on ad spend for ecommerce clients</p>
          </div>
          <div className="stat reveal" style={{ "--rd": ".24s" }}>
            <b><span data-count="48">0</span><sup>hrs</sup></b>
            <p>average time from free audit to live campaigns</p>
          </div>
        </section>
        <section className="sec">
          <div className="container mv-grid">
            <article className="mv on-purple reveal">
              <p className="kicker mono">Mission</p>
              <h3>Help every client grow, and show the results honestly with real numbers.</h3>
            </article>
            <article className="mv reveal" style={{ "--rd": ".08s" }}>
              <p className="kicker mono">Vision</p>
              <h3>Become India's most trusted growth partner and train the next generation of marketers.</h3>
            </article>
          </div>
        </section>
        <section className="sec sec-tint">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">What we believe</p>
              <h2>{"Six things we "}<em className="serif">never compromise on.</em></h2>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Numbers first</h3>
                <p>We report leads, sales and cost per result. Likes and reach alone don't pay your bills.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Plain language</h3>
                <p>No jargon. We explain what we're doing and why, in English or Hindi.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>You own everything</h3>
                <p>Ad accounts, pixels, pages and creatives are always in your name.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>No lock-in</h3>
                <p>Monthly plans. If we don't deliver, you can leave any time.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Test, don't guess</h3>
                <p>Every week we test new ads, offers and audiences. The numbers decide what stays.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Learn and teach</h3>
                <p>We share what we learn with our clients. Soon we will teach it in our offline academy too.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">Who you'll work with</p>
                <h2>{"Specialists, "}<em className="serif">not generalists.</em></h2>
              </div>
              <p className="sec-note">Every client gets a small team of experts, and one person who looks after the account.</p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <h3>Strategists</h3>
                <p>They plan your channels, budget and targets, and they own the results.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <h3>Performance marketers</h3>
                <p>They run and improve your Meta, Google, YouTube and LinkedIn ads every day.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <h3>{"Content & design team"}</h3>
                <p>They write, shoot, edit and design the creatives for your ads and pages.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <h3>{"SEO & AI search specialists"}</h3>
                <p>They help you show up on Google, ChatGPT, Gemini and other AI tools.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <h3>Automation engineers</h3>
                <p>They connect your CRM, WhatsApp, email and AI tools, so no lead is missed.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <h3>Your account manager</h3>
                <p>One person you can message on WhatsApp, who keeps the work moving.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="sec sec-tint">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">What we do</p>
              <h2>{"Four ways we "}<em className="serif">grow your business.</em></h2>
            </div>
            <div className="svc-grid svc-grid-4">
              <a href="/services#growth" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3.5 8h17v11.5h-17z M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8 M3.5 13h17 M11 13v2h2v-2" />
                  </svg>
                </span>
                <h3>{"Strategy & Growth"}</h3>
                <p>Business advice, ads and Google Maps listings that bring leads and sales.</p>
                <span className="more">{"4 services "}<i>→</i></span>
              </a>
              <a href="/services#search" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                  </svg>
                </span>
                <h3>{"Search & AI Visibility"}</h3>
                <p>Get found on Google. Get recommended by ChatGPT, Gemini and other AI tools.</p>
                <span className="more">{"3 services "}<i>→</i></span>
              </a>
              <a href="/services#funnels" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                </span>
                <h3>{"Funnels & Automation"}</h3>
                <p>Pages, funnels and tools that turn visitors into customers on their own.</p>
                <span className="more">{"4 services "}<i>→</i></span>
              </a>
              <a href="/services#content" className="svc-card reveal" style={{ "--rd": "0.18s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" /></svg>
                </span>
                <h3>{"Content & Engagement"}</h3>
                <p>Content and messages that build trust and bring customers back.</p>
                <span className="more">{"3 services "}<i>→</i></span>
              </a>
            </div>
          </div>
        </section>
        <section className="sec sec-cta">
          <div className="container">
            <div className="cta-band on-purple reveal">
              <div className="ct-glow" aria-hidden="true" />
              <div>
                <h2>{"Let's make your brand "}<em className="serif">anokha.</em></h2>
                <p>Book a free 30-minute growth audit. You get honest advice, not a sales pitch.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact" className="btn btn-white magnetic">{"Get a free growth audit "}<i className="arr">→</i></a>
                <a href="/contact" data-wa="" className="btn btn-outline-white magnetic">WhatsApp us</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
