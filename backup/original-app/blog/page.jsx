import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Digital Marketing Blog: Simple Guides | Anokha Academy",
  description: "Practical digital marketing guides from Anokha Academy: SEO, GEO, AEO, WhatsApp marketing, landing pages, Google Business Profile and marketing automation.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Digital Marketing Blog: Simple Guides | Anokha Academy",
    description: "Practical digital marketing guides from Anokha Academy: SEO, GEO, AEO, WhatsApp marketing, landing pages, Google Business Profile and marketing automation.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function BlogPage() {
  return (
    <>
      <Header active="blog" />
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
              <span aria-current="page">Blog</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Blog</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Marketing ideas you can "}<em>use this week.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Simple guides on ads, SEO, AI search, WhatsApp, funnels and automation. Written by people who run campaigns every day.
            </p>
          </div>
        </section>
        <section className="sec sec-flush">
          <div className="container">
            <div className="blog-featured">
              <a href="/blog/what-is-geo-generative-engine-optimization" className="post-card post-card-lg reveal" data-cat="geo-services" style={{ "--rd": "0.00s" }}>
                <div className="post-cover post-cover-lg" style={{ "--h": "275" }} aria-hidden="true">
                  <span className="pc-ring" />
                  <span className="pc-ring pc-ring-2" />
                  <span className="pc-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 4.5h16v11H9.5L5 19.5v-4H4z M12 7l.9 2 2.1.9-2.1.9-.9 2.2-.9-2.2L9 9.9l2.1-.9z" />
                    </svg>
                  </span>
                  <span className="pc-tag">GEO Services</span>
                </div>
                <div className="post-card-body">
                  <span className="post-meta mono">24 Nov 2026 · 3 min read</span>
                  <h3>What is GEO? How to get your brand recommended by ChatGPT, Gemini and Perplexity</h3>
                  <p>
                    More people now ask AI tools what to buy. Learn what GEO (Generative Engine Optimization) is, how it works and 5 things you can do this month.
                  </p>
                  <span className="more">{"Read article "}<i>→</i></span>
                </div>
              </a>
            </div>
            <div className="blog-filter reveal" role="group" aria-label="Filter articles by topic">
              <button className="bf on" data-f="all" aria-pressed="true">All</button>
              <button className="bf" data-f="geo-services" aria-pressed="false">GEO Services</button>
              <button className="bf" data-f="aeo-services" aria-pressed="false">AEO Services</button>
              <button className="bf" data-f="whatsapp-marketing" aria-pressed="false">WhatsApp Marketing</button>
              <button className="bf" data-f="landing-page-designing" aria-pressed="false">Landing Page Designing</button>
              <button className="bf" data-f="google-my-business" aria-pressed="false">Google My Business</button>
              <button className="bf" data-f="marketing-automation" aria-pressed="false">Marketing Automation</button>
            </div>
            <div className="post-grid" id="postGrid">
              <a href="/blog/seo-vs-aeo-vs-geo" className="post-card reveal" data-cat="aeo-services" style={{ "--rd": "0.00s" }}>
                <div className="post-cover" style={{ "--h": "275" }} aria-hidden="true">
                  <span className="pc-ring" />
                  <span className="pc-ring pc-ring-2" />
                  <span className="pc-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z M9.6 9.5a2.4 2.4 0 1 1 3.2 2.3c-.5.2-.8.6-.8 1.1v.6 M12 16.2h.01" />
                    </svg>
                  </span>
                  <span className="pc-tag">AEO Services</span>
                </div>
                <div className="post-card-body">
                  <span className="post-meta mono">17 Nov 2026 · 3 min read</span>
                  <h3>SEO vs AEO vs GEO: what is the difference and which one do you need?</h3>
                  <p>
                    Three short names, one goal: getting found. A simple guide to how SEO, AEO and GEO are different, and how to decide where to spend your budget.
                  </p>
                  <span className="more">{"Read article "}<i>→</i></span>
                </div>
              </a>
              <a href="/blog/whatsapp-business-app-vs-api" className="post-card reveal" data-cat="whatsapp-marketing" style={{ "--rd": "0.06s" }}>
                <div className="post-cover" style={{ "--h": "312" }} aria-hidden="true">
                  <span className="pc-ring" />
                  <span className="pc-ring pc-ring-2" />
                  <span className="pc-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                    </svg>
                  </span>
                  <span className="pc-tag">WhatsApp Marketing</span>
                </div>
                <div className="post-card-body">
                  <span className="post-meta mono">10 Nov 2026 · 3 min read</span>
                  <h3>WhatsApp Business App vs WhatsApp Business API: which one does your business need?</h3>
                  <p>
                    The free app works well for many small businesses, until it doesn't. Here is how the app and the API are different, and the signs that you need to upgrade.
                  </p>
                  <span className="more">{"Read article "}<i>→</i></span>
                </div>
              </a>
              <a href="/blog/landing-page-mistakes-wasting-ad-budget" className="post-card reveal" data-cat="landing-page-designing" style={{ "--rd": "0.12s" }}>
                <div className="post-cover" style={{ "--h": "288" }} aria-hidden="true">
                  <span className="pc-ring" />
                  <span className="pc-ring pc-ring-2" />
                  <span className="pc-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                    </svg>
                  </span>
                  <span className="pc-tag">Landing Page Designing</span>
                </div>
                <div className="post-card-body">
                  <span className="post-meta mono">30 Oct 2026 · 3 min read</span>
                  <h3>7 landing page mistakes that waste your ad budget</h3>
                  <p>
                    Your ads may be fine. The page they open may be the problem. Here are 7 common mistakes we see every week, and how to fix each one.
                  </p>
                  <span className="more">{"Read article "}<i>→</i></span>
                </div>
              </a>
              <a href="/blog/google-business-profile-checklist" className="post-card reveal" data-cat="google-my-business" style={{ "--rd": "0.00s" }}>
                <div className="post-cover" style={{ "--h": "300" }} aria-hidden="true">
                  <span className="pc-ring" />
                  <span className="pc-ring pc-ring-2" />
                  <span className="pc-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 21s-7-6.2-7-11.2a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5" />
                    </svg>
                  </span>
                  <span className="pc-tag">Google My Business</span>
                </div>
                <div className="post-card-body">
                  <span className="post-meta mono">21 Oct 2026 · 3 min read</span>
                  <h3>How to rank higher on Google Maps: a Google Business Profile checklist</h3>
                  <p>
                    For local businesses, Google Maps often matters more than the website. Use this simple checklist to set up your profile the right way.
                  </p>
                  <span className="more">{"Read article "}<i>→</i></span>
                </div>
              </a>
              <a href="/blog/speed-to-lead-follow-up" className="post-card reveal" data-cat="marketing-automation" style={{ "--rd": "0.06s" }}>
                <div className="post-cover" style={{ "--h": "288" }} aria-hidden="true">
                  <span className="pc-ring" />
                  <span className="pc-ring pc-ring-2" />
                  <span className="pc-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                    </svg>
                  </span>
                  <span className="pc-tag">Marketing Automation</span>
                </div>
                <div className="post-card-body">
                  <span className="post-meta mono">12 Oct 2026 · 3 min read</span>
                  <h3>Speed to lead: why fast follow-up matters more than a bigger ad budget</h3>
                  <p>
                    You paid for that lead. Every hour you wait to reply, it gets colder. Here is how to reply in minutes without hiring more people.
                  </p>
                  <span className="more">{"Read article "}<i>→</i></span>
                </div>
              </a>
            </div>
            {" "}
            <p className="blog-empty" id="blogEmpty" hidden>No other articles on this topic yet. The article above may help.</p>
            {" "}
          </div>
        </section>
        <section className="sec sec-cta">
          <div className="container">
            <div className="cta-band on-purple reveal">
              <div className="ct-glow" aria-hidden="true" />
              <div>
                <h2>{"Want this done "}<em className="serif">for you?</em></h2>
                <p>Book a free 30-minute growth audit and we'll tell you which of these ideas matter most for your business.</p>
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
