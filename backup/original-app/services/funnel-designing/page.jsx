import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Funnel Designing Services in India | Anokha Academy",
  description: "We plan and build the full path from ad to sale, including the landing page, follow-ups and payment, so fewer leads are lost.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Funnel Designing Services in India | Anokha Academy",
    description: "We plan and build the full path from ad to sale, including the landing page, follow-ups and payment, so fewer leads are lost.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function FunnelDesigningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is the difference between a website and a funnel?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A website has many pages and many choices. A funnel has one goal, like a booking or a purchase, and guides people step by step to that goal.\"}}, {\"@type\": \"Question\", \"name\": \"Which platform do you use?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"WordPress, Webflow, Shopify or funnel tools like GoHighLevel. We choose what suits your team and budget.\"}}, {\"@type\": \"Question\", \"name\": \"How long does it take to build a funnel?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A simple lead funnel takes about 2 to 3 weeks. A webinar funnel or a funnel with many steps takes 4 to 6 weeks, including testing.\"}}]}" }} />
      <Header active="services" />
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
              <a href="/services">Services</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Funnel Designing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Sales funnels that turn "}<em>clicks into customers.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Many businesses get enough visitors but lose them on the way. We map every step from the first ad to the final sale. Then we build the pages, offers and follow-up messages that stop leads from dropping off.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=funnel-designing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Coaches and course sellers</li>
                <li>Real estate</li>
                <li>Clinics and services</li>
                <li>New product launches</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Funnel Designing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Funnel plan</h3>
                <p>We draw every step from first click to payment and agree on it with you before we build.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Offer and free gift</h3>
                <p>A first offer, free guide or free consultation that people actually want.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Funnel pages</h3>
                <p>Landing page, thank-you page, upsell page and booking page that work together.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Follow-up messages</h3>
                <p>WhatsApp, email and SMS messages that bring back leads who did not buy.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Tracking</h3>
                <p>Pixel, Google Analytics and CRM setup, so you know which ad brought which sale.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Webinar and video funnels</h3>
                <p>Sign-up page, reminders, replay and sales page for high-price offers.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="sec sec-tint process-sec">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">How it works</p>
              <h2>{"Our process, "}<em className="serif">step by step.</em></h2>
            </div>
            <div className="steps" id="steps">
              <div className="steps-line"><span id="stepsFill" /></div>
              <article className="step reveal" style={{ "--rd": "0.0s" }}>
                <span className="step-n">01</span>
                <h3>Map every step</h3>
                <p>We follow each step from first ad to sale and find where people leave.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Make the offer</h3>
                <p>We create a free gift or first offer your audience wants.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Build and connect</h3>
                <p>Pages, forms, CRM, WhatsApp and email, all connected.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Fix the weak spots</h3>
                <p>We track every step and fix the one that loses the most people first.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="container">
            <div className="track-band on-purple reveal">
              <div>
                <p className="kicker mono">What we measure</p>
                <h2>{"Numbers that matter "}<em className="serif">to your business.</em></h2>
                <p className="tb-note">You get these numbers every week in a short WhatsApp update that takes one minute to read.</p>
              </div>
              <div>
                <ul className="kpis">
                  <li className="kpi"><span className="kpi-dot" />Sign-up rate</li>
                  <li className="kpi"><span className="kpi-dot" />Cost per lead</li>
                  <li className="kpi"><span className="kpi-dot" />Leads that become sales</li>
                  <li className="kpi"><span className="kpi-dot" />Sales per visitor</li>
                </ul>
                <ul className="promise">
                  <li>Monthly plans, no long contract</li>
                  <li>You own every account, page and creative</li>
                  <li>One person to talk to, on WhatsApp</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section className="sec faq">
          <div className="container faq-inner">
            <div className="sec-head reveal">
              <p className="kicker mono">FAQ</p>
              <h2>{"Funnel Designing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  What is the difference between a website and a funnel?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      A website has many pages and many choices. A funnel has one goal, like a booking or a purchase, and guides people step by step to that goal.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Which platform do you use?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>WordPress, Webflow, Shopify or funnel tools like GoHighLevel. We choose what suits your team and budget.</p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How long does it take to build a funnel?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      A simple lead funnel takes about 2 to 3 weeks. A webinar funnel or a funnel with many steps takes 4 to 6 weeks, including testing.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec sec-tint">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">Works well with</p>
              <h2>{"Services that "}<em className="serif">work well together.</em></h2>
            </div>
            <div className="svc-grid">
              <a href="/services/landing-page-designing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                  </svg>
                </span>
                <h3>Landing Page Designing</h3>
                <p>Fast, mobile-friendly landing pages with one clear goal. Made to turn ad visitors into leads and sales.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/marketing-automation" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                  </svg>
                </span>
                <h3>Marketing Automation</h3>
                <p>CRM setup and automatic follow-ups on WhatsApp, email and SMS, so you reply to every lead on time.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/performance-marketing" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                </span>
                <h3>Performance Marketing</h3>
                <p>Facebook, Instagram, Google, YouTube and LinkedIn ads, managed for one goal: more leads and sales.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
            </div>
          </div>
        </section>
        <section className="sec sec-cta">
          <div className="container">
            <div className="cta-band on-purple reveal">
              <div className="ct-glow" aria-hidden="true" />
              <div>
                <h2>{"Ready to start with "}<em className="serif">Funnel Designing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=funnel-designing" className="btn btn-white magnetic">
                  {"Get a free growth audit "}
                  <i className="arr">→</i>
                </a>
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
