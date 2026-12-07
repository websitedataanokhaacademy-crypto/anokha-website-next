import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Marketing Automation Services in India | Anokha Academy",
  description: "CRM setup and automatic follow-ups on WhatsApp, email and SMS, so you reply to every lead on time.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Marketing Automation Services in India | Anokha Academy",
    description: "CRM setup and automatic follow-ups on WhatsApp, email and SMS, so you reply to every lead on time.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function MarketingAutomationPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which tools do you use?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"HubSpot, Zoho, GoHighLevel, Pabbly, Zapier, Make and WhatsApp API tools. We choose what fits your process.\"}}, {\"@type\": \"Question\", \"name\": \"Will automation replace my sales team?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. It takes over boring work like data entry, reminders and follow-ups. Your team gets more time to talk to customers.\"}}, {\"@type\": \"Question\", \"name\": \"I already have a CRM. Do I need a new one?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. We will check your CRM, clean it and connect it to your ads and other channels. You don't have to start again.\"}}]}" }} />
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
              <span aria-current="page">Marketing Automation</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Marketing automation so "}<em>no lead is forgotten.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              The faster you reply, the more leads you close. We connect your ads, forms, CRM, WhatsApp and email. Every new lead gets a reply, a reminder and a follow-up. Your sales team gets an alert at once.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=marketing-automation" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Sales teams</li>
                <li>Real estate and education</li>
                <li>Clinics</li>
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
                <h2>{"Everything you get with "}<em className="serif">Marketing Automation.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>CRM setup</h3>
                <p>All leads in one place, with clear stages from new lead to sale.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Instant lead alerts</h3>
                <p>The lead gets an auto reply and your team gets a message within seconds.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Follow-up messages</h3>
                <p>WhatsApp, email and SMS messages for leads who are not ready to buy yet.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Lead scoring</h3>
                <p>Hot leads go to the right salesperson first.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Booking and reminders</h3>
                <p>Appointment booking with automatic reminders, so fewer people miss meetings.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Live dashboard</h3>
                <p>See leads, follow-ups and sales from each source in one place.</p>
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
                <h3>Understand your process</h3>
                <p>How leads come in, who follows up, and where leads get stuck.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Set up tools</h3>
                <p>CRM, WhatsApp API, email and the connections between them, chosen to fit your team.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Build workflows</h3>
                <p>Auto replies, reminders, follow-up messages and lead assignment.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Test and train</h3>
                <p>We test every step, train your team and give you simple guides.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Time to first reply</li>
                  <li className="kpi"><span className="kpi-dot" />Leads that become meetings</li>
                  <li className="kpi"><span className="kpi-dot" />Meeting show-up rate</li>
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
              <h2>{"Marketing Automation, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Which tools do you use?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>HubSpot, Zoho, GoHighLevel, Pabbly, Zapier, Make and WhatsApp API tools. We choose what fits your process.</p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will automation replace my sales team?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      No. It takes over boring work like data entry, reminders and follow-ups. Your team gets more time to talk to customers.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  I already have a CRM. Do I need a new one?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      No. We will check your CRM, clean it and connect it to your ads and other channels. You don't have to start again.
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
              <a href="/services/ai-marketing-system" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
                  </svg>
                </span>
                <h3>A.I. Marketing System</h3>
                <p>AI chatbots, AI content tools and smart workflows that work 24x7 inside your current marketing.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/whatsapp-marketing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                  </svg>
                </span>
                <h3>WhatsApp Marketing</h3>
                <p>Send offers, reminders and updates on WhatsApp with the official Business API. A chatbot replies to customers 24x7.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/email-marketing" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                </span>
                <h3>Email Marketing</h3>
                <p>
                  Newsletters and automatic emails that welcome new customers, remind people about their cart and bring old buyers back.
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
                <h2>{"Ready to start with "}<em className="serif">Marketing Automation?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=marketing-automation" className="btn btn-white magnetic">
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
