import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "GEO Services in India | Anokha Academy",
  description: "Generative Engine Optimization (GEO) helps your brand get mentioned in ChatGPT, Gemini, Perplexity and Google AI answers.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "GEO Services in India | Anokha Academy",
    description: "Generative Engine Optimization (GEO) helps your brand get mentioned in ChatGPT, Gemini, Perplexity and Google AI answers.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function GeoServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is GEO?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"GEO means Generative Engine Optimization. It helps AI assistants like ChatGPT and Gemini find your brand, understand it and recommend it. It is like SEO, but for AI answers.\"}}, {\"@type\": \"Question\", \"name\": \"Is GEO different from SEO?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"They are connected, and good SEO helps GEO. But GEO also works on brand mentions across the internet, clear facts and how AI tools describe you.\"}}, {\"@type\": \"Question\", \"name\": \"Can you promise ChatGPT will recommend us?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No one can control AI answers. We improve the signals AI tools use and track your progress, so you can see the change over time.\"}}]}" }} />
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
              <span aria-current="page">GEO Services</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4.5h16v11H9.5L5 19.5v-4H4z M12 7l.9 2 2.1.9-2.1.9-.9 2.2-.9-2.2L9 9.9l2.1-.9z" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Get your brand "}<em>recommended by AI.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Many buyers now ask ChatGPT, Gemini or Perplexity what to buy. Generative Engine Optimization (GEO) helps these AI tools understand your brand, trust it and mention it in their answers.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=geo-services" className="btn btn-primary magnetic">{"Get a free audit "}<i className="arr">→</i></a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Brands with strong competition</li>
                <li>B2B and SaaS</li>
                <li>Online stores</li>
                <li>Professional services</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">GEO Services.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>AI visibility check</h3>
                <p>We see what ChatGPT, Gemini, Perplexity and Google AI say about you today.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Brand facts</h3>
                <p>Clear details about your business, the same everywhere online.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Content AI likes to quote</h3>
                <p>Guides, comparisons and facts that AI tools use in their answers.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Mentions on trusted sites</h3>
                <p>Reviews, directories and articles that AI tools read.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Structured data</h3>
                <p>Schema markup and clean pages, so AI tools can read your website.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>AI mention tracking</h3>
                <p>Regular checks on where and how AI tools mention your brand.</p>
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
                <h3>Check AI answers</h3>
                <p>We ask AI tools the questions your buyers ask and note who gets mentioned.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Fix brand details</h3>
                <p>The same brand details on your website, profiles and listings.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Publish and get mentions</h3>
                <p>Clear content, plus mentions on sites that AI tools trust.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Track progress</h3>
                <p>Regular checks on how often AI tools mention your brand.</p>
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
                  <li className="kpi"><span className="kpi-dot" />AI mentions</li>
                  <li className="kpi"><span className="kpi-dot" />Share of AI answers</li>
                  <li className="kpi"><span className="kpi-dot" />Visits from AI tools</li>
                  <li className="kpi"><span className="kpi-dot" />Brand searches</li>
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
              <h2>{"GEO Services, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">What is GEO?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      GEO means Generative Engine Optimization. It helps AI assistants like ChatGPT and Gemini find your brand, understand it and recommend it. It is like SEO, but for AI answers.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Is GEO different from SEO?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      They are connected, and good SEO helps GEO. But GEO also works on brand mentions across the internet, clear facts and how AI tools describe you.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  Can you promise ChatGPT will recommend us?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      No one can control AI answers. We improve the signals AI tools use and track your progress, so you can see the change over time.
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
              <a href="/services/aeo-services" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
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
              <a href="/services/seo-services" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                  </svg>
                </span>
                <h3>SEO Services</h3>
                <p>Technical SEO, on-page SEO, local SEO, content and backlinks that bring free visitors from Google.</p>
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
                <h2>{"Ready to start with "}<em className="serif">GEO Services?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=geo-services" className="btn btn-white magnetic">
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
