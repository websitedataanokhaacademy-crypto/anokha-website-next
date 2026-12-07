import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Business Consulting Services in India | Anokha Academy",
  description: "One-on-one sessions to fix your offer, pricing and sales process before you spend more money on marketing.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Business Consulting Services in India | Anokha Academy",
    description: "One-on-one sessions to fix your offer, pricing and sales process before you spend more money on marketing.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function BusinessConsultingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Who should take business consulting?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Business owners who want an outside expert to look at the whole business, not just the ads. It helps most before a launch, before a big marketing push, or when sales have stopped growing.\"}}, {\"@type\": \"Question\", \"name\": \"Is it one meeting or ongoing?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You can choose. Many clients start with one audit and a 90-day plan. After that, they continue with monthly advice calls.\"}}, {\"@type\": \"Question\", \"name\": \"Will you also do the work?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes, if you want. Our team can run your ads, SEO, funnels and automation. Or we can guide your own team.\"}}]}" }} />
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
              <span aria-current="page">Business Consulting</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3.5 8h17v11.5h-17z M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8 M3.5 13h17 M11 13v2h2v-2" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"Business consulting to help you "}
              <em>grow the right way.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Marketing works best when the business is ready for it. We sit with you and look at your offer, prices, sales process and numbers. Then we make a clear plan to grow and check in every month to keep you on track.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=business-consulting" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Business owners</li>
                <li>New startups</li>
                <li>Businesses that stopped growing</li>
                <li>Teams planning a launch</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Business Consulting.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Business and marketing audit</h3>
                <p>We study your numbers, offer, team and marketing. You get an honest report.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Offer and pricing plan</h3>
                <p>We help you package and price your product so it sells more easily and earns better profit.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Go-to-market plan</h3>
                <p>Who to sell to first, which channels to use and how much to spend.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Sales process</h3>
                <p>Simple call scripts, follow-up steps and a lead pipeline your team can use every day.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>90-day growth plan</h3>
                <p>Clear goals for the next 3 months, with who does what and by when.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Monthly advice calls</h3>
                <p>One call every month to check numbers, solve problems and update the plan.</p>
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
                <h3>First meeting</h3>
                <p>We talk about your business, your goals and what is stopping growth.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Find the problems</h3>
                <p>We go through your sales data, offer and marketing to find the real issues.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Make the plan</h3>
                <p>You get a 90-day plan with clear goals and owners.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Monthly review</h3>
                <p>We meet every month, check progress and make decisions together.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Monthly revenue</li>
                  <li className="kpi"><span className="kpi-dot" />Profit margin</li>
                  <li className="kpi"><span className="kpi-dot" />Cost to get a customer</li>
                  <li className="kpi"><span className="kpi-dot" />Leads that become sales</li>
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
              <h2>{"Business Consulting, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Who should take business consulting?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Business owners who want an outside expert to look at the whole business, not just the ads. It helps most before a launch, before a big marketing push, or when sales have stopped growing.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Is it one meeting or ongoing?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      You can choose. Many clients start with one audit and a 90-day plan. After that, they continue with monthly advice calls.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will you also do the work?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>Yes, if you want. Our team can run your ads, SEO, funnels and automation. Or we can guide your own team.</p>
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
              <a href="/services/funnel-designing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                </span>
                <h3>Funnel Designing</h3>
                <p>
                  We plan and build the full path from ad to sale, including the landing page, follow-ups and payment, so fewer leads are lost.
                </p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/marketing-automation" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                  </svg>
                </span>
                <h3>Marketing Automation</h3>
                <p>CRM setup and automatic follow-ups on WhatsApp, email and SMS, so you reply to every lead on time.</p>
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
                <h2>{"Ready to start with "}<em className="serif">Business Consulting?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=business-consulting" className="btn btn-white magnetic">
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
