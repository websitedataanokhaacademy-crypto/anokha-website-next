import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Contact Anokha Academy | Book a Free Marketing Audit",
  description: "Book a free 30-minute growth audit with Anokha Academy. Message us on WhatsApp or email. We reply within 24 hours.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Contact Anokha Academy | Book a Free Marketing Audit",
    description: "Book a free 30-minute growth audit with Anokha Academy. Message us on WhatsApp or email. We reply within 24 hours.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function ContactPage() {
  return (
    <>
      <Header active="contact" />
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
              <span aria-current="page">Contact</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Contact</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Let's grow your business "}<em>together.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Tell us a little about your business. We'll reply within 24 hours with a free audit slot.
            </p>
          </div>
        </section>
        <section className="sec sec-flush">
          <div className="container contact-grid">
            <div className="contact-side">
              <div className="info-list">
                <a className="info reveal" href="/contact" data-wa="">
                  <span className="ic ic-wa">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
                    </svg>
                  </span>
                  <span><small>WhatsApp</small><b>+91 00000 00000</b></span>
                  <i>↗</i>
                </a>
                <a className="info reveal" href="mailto:hello@anokhaacademy.com" style={{ "--rd": ".05s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zm1.8.2 7.2 5.6 7.2-5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span><small>Email</small><b>hello@anokhaacademy.com</b></span>
                  <i>↗</i>
                </a>
                <div className="info reveal" style={{ "--rd": ".1s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18 M12 7v5l3 2" /></svg>
                  </span>
                  <span><small>Office hours</small><b>Mon to Sat, 10am to 7pm IST</b></span>
                </div>
                {/* Add your office address here when ready:
            <div class="info"><span class="ic">...</span><span><small>Office</small><b>Your address</b></span></div> */}
              </div>
              <div className="next reveal" style={{ "--rd": ".15s" }}>
                <h3>What happens next</h3>
                <ol>
                  <li><b>We reply within 24 hours</b><span>On WhatsApp, to fix a time that suits you.</span></li>
                  <li><b>Free 30-minute audit</b><span>We review your ads, website and numbers together.</span></li>
                  <li><b>Your growth plan</b><span>A clear plan and quote. No pressure, no lock-in.</span></li>
                </ol>
              </div>
            </div>
            <form className="ct-form contact-form reveal" id="ctForm" style={{ "--rd": ".1s" }} noValidate>
              <h2 className="form-title">Book your free audit</h2>
              <div className="field-row">
                <div className="field">
                  {" "}
                  <input id="f-name" name="name" type="text" placeholder=" " required autoComplete="name" />
                  {" "}
                  <label htmlFor="f-name">Your name</label>
                  {" "}
                </div>
                <div className="field">
                  {" "}
                  <input id="f-phone" name="phone" type="tel" placeholder=" " required autoComplete="tel" inputMode="tel" />
                  {" "}
                  <label htmlFor="f-phone">WhatsApp number</label>
                  {" "}
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  {" "}
                  <input id="f-email" name="email" type="email" placeholder=" " autoComplete="email" />
                  {" "}
                  <label htmlFor="f-email">Email (optional)</label>
                  {" "}
                </div>
                <div className="field">
                  {" "}
                  <input id="f-biz" name="business" type="text" placeholder=" " autoComplete="organization" />
                  {" "}
                  <label htmlFor="f-biz">Business / brand name</label>
                  {" "}
                </div>
              </div>
              <div className="field field-select">
                {" "}
                <select id="f-service" name="service">
                  {" "}
                  <option value="">Not sure yet, help me choose</option>
                  {" "}
                  <option value="Business Consulting" data-slug="business-consulting">Business Consulting</option>
                  <option value="WhatsApp Marketing" data-slug="whatsapp-marketing">WhatsApp Marketing</option>
                  <option value="Email Marketing" data-slug="email-marketing">Email Marketing</option>
                  <option value="Funnel Designing" data-slug="funnel-designing">Funnel Designing</option>
                  <option value="Landing Page Designing" data-slug="landing-page-designing">Landing Page Designing</option>
                  <option value="Content Marketing" data-slug="content-marketing">Content Marketing</option>
                  <option value="Ecommerce Marketing" data-slug="ecommerce-marketing">Ecommerce Marketing</option>
                  <option value="Performance Marketing" data-slug="performance-marketing">Performance Marketing</option>
                  <option value="Google My Business" data-slug="google-my-business">Google My Business</option>
                  <option value="Marketing Automation" data-slug="marketing-automation">Marketing Automation</option>
                  <option value="A.I. Marketing System" data-slug="ai-marketing-system">A.I. Marketing System</option>
                  <option value="SEO Services" data-slug="seo-services">SEO Services</option>
                  <option value="GEO Services" data-slug="geo-services">GEO Services</option>
                  <option value="AEO Services" data-slug="aeo-services">AEO Services</option>
                  {" "}
                </select>
                {" "}
                <label htmlFor="f-service">Service you're interested in</label>
                {" "}
              </div>
              <fieldset className="chips-field">
                <legend className="mono">Monthly marketing budget</legend>
                <label><input type="radio" name="budget" value="Under ₹20k" /><span>{"< ₹20k"}</span></label>
                <label><input type="radio" name="budget" value="₹20k to ₹50k" defaultChecked /><span>₹20k to 50k</span></label>
                <label><input type="radio" name="budget" value="₹50k to ₹2L" /><span>₹50k to 2L</span></label>
                <label><input type="radio" name="budget" value="₹2L+" /><span>₹2L+</span></label>
              </fieldset>
              <div className="field">
                {" "}
                <textarea id="f-msg" name="message" rows="4" placeholder=" " />
                {" "}
                <label htmlFor="f-msg">Tell us about your goals (optional)</label>
                {" "}
              </div>
              <button type="submit" className="btn btn-primary btn-block magnetic">{"Send it over "}<i className="arr">→</i></button>
              <p className="form-note mono">No spam. We reply on WhatsApp within 24 hrs.</p>
              <div className="form-done" id="formDone" aria-live="polite">
                <div className="fd-check">
                  <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                </div>
                <h3>{"Got it, "}<span id="fdName">friend</span>!</h3>
                <p>We'll message you on WhatsApp within 24 hours.</p>
              </div>
            </form>
          </div>
        </section>
        <section className="sec faq">
          <div className="container faq-inner">
            <div className="sec-head reveal">
              <p className="kicker mono">Before you write</p>
              <h2>{"Quick "}<em className="serif">answers.</em></h2>
              <p className="sec-note"><a className="link" href="/faq">See all FAQs →</a></p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">What is the minimum ad budget to start?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      For most local businesses, ₹15,000 to ₹20,000 per month for ads is a good start. If your budget is too small for your goal, we will tell you in the audit.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How much do your services cost?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      It depends on the services you need. After the free audit, we send a clear monthly quote with no hidden charges. Ad spend is paid directly to Google, Meta and other platforms. It is separate from our fee.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How soon will I see results?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Ads usually bring leads in the first 7 to 10 days, and results become steady after 4 to 6 weeks. SEO, GEO and content take longer, usually 3 to 6 months.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do I have to sign a long contract?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>No. All plans are month to month. We want to earn your business every month.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
