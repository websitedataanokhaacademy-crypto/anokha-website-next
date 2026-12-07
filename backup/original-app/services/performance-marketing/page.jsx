import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Performance Marketing Services in India | Anokha Academy",
  description: "Facebook, Instagram, Google, YouTube and LinkedIn ads, managed for one goal: more leads and sales.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Performance Marketing Services in India | Anokha Academy",
    description: "Facebook, Instagram, Google, YouTube and LinkedIn ads, managed for one goal: more leads and sales.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function PerformanceMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is the minimum ad budget to start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For most local businesses, ₹15,000 to ₹20,000 per month for ads is a good start. If your budget is too small for your goal, we will tell you in the audit.\"}}, {\"@type\": \"Question\", \"name\": \"How soon will I see results?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Leads usually start in the first 7 to 10 days. Results become steady after 4 to 6 weeks of testing. Then we start increasing the budget.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the ad accounts?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do, 100%. Ad accounts, pixels, pages and creatives stay in your name. If you leave, you take everything with you.\"}}]}" }} />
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
              <span aria-current="page">Performance Marketing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Performance marketing "}<em>judged by results.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              We plan, run and improve your ads on Meta, Google, YouTube and LinkedIn. Every week we report leads, sales and cost per result. We don't hide behind reach and impressions.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=performance-marketing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Lead generation</li>
                <li>Online stores</li>
                <li>Local businesses</li>
                <li>B2B companies</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Performance Marketing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Meta ads</h3>
                <p>Facebook and Instagram ads with creatives that make people stop scrolling.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Google ads</h3>
                <p>Search, Performance Max and Display ads that show when people are ready to buy.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>YouTube ads</h3>
                <p>Low-cost video ads for brand recall, then ads for the people who watched.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>LinkedIn ads</h3>
                <p>Reach business owners and decision makers with lead forms.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Creative testing</h3>
                <p>New hooks, formats and offers tested every week.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Tracking and reports</h3>
                <p>Pixel, Conversions API, Google Analytics and a weekly report on WhatsApp.</p>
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
                <h3>Free audit</h3>
                <p>A 30-minute call. We check your ads, website and numbers and show you where you are losing money.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Plan</h3>
                <p>Which channels, what budget, which creatives, and the numbers we will be judged on.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Launch</h3>
                <p>Tracking set up, creatives made, ads live. You can see where every rupee goes.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Grow and report</h3>
                <p>We stop what doesn't work, put more money in what works, and send a report every week.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Cost per lead</li>
                  <li className="kpi"><span className="kpi-dot" />ROAS (return on ad spend)</li>
                  <li className="kpi"><span className="kpi-dot" />Cost per customer</li>
                  <li className="kpi"><span className="kpi-dot" />Lead quality</li>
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
              <h2>{"Performance Marketing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">What is the minimum ad budget to start?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      For most local businesses, ₹15,000 to ₹20,000 per month for ads is a good start. If your budget is too small for your goal, we will tell you in the audit.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How soon will I see results?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Leads usually start in the first 7 to 10 days. Results become steady after 4 to 6 weeks of testing. Then we start increasing the budget.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Who owns the ad accounts?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      You do, 100%. Ad accounts, pixels, pages and creatives stay in your name. If you leave, you take everything with you.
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
              <a href="/services/ecommerce-marketing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.8l2.2-7.5H6.4 M9 19.5h.01 M17 19.5h.01" /></svg>
                </span>
                <h3>Ecommerce Marketing</h3>
                <p>Ads, product feeds, cart reminders and marketplace listings that help online stores sell more with better profit.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/landing-page-designing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                  </svg>
                </span>
                <h3>Landing Page Designing</h3>
                <p>Fast, mobile-friendly landing pages with one clear goal. Made to turn ad visitors into leads and sales.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/funnel-designing" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                </span>
                <h3>Funnel Designing</h3>
                <p>
                  We plan and build the full path from ad to sale, including the landing page, follow-ups and payment, so fewer leads are lost.
                </p>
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
                <h2>{"Ready to start with "}<em className="serif">Performance Marketing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=performance-marketing" className="btn btn-white magnetic">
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
