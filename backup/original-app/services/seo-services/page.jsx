import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "SEO Services in India | Anokha Academy",
  description: "Technical SEO, on-page SEO, local SEO, content and backlinks that bring free visitors from Google.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "SEO Services in India | Anokha Academy",
    description: "Technical SEO, on-page SEO, local SEO, content and backlinks that bring free visitors from Google.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function SeoServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How long does SEO take?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Usually 3 to 6 months to see clear results. It depends on your competition and your website today. SEO results keep growing over time.\"}}, {\"@type\": \"Question\", \"name\": \"Can you promise a #1 ranking?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No honest agency can promise that, because Google decides rankings. We promise a clear plan, honest work and a monthly report on what changed.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need SEO if I already run ads?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Ads stop when you stop paying. SEO keeps bringing visitors. Using both lowers your total cost per lead.\"}}]}" }} />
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
              <span aria-current="page">SEO Services</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"SEO services that bring "}
              <em>customers, not just traffic.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              We fix your website's technical problems, target the words your buyers search on Google, and build content and links. Your rankings grow month after month, and you don't pay for each click.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=seo-services" className="btn btn-primary magnetic">{"Get a free audit "}<i className="arr">→</i></a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Service businesses</li>
                <li>Online stores</li>
                <li>B2B and SaaS</li>
                <li>Local businesses</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">SEO Services.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Technical SEO</h3>
                <p>We fix speed, indexing, mobile issues and site structure.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Keyword research</h3>
                <p>We find the words your buyers search and pick the right keyword for every page.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>On-page SEO</h3>
                <p>Titles, headings, content and internal links improved page by page.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Content plan</h3>
                <p>Articles and pages planned around what your customers search.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Backlinks</h3>
                <p>Good links from trusted websites in your industry.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Local SEO and reports</h3>
                <p>Better local rankings and a clear report every month.</p>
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
                <h3>Audit and research</h3>
                <p>We check your site, study competitors and research keywords.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Fix the basics</h3>
                <p>Speed, indexing, site structure and on-page fixes.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Content and links</h3>
                <p>New pages and articles for buyer keywords, plus good backlinks.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Report and improve</h3>
                <p>A monthly report on rankings, visitors and leads, with the plan for next month.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Keyword rankings</li>
                  <li className="kpi"><span className="kpi-dot" />Visitors from Google</li>
                  <li className="kpi"><span className="kpi-dot" />Leads from Google</li>
                  <li className="kpi"><span className="kpi-dot" />Pages on Google</li>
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
              <h2>{"SEO Services, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How long does SEO take?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Usually 3 to 6 months to see clear results. It depends on your competition and your website today. SEO results keep growing over time.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Can you promise a #1 ranking?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      No honest agency can promise that, because Google decides rankings. We promise a clear plan, honest work and a monthly report on what changed.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do I need SEO if I already run ads?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>Yes. Ads stop when you stop paying. SEO keeps bringing visitors. Using both lowers your total cost per lead.</p>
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
              <a href="/services/geo-services" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4.5h16v11H9.5L5 19.5v-4H4z M12 7l.9 2 2.1.9-2.1.9-.9 2.2-.9-2.2L9 9.9l2.1-.9z" />
                  </svg>
                </span>
                <h3>GEO Services</h3>
                <p>
                  Generative Engine Optimization (GEO) helps your brand get mentioned in ChatGPT, Gemini, Perplexity and Google AI answers.
                </p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/aeo-services" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z M9.6 9.5a2.4 2.4 0 1 1 3.2 2.3c-.5.2-.8.6-.8 1.1v.6 M12 16.2h.01" />
                  </svg>
                </span>
                <h3>AEO Services</h3>
                <p>
                  Answer Engine Optimization (AEO) helps your content show up in Google answer boxes, People Also Ask, voice search and AI answers.
                </p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/content-marketing" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" /></svg>
                </span>
                <h3>Content Marketing</h3>
                <p>Reels, posts, blogs and videos that answer your customers' questions and build trust before they buy.</p>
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
                <h2>{"Ready to start with "}<em className="serif">SEO Services?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=seo-services" className="btn btn-white magnetic">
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
