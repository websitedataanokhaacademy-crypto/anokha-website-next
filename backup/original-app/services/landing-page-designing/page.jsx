import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Landing Page Designing Services in India | Anokha Academy",
  description: "Fast, mobile-friendly landing pages with one clear goal. Made to turn ad visitors into leads and sales.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Landing Page Designing Services in India | Anokha Academy",
    description: "Fast, mobile-friendly landing pages with one clear goal. Made to turn ad visitors into leads and sales.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function LandingPageDesigningPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How is a landing page different from a website?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"A website is for all visitors and has many pages. A landing page is made for one ad campaign, one type of customer and one action. That is why it gets more leads.\"}}, {\"@type\": \"Question\", \"name\": \"Do you write the text too?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. The words on the page matter more than the design, so our team writes them based on your offer and your customers.\"}}, {\"@type\": \"Question\", \"name\": \"Can I edit the page later?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We build on WordPress, Webflow or Shopify, so your team can change text and images without a developer.\"}}]}" }} />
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
              <span aria-current="page">Landing Page Designing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"Landing pages that make your "}
              <em>ad money work harder.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              If your ads send people to your home page, you lose money. We design fast landing pages with one goal, clear words and real proof. More visitors fill the form or call you.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=landing-page-designing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Businesses running ads</li>
                <li>Product launches</li>
                <li>Events and webinars</li>
                <li>Lead generation</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Landing Page Designing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Sales copy</h3>
                <p>Headlines and text written around your customer's problems and questions.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Mobile-first design</h3>
                <p>Most visitors use a phone, so we design for the phone first.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Fast loading</h3>
                <p>Light pages that open quickly, even on slow mobile internet.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Form, WhatsApp and call buttons</h3>
                <p>Every way to contact you is one tap away.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Tracking setup</h3>
                <p>Meta Pixel, Google Analytics and Conversions API, so every lead is counted.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>A/B testing</h3>
                <p>We test different headlines and layouts to find the one that gets more leads.</p>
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
                <h3>Understand the goal</h3>
                <p>Your offer, your customer, your competitors and the one action the page must get.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Plan and write</h3>
                <p>We plan the sections and write the words first: headline, proof, answers and button.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Design and build</h3>
                <p>Mobile-first design, fast pages and tracking from day one.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Launch and test</h3>
                <p>We test headlines and offers against each other and keep the winner.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Conversion rate</li>
                  <li className="kpi"><span className="kpi-dot" />Page speed</li>
                  <li className="kpi"><span className="kpi-dot" />Bounce rate</li>
                  <li className="kpi"><span className="kpi-dot" />Cost per lead</li>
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
              <h2>{"Landing Page Designing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  How is a landing page different from a website?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      A website is for all visitors and has many pages. A landing page is made for one ad campaign, one type of customer and one action. That is why it gets more leads.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do you write the text too?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Yes. The words on the page matter more than the design, so our team writes them based on your offer and your customers.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Can I edit the page later?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>Yes. We build on WordPress, Webflow or Shopify, so your team can change text and images without a developer.</p>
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
              <a href="/services/funnel-designing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                </span>
                <h3>Funnel Designing</h3>
                <p>
                  We plan and build the full path from ad to sale, including the landing page, follow-ups and payment, so fewer leads are lost.
                </p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/performance-marketing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                </span>
                <h3>Performance Marketing</h3>
                <p>Facebook, Instagram, Google, YouTube and LinkedIn ads, managed for one goal: more leads and sales.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/seo-services" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                  </svg>
                </span>
                <h3>SEO Services</h3>
                <p>Technical SEO, on-page SEO, local SEO, content and backlinks that bring free visitors from Google.</p>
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
                <h2>{"Ready to start with "}<em className="serif">Landing Page Designing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=landing-page-designing" className="btn btn-white magnetic">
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
