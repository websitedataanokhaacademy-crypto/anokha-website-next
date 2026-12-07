import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Ecommerce Marketing Services in India | Anokha Academy",
  description: "Ads, product feeds, cart reminders and marketplace listings that help online stores sell more with better profit.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Ecommerce Marketing Services in India | Anokha Academy",
    description: "Ads, product feeds, cart reminders and marketplace listings that help online stores sell more with better profit.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function EcommerceMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Do you work with Amazon and Flipkart?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We improve your listings, run sponsored ads and make A+ content, along with your own website.\"}}, {\"@type\": \"Question\", \"name\": \"How much ad budget do I need?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It depends on your profit margin and order value. In the free audit we suggest a testing budget. If your budget is too small for your goal, we will tell you honestly.\"}}, {\"@type\": \"Question\", \"name\": \"Will you fix my website too?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We check your store's speed, product pages and checkout. We fix the problems ourselves or give your developer a clear list.\"}}]}" }} />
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
              <span aria-current="page">Ecommerce Marketing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.8l2.2-7.5H6.4 M9 19.5h.01 M17 19.5h.01" /></svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"Ecommerce marketing that grows "}
              <em>profit, not just orders.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              We help Shopify, WooCommerce, Amazon and Flipkart sellers grow. We run product ads, fix what stops people from buying on your store, and bring old customers back with WhatsApp and email.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=ecommerce-marketing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Shopify and WooCommerce stores</li>
                <li>D2C brands</li>
                <li>Amazon and Flipkart sellers</li>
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
                <h2>{"Everything you get with "}<em className="serif">Ecommerce Marketing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Meta and Google Shopping ads</h3>
                <p>Ads for new buyers, ads for past visitors and product catalogue ads.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Product feed setup</h3>
                <p>Clean product titles, photos and details, so your products show correctly in ads.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Store check-up</h3>
                <p>We check speed, product pages and checkout to find what stops people from buying.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Cart reminders</h3>
                <p>WhatsApp and email reminders that bring back people who left items in the cart.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Amazon and Flipkart listings</h3>
                <p>Better titles, images, A+ content and sponsored ads.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>UGC and influencer videos</h3>
                <p>Videos in the style of real customers that make your ads feel trustworthy.</p>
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
                <h3>Check store and ads</h3>
                <p>We study your products, profit margins, tracking and current ads.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Fix tracking and feed</h3>
                <p>Pixel, Conversions API, Google Analytics and a clean product feed.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Launch campaigns</h3>
                <p>Ads for new buyers, ads for past visitors and catalogue ads with fresh creatives.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Grow and bring buyers back</h3>
                <p>We put more budget on winning ads and add cart and repeat-order messages.</p>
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
                  <li className="kpi"><span className="kpi-dot" />ROAS (return on ad spend)</li>
                  <li className="kpi"><span className="kpi-dot" />Cost per order</li>
                  <li className="kpi"><span className="kpi-dot" />Conversion rate</li>
                  <li className="kpi"><span className="kpi-dot" />Repeat orders</li>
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
              <h2>{"Ecommerce Marketing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do you work with Amazon and Flipkart?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>Yes. We improve your listings, run sponsored ads and make A+ content, along with your own website.</p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How much ad budget do I need?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      It depends on your profit margin and order value. In the free audit we suggest a testing budget. If your budget is too small for your goal, we will tell you honestly.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will you fix my website too?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      We check your store's speed, product pages and checkout. We fix the problems ourselves or give your developer a clear list.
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
              <a href="/services/performance-marketing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                </span>
                <h3>Performance Marketing</h3>
                <p>Facebook, Instagram, Google, YouTube and LinkedIn ads, managed for one goal: more leads and sales.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/email-marketing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                </span>
                <h3>Email Marketing</h3>
                <p>
                  Newsletters and automatic emails that welcome new customers, remind people about their cart and bring old buyers back.
                </p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/whatsapp-marketing" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                  </svg>
                </span>
                <h3>WhatsApp Marketing</h3>
                <p>Send offers, reminders and updates on WhatsApp with the official Business API. A chatbot replies to customers 24x7.</p>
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
                <h2>{"Ready to start with "}<em className="serif">Ecommerce Marketing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=ecommerce-marketing" className="btn btn-white magnetic">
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
