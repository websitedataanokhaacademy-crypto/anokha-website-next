import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "WhatsApp Marketing Services in India | Anokha Academy",
  description: "Send offers, reminders and updates on WhatsApp with the official Business API. A chatbot replies to customers 24x7.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "WhatsApp Marketing Services in India | Anokha Academy",
    description: "Send offers, reminders and updates on WhatsApp with the official Business API. A chatbot replies to customers 24x7.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function WhatsappMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Will my number get blocked?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Not if it is done the right way. We use the official API, send messages only to people who agreed to get them, and follow WhatsApp's template rules. Breaking these rules is the main reason numbers get blocked.\"}}, {\"@type\": \"Question\", \"name\": \"Can I keep my current number?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"In most cases, yes. We check if your number can move to the API or work together with the WhatsApp Business app, and explain your options.\"}}, {\"@type\": \"Question\", \"name\": \"Do I pay WhatsApp separately?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Meta charges for each message. The price depends on the message type and the country. You pay this to Meta, not to us. We tell you the expected cost before we start.\"}}]}" }} />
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
              <span aria-current="page">WhatsApp Marketing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
              </svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"WhatsApp marketing that gets "}<em>read and replied to.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Your customers open WhatsApp many times a day. We set up the official WhatsApp Business API, build a list of people who agreed to hear from you, and send messages that bring orders. A chatbot replies when your team is busy.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=whatsapp-marketing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Local shops and services</li>
                <li>D2C brands</li>
                <li>Coaching institutes</li>
                <li>Clinics and real estate</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">WhatsApp Marketing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>WhatsApp Business API setup</h3>
                <p>We set up your number, business profile and approved message templates.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Broadcast messages</h3>
                <p>Send offers, launches and reminders to the right group of customers.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Chatbot and auto replies</h3>
                <p>A bot answers common questions, collects lead details and books appointments, day and night.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Click-to-WhatsApp ads</h3>
                <p>Facebook and Instagram ads that open a WhatsApp chat with you. Leads can talk to you at once.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Catalogue and payments</h3>
                <p>Customers can see your products and pay inside WhatsApp.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Team inbox</h3>
                <p>Many team members can reply from one number. Chats get tags and follow-up reminders.</p>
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
                <h3>Check your setup</h3>
                <p>We see how customers contact you today and plan how to collect their permission.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Set up API and bot</h3>
                <p>Business API, profile, message templates and a chatbot for common questions.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Start messages and ads</h3>
                <p>We send broadcasts to the right groups and run ads that start new chats.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Improve every week</h3>
                <p>We check how many people read, reply and buy. Then we change the messages.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Read rate</li>
                  <li className="kpi"><span className="kpi-dot" />Reply rate</li>
                  <li className="kpi"><span className="kpi-dot" />Leads from chats</li>
                  <li className="kpi"><span className="kpi-dot" />Sales from each broadcast</li>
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
              <h2>{"WhatsApp Marketing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will my number get blocked?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Not if it is done the right way. We use the official API, send messages only to people who agreed to get them, and follow WhatsApp's template rules. Breaking these rules is the main reason numbers get blocked.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Can I keep my current number?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      In most cases, yes. We check if your number can move to the API or work together with the WhatsApp Business app, and explain your options.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do I pay WhatsApp separately?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Yes. Meta charges for each message. The price depends on the message type and the country. You pay this to Meta, not to us. We tell you the expected cost before we start.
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
              <a href="/services/email-marketing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                </span>
                <h3>Email Marketing</h3>
                <p>
                  Newsletters and automatic emails that welcome new customers, remind people about their cart and bring old buyers back.
                </p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/marketing-automation" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                  </svg>
                </span>
                <h3>Marketing Automation</h3>
                <p>CRM setup and automatic follow-ups on WhatsApp, email and SMS, so you reply to every lead on time.</p>
                <span className="more">{"Learn more "}<i>→</i></span>
              </a>
              <a href="/services/ai-marketing-system" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
                  </svg>
                </span>
                <h3>A.I. Marketing System</h3>
                <p>AI chatbots, AI content tools and smart workflows that work 24x7 inside your current marketing.</p>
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
                <h2>{"Ready to start with "}<em className="serif">WhatsApp Marketing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=whatsapp-marketing" className="btn btn-white magnetic">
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
