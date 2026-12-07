import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "A.I. Marketing System Services in India | Anokha Academy",
  description: "AI chatbots, AI content tools and smart workflows that work 24x7 inside your current marketing.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "A.I. Marketing System Services in India | Anokha Academy",
    description: "AI chatbots, AI content tools and smart workflows that work 24x7 inside your current marketing.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function AiMarketingSystemPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Will AI replace my marketing team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. AI does the repeat work, so your team can focus on ideas, strategy and closing sales. A person checks anything your customers see.\"}}, {\"@type\": \"Question\", \"name\": \"Is my customer data safe?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We use business-grade tools, give each tool only the data it needs, and write down where your data goes. All accounts are in your name.\"}}, {\"@type\": \"Question\", \"name\": \"Do I need technical knowledge?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. We build, test and hand it over with simple guides and training. We also stay for support.\"}}]}" }} />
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
              <span aria-current="page">A.I. Marketing System</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"An A.I. marketing system that "}
              <em>works while you sleep.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              We add useful AI to your marketing. Chatbots answer and sort leads. AI tools write first drafts of posts in your brand voice. Assistants follow up and make reports. Our team checks everything your customers see.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=ai-marketing-system" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Growing teams</li>
                <li>Businesses with many leads</li>
                <li>Brands that post a lot</li>
                <li>Busy business owners</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">A.I. Marketing System.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>AI chatbots</h3>
                <p>On your website, WhatsApp and Instagram DMs. They answer questions, collect details and book calls.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>AI content tool</h3>
                <p>First drafts of posts, ads and emails in your brand voice. Our team edits them.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>AI lead sorting</h3>
                <p>Leads are scored and sent to the right person based on what they say.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Automatic reports</h3>
                <p>A short weekly summary, in simple words, about what is working.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Custom AI assistant</h3>
                <p>An AI helper for your team that knows your products, prices and FAQs.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Team training</h3>
                <p>We train your team to use the system with confidence.</p>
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
                <h3>Find the slow work</h3>
                <p>We find where your team loses time on repeat work or late replies.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Plan the system</h3>
                <p>We decide which AI tools to build. People stay in control.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Build and connect</h3>
                <p>AI tools connected to your website, WhatsApp, CRM and content tools.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Check and improve</h3>
                <p>We review chats and AI outputs often and keep improving them.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Reply time</li>
                  <li className="kpi"><span className="kpi-dot" />Leads sorted</li>
                  <li className="kpi"><span className="kpi-dot" />Content made</li>
                  <li className="kpi"><span className="kpi-dot" />Hours saved</li>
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
              <h2>{"A.I. Marketing System, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will AI replace my marketing team?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      No. AI does the repeat work, so your team can focus on ideas, strategy and closing sales. A person checks anything your customers see.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Is my customer data safe?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      We use business-grade tools, give each tool only the data it needs, and write down where your data goes. All accounts are in your name.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do I need technical knowledge?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>No. We build, test and hand it over with simple guides and training. We also stay for support.</p>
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
              <a href="/services/marketing-automation" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                  </svg>
                </span>
                <h3>Marketing Automation</h3>
                <p>CRM setup and automatic follow-ups on WhatsApp, email and SMS, so you reply to every lead on time.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/content-marketing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" /></svg>
                </span>
                <h3>Content Marketing</h3>
                <p>Reels, posts, blogs and videos that answer your customers' questions and build trust before they buy.</p>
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
                <h2>{"Ready to start with "}<em className="serif">A.I. Marketing System?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=ai-marketing-system" className="btn btn-white magnetic">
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
