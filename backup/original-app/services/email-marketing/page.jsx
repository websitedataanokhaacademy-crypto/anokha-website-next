import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Email Marketing Services in India | Anokha Academy",
  description: "Newsletters and automatic emails that welcome new customers, remind people about their cart and bring old buyers back.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Email Marketing Services in India | Anokha Academy",
    description: "Newsletters and automatic emails that welcome new customers, remind people about their cart and bring old buyers back.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function EmailMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"Which email tool do you use?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We can work with the tool you already use, like Mailchimp, Klaviyo, Brevo or Zoho Campaigns. If you don't have one, we suggest one that fits your size and budget.\"}}, {\"@type\": \"Question\", \"name\": \"I don't have an email list. Can you still help?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. Most businesses start with no list. We build one with a free guide, website pop-ups and sign-ups at checkout.\"}}, {\"@type\": \"Question\", \"name\": \"Will my emails go to spam?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We set up email security records (SPF, DKIM and DMARC), clean your list and increase sending slowly. This keeps your emails in the inbox.\"}}]}" }} />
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
              <span aria-current="page">Email Marketing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Email marketing that keeps "}<em>bringing sales.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Your email list belongs to you. No social media algorithm can take it away. We write and design your emails and set up automatic ones for welcome, cart reminders and repeat orders. One-time buyers start coming back.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=email-marketing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Online stores</li>
                <li>SaaS and B2B</li>
                <li>Coaches and creators</li>
                <li>Service businesses</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Email Marketing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Grow your list</h3>
                <p>Pop-ups, free guides and checkout sign-ups to collect more email addresses.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Automatic emails</h3>
                <p>Welcome, cart reminder, after-purchase and come-back emails that go out on their own.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Newsletter design and writing</h3>
                <p>Clean templates and simple emails people want to open.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>Inbox setup</h3>
                <p>SPF, DKIM and DMARC setup so your emails reach the inbox and not spam.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Testing</h3>
                <p>We test subject lines, send times and offers to see what works best.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>Sales reports</h3>
                <p>You see how much money each email brings.</p>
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
                <h3>Check your list and tools</h3>
                <p>We look at your list, your email tool and what is working now.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Set up automatic emails</h3>
                <p>First we build the welcome, cart reminder and repeat-order emails.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Plan the calendar</h3>
                <p>A monthly plan of newsletters and offers that match your sales and festivals.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Test and improve</h3>
                <p>Every month we test new subject lines, times and offers.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Open rate</li>
                  <li className="kpi"><span className="kpi-dot" />Click rate</li>
                  <li className="kpi"><span className="kpi-dot" />Sales per email</li>
                  <li className="kpi"><span className="kpi-dot" />List growth</li>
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
              <h2>{"Email Marketing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Which email tool do you use?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      We can work with the tool you already use, like Mailchimp, Klaviyo, Brevo or Zoho Campaigns. If you don't have one, we suggest one that fits your size and budget.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">
                  I don't have an email list. Can you still help?
                  <span className="acc-ic" />
                </button>
                <div className="acc-a">
                  <div>
                    <p>
                      Yes. Most businesses start with no list. We build one with a free guide, website pop-ups and sign-ups at checkout.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will my emails go to spam?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      We set up email security records (SPF, DKIM and DMARC), clean your list and increase sending slowly. This keeps your emails in the inbox.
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
              <a href="/services/whatsapp-marketing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                  </svg>
                </span>
                <h3>WhatsApp Marketing</h3>
                <p>Send offers, reminders and updates on WhatsApp with the official Business API. A chatbot replies to customers 24x7.</p>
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
                <h2>{"Ready to start with "}<em className="serif">Email Marketing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=email-marketing" className="btn btn-white magnetic">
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
