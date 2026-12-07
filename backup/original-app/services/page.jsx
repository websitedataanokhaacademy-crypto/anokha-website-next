import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Digital Marketing Services in India | Anokha Academy",
  description: "14 digital marketing services in one place: ads, SEO, GEO, AEO, WhatsApp and email marketing, funnels, content and AI automation. Free audit.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Digital Marketing Services in India | Anokha Academy",
    description: "14 digital marketing services in one place: ads, SEO, GEO, AEO, WhatsApp and email marketing, funnels, content and AI automation. Free audit.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function ServicesPage() {
  return (
    <>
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
              <span aria-current="page">Services</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Services</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"14 services. "}<em>One growth team.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Ads, SEO, WhatsApp, funnels, AI tools and business advice. Pick one service or let us handle all of it. Every project starts with a free audit.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact" className="btn btn-primary magnetic">{"Get a free audit "}<i className="arr">→</i></a>
              <a href="#where-to-start" className="btn btn-ghost magnetic">Help me choose</a>
            </div>
            <nav className="jump load-in" style={{ "--d": ".38s" }} aria-label="Service categories">
              <a href="#growth">{"Strategy & Growth"}</a>
              <a href="#search">{"Search & AI Visibility"}</a>
              <a href="#funnels">{"Funnels & Automation"}</a>
              <a href="#content">{"Content & Engagement"}</a>
            </nav>
          </div>
        </section>
        <section className="sec">
          <div className="container">
            <div className="svc-group" id="growth">
              <div className="group-head reveal">
                <h2>{"Strategy & Growth"}</h2>
                <p>Business advice, ads and Google Maps listings that bring leads and sales.</p>
              </div>
              <div className="svc-grid">
                <a href="/services/business-consulting" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3.5 8h17v11.5h-17z M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8 M3.5 13h17 M11 13v2h2v-2" />
                    </svg>
                  </span>
                  <h3>Business Consulting</h3>
                  <p>One-on-one sessions to fix your offer, pricing and sales process before you spend more money on marketing.</p>
                  <span className="more">{"Learn more "}<i>→</i></span>
                </a>
                <a href="/services/performance-marketing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                  </span>
                  <h3>Performance Marketing</h3>
                  <p>Facebook, Instagram, Google, YouTube and LinkedIn ads, managed for one goal: more leads and sales.</p>
                  <span className="more">{"Learn more "}<i>→</i></span>
                </a>
                <a href="/services/ecommerce-marketing" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.8l2.2-7.5H6.4 M9 19.5h.01 M17 19.5h.01" /></svg>
                  </span>
                  <h3>Ecommerce Marketing</h3>
                  <p>Ads, product feeds, cart reminders and marketplace listings that help online stores sell more with better profit.</p>
                  <span className="more">{"Learn more "}<i>→</i></span>
                </a>
                <a href="/services/google-my-business" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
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
            <div className="svc-group" id="search">
              <div className="group-head reveal">
                <h2>{"Search & AI Visibility"}</h2>
                <p>Get found on Google. Get recommended by ChatGPT, Gemini and other AI tools.</p>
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
                <a href="/services/geo-services" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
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
                <a href="/services/aeo-services" className="svc-card reveal" style={{ "--rd": "0.12s" }}>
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
              </div>
            </div>
            <div className="svc-group" id="funnels">
              <div className="group-head reveal">
                <h2>{"Funnels & Automation"}</h2>
                <p>Pages, funnels and tools that turn visitors into customers on their own.</p>
              </div>
              <div className="svc-grid">
                <a href="/services/funnel-designing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                  </span>
                  <h3>Funnel Designing</h3>
                  <p>
                    We plan and build the full path from ad to sale, including the landing page, follow-ups and payment, so fewer leads are lost.
                  </p>
                  <span className="more">{"Learn more "}<i>→</i></span>
                </a>
                <a href="/services/landing-page-designing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                    </svg>
                  </span>
                  <h3>Landing Page Designing</h3>
                  <p>Fast, mobile-friendly landing pages with one clear goal. Made to turn ad visitors into leads and sales.</p>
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
              </div>
            </div>
            <div className="svc-group" id="content">
              <div className="group-head reveal">
                <h2>{"Content & Engagement"}</h2>
                <p>Content and messages that build trust and bring customers back.</p>
              </div>
              <div className="svc-grid">
                <a href="/services/content-marketing" className="svc-card reveal" style={{ "--rd": "0.00s" }}>
                  <span className="ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" />
                    </svg>
                  </span>
                  <h3>Content Marketing</h3>
                  <p>Reels, posts, blogs and videos that answer your customers' questions and build trust before they buy.</p>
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
          </div>
        </section>
        <section className="sec sec-tint" id="where-to-start">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">Where to start</p>
                <h2>{"Not sure what you need? "}<em className="serif">Start with your goal.</em></h2>
              </div>
              <p className="sec-note">Most clients start with two or three services. They add more once they see results.</p>
            </div>
            <div className="goals">
              <div className="goal reveal" style={{ "--rd": "0.00s" }}>
                <small className="mono">I want</small>
                <h3>More leads</h3>
                <p>Get more people who want to talk to you.</p>
                <div className="goal-links">
                  <a href="/services/performance-marketing">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                    </span>
                    Performance Marketing
                    <i>→</i>
                  </a>
                  <a href="/services/landing-page-designing">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                      </svg>
                    </span>
                    Landing Page Designing
                    <i>→</i>
                  </a>
                  <a href="/services/marketing-automation">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                      </svg>
                    </span>
                    Marketing Automation
                    <i>→</i>
                  </a>
                </div>
              </div>
              <div className="goal reveal" style={{ "--rd": "0.06s" }}>
                <small className="mono">I want</small>
                <h3>More online sales</h3>
                <p>Sell more and get buyers to come back.</p>
                <div className="goal-links">
                  <a href="/services/ecommerce-marketing">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 4h2.2l2.3 11h10.8l2.2-7.5H6.4 M9 19.5h.01 M17 19.5h.01" />
                      </svg>
                    </span>
                    Ecommerce Marketing
                    <i>→</i>
                  </a>
                  <a href="/services/email-marketing">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                    </span>
                    Email Marketing
                    <i>→</i>
                  </a>
                  <a href="/services/whatsapp-marketing">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                      </svg>
                    </span>
                    WhatsApp Marketing
                    <i>→</i>
                  </a>
                </div>
              </div>
              <div className="goal reveal" style={{ "--rd": "0.12s" }}>
                <small className="mono">I want</small>
                <h3>Get found on Google and AI</h3>
                <p>Show up when people search or ask AI.</p>
                <div className="goal-links">
                  <a href="/services/seo-services">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                      </svg>
                    </span>
                    SEO Services
                    <i>→</i>
                  </a>
                  <a href="/services/geo-services">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 4.5h16v11H9.5L5 19.5v-4H4z M12 7l.9 2 2.1.9-2.1.9-.9 2.2-.9-2.2L9 9.9l2.1-.9z" />
                      </svg>
                    </span>
                    GEO Services
                    <i>→</i>
                  </a>
                  <a href="/services/aeo-services">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z M9.6 9.5a2.4 2.4 0 1 1 3.2 2.3c-.5.2-.8.6-.8 1.1v.6 M12 16.2h.01" />
                      </svg>
                    </span>
                    AEO Services
                    <i>→</i>
                  </a>
                </div>
              </div>
              <div className="goal reveal" style={{ "--rd": "0.18s" }}>
                <small className="mono">I want</small>
                <h3>A clear growth plan</h3>
                <p>Know what to fix first and where to spend.</p>
                <div className="goal-links">
                  <a href="/services/business-consulting">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3.5 8h17v11.5h-17z M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8 M3.5 13h17 M11 13v2h2v-2" />
                      </svg>
                    </span>
                    Business Consulting
                    <i>→</i>
                  </a>
                  <a href="/services/funnel-designing">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                    </span>
                    Funnel Designing
                    <i>→</i>
                  </a>
                  <a href="/services/ai-marketing-system">
                    <span className="mega-ic">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
                      </svg>
                    </span>
                    A.I. Marketing System
                    <i>→</i>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="sec sec-cta">
          <div className="container">
            <div className="cta-band on-purple reveal">
              <div className="ct-glow" aria-hidden="true" />
              <div>
                <h2>{"Let's build your "}<em className="serif">growth plan.</em></h2>
                <p>Tell us your goal and budget. We will suggest the right services for you, even if you need only one.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact" className="btn btn-white magnetic">{"Get a free growth audit "}<i className="arr">→</i></a>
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
