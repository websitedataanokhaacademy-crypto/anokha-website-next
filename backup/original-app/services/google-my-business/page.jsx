import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Google My Business Services in India | Anokha Academy",
  description: "We improve your Google Business Profile so you show up on Google Maps and get more calls and visits.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Google My Business Services in India | Anokha Academy",
    description: "We improve your Google Business Profile so you show up on Google Maps and get more calls and visits.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function GoogleMyBusinessPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Is Google Business Profile the same as Google My Business?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Google changed the name from Google My Business to Google Business Profile. It is the same thing.\"}}, {\"@type\": \"Question\", \"name\": \"Can you remove bad reviews?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No one can delete real reviews. We can report reviews that break Google's rules, reply to them politely, and help you get more reviews from happy customers.\"}}, {\"@type\": \"Question\", \"name\": \"How long does it take to rank on Google Maps?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Usually 4 to 12 weeks. It depends on your competition, your distance from the person searching and how many reviews you have.\"}}]}" }} />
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
              <span aria-current="page">Google My Business</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.2a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Show up first when people search "}<em>"near me".</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              When someone near you searches for your service, your Google Business Profile is often the first thing they see. We set it up properly, help you get more reviews and keep it active. You get more calls and walk-ins.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=google-my-business" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Clinics and salons</li>
                <li>Restaurants and cafes</li>
                <li>Coaching centres</li>
                <li>Local shops and services</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Google My Business.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Profile setup and verification</h3>
                <p>A complete, verified profile with the right details.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Categories and keywords</h3>
                <p>The right main category, services and description, so you match what people search.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Photos and weekly posts</h3>
                <p>New photos, offers and updates that keep your profile active.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>More reviews and replies</h3>
                <p>A simple way to get more reviews, and a reply to every review.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Local listings</h3>
                <p>The same name, address and phone number on all directories.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Many branches</h3>
                <p>One process for all your locations, with a report for each branch.</p>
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
                <h3>Check your profile</h3>
                <p>We compare your profile with the businesses that rank above you.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Improve it</h3>
                <p>Categories, services, description, photos and timings set up the right way.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Reviews and posts</h3>
                <p>A simple system to collect reviews, plus weekly posts and offers.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Monthly report</h3>
                <p>Calls, direction requests, website clicks and rankings, every month.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Google Maps ranking</li>
                  <li className="kpi"><span className="kpi-dot" />Phone calls</li>
                  <li className="kpi"><span className="kpi-dot" />Direction requests</li>
                  <li className="kpi"><span className="kpi-dot" />Reviews and rating</li>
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
              <h2>{"Google My Business, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  Is Google Business Profile the same as Google My Business?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>Yes. Google changed the name from Google My Business to Google Business Profile. It is the same thing.</p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Can you remove bad reviews?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      No one can delete real reviews. We can report reviews that break Google's rules, reply to them politely, and help you get more reviews from happy customers.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  How long does it take to rank on Google Maps?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      Usually 4 to 12 weeks. It depends on your competition, your distance from the person searching and how many reviews you have.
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
              <a href="/services/seo-services" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                  </svg>
                </span>
                <h3>SEO Services</h3>
                <p>Technical SEO, on-page SEO, local SEO, content and backlinks that bring free visitors from Google.</p>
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
                <h2>{"Ready to start with "}<em className="serif">Google My Business?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=google-my-business" className="btn btn-white magnetic">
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
