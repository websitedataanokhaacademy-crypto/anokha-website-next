import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "AEO Services in India | Anokha Academy",
  description: "Answer Engine Optimization (AEO) helps your content show up in Google answer boxes, People Also Ask, voice search and AI answers.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "AEO Services in India | Anokha Academy",
    description: "Answer Engine Optimization (AEO) helps your content show up in Google answer boxes, People Also Ask, voice search and AI answers.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function AeoServicesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What is the difference between AEO and GEO?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"AEO helps your content become the direct answer on Google, voice search and AI summaries. GEO helps your brand get mentioned when people ask AI tools for advice. We usually do both together.\"}}, {\"@type\": \"Question\", \"name\": \"Will AEO reduce clicks to my website?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Some people read the answer and don't click. But being the answer builds trust, and people with detailed questions still click to read more.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need a new website?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. AEO mostly improves the pages you already have, with better structure, FAQs and schema. We add a few new answer pages if needed.\"}}]}" }} />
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
              <span aria-current="page">AEO Services</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z M9.6 9.5a2.4 2.4 0 1 1 3.2 2.3c-.5.2-.8.6-.8 1.1v.6 M12 16.2h.01" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Be the answer "}<em>when people ask.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Answer Engine Optimization (AEO) sets up your content so Google and voice assistants can use it as the direct answer. That means featured snippets, People Also Ask boxes, voice search and AI summaries.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=aeo-services" className="btn btn-primary magnetic">{"Get a free audit "}<i className="arr">→</i></a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Service businesses</li>
                <li>Education</li>
                <li>Healthcare</li>
                <li>Online stores</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">AEO Services.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Question research</h3>
                <p>We collect the real questions your buyers ask on Google and on sales calls.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Answer-first content</h3>
                <p>A short, direct answer at the top, with details below.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Schema markup</h3>
                <p>FAQ, HowTo, Product and LocalBusiness schema added the right way.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Featured snippets</h3>
                <p>Pages set up to win the answer box on Google.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Voice search</h3>
                <p>Simple, spoken-style answers for Google Assistant, Siri and Alexa.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Answer tracking</h3>
                <p>We track the answer boxes and AI answers you win.</p>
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
                <h3>Collect questions</h3>
                <p>From Google searches, sales calls, reviews and People Also Ask.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Write direct answers</h3>
                <p>A short answer first, then the details.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Add schema</h3>
                <p>FAQ, HowTo and business schema, so Google understands your pages.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Track wins</h3>
                <p>Answer boxes, People Also Ask spots and AI answers that use your content.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Featured snippets</li>
                  <li className="kpi"><span className="kpi-dot" />People Also Ask spots</li>
                  <li className="kpi"><span className="kpi-dot" />AI answer mentions</li>
                  <li className="kpi"><span className="kpi-dot" />Clicks from answers</li>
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
              <h2>{"AEO Services, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  What is the difference between AEO and GEO?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      AEO helps your content become the direct answer on Google, voice search and AI summaries. GEO helps your brand get mentioned when people ask AI tools for advice. We usually do both together.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will AEO reduce clicks to my website?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Some people read the answer and don't click. But being the answer builds trust, and people with detailed questions still click to read more.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do I need a new website?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      No. AEO mostly improves the pages you already have, with better structure, FAQs and schema. We add a few new answer pages if needed.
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
              <a href="/services/google-my-business" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s-7-6.2-7-11.2a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5" />
                  </svg>
                </span>
                <h3>Google My Business</h3>
                <p>We improve your Google Business Profile so you show up on Google Maps and get more calls and visits.</p>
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
                <h2>{"Ready to start with "}<em className="serif">AEO Services?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=aeo-services" className="btn btn-white magnetic">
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
