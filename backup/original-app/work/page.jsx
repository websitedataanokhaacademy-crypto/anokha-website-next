import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Case Studies and Results | Anokha Academy Digital Marketing",
  description: "Case studies from Anokha Academy's clients: lower cost per lead, more enquiries and more online sales.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Case Studies and Results | Anokha Academy Digital Marketing",
    description: "Case studies from Anokha Academy's clients: lower cost per lead, more enquiries and more online sales.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function WorkPage() {
  return (
    <>
      <Header active="work" />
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
              <span aria-current="page">Work</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Our work</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Real businesses. "}<em>Real numbers.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Some of the brands we have helped. See what the problem was, what we changed and what happened next.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact" className="btn btn-primary magnetic">{"Get results like these "}<i className="arr">→</i></a>
            </div>
          </div>
        </section>
        {" "}
        {/* Case studies: replace with your real client data before going live (content.py → CASES) */}
        {" "}
        <section className="sec">
          <div className="container">
            <div className="case-grid">
              <article className="case reveal" style={{ "--rd": "0.00s" }}>
                <div className="case-top">
                  {" "}
                  <small className="mono">Dental clinic chain · Delhi</small>
                  {" "}
                  <b className="case-metric">₹310 → ₹96</b>
                  <span className="case-label">cost per lead in 6 weeks</span>
                  <div className="case-tags">
                    <a href="/services/performance-marketing">Performance Marketing</a>
                    <a href="/services/landing-page-designing">Landing Page Designing</a>
                  </div>
                </div>
                <div className="case-body">
                  <div>
                    <h4>The challenge</h4>
                    <p>Boosted posts were bringing costly, low-quality leads. The clinic could not tell which ad brought which patient.</p>
                  </div>
                  <div>
                    <h4>What we did</h4>
                    <p>
                      We made new Meta lead ads for each treatment, built a fast landing page with WhatsApp booking, and started a weekly report.
                    </p>
                  </div>
                  <figure className="case-quote">
                    <blockquote>
                      "Our cost per lead dropped from ₹310 to ₹96 in six weeks. The weekly WhatsApp report is the only agency update I actually read."
                    </blockquote>
                    <figcaption>
                      <span className="av" style={{ "--h": "290" }}>RS</span>
                      <span><b>Rahul Sharma</b><small>Founder, dental clinic chain</small></span>
                    </figcaption>
                  </figure>
                </div>
              </article>
              <article className="case reveal" style={{ "--rd": "0.08s" }}>
                <div className="case-top">
                  {" "}
                  <small className="mono">Coaching institute · Patna</small>
                  {" "}
                  <b className="case-metric">2x</b>
                  <span className="case-label">admission enquiries in peak season</span>
                  <div className="case-tags">
                    <a href="/services/performance-marketing">Performance Marketing</a>
                    <a href="/services/marketing-automation">Marketing Automation</a>
                  </div>
                </div>
                <div className="case-body">
                  <div>
                    <h4>The challenge</h4>
                    <p>Enquiries came from calls, walk-ins and forms. Nobody knew which campaign was working.</p>
                  </div>
                  <div>
                    <h4>What we did</h4>
                    <p>
                      We ran Meta and Google ads for the admission season, connected every form to a CRM with instant WhatsApp replies, and tagged each lead by source.
                    </p>
                  </div>
                  <figure className="case-quote">
                    <blockquote>
                      "Admission enquiries doubled in our peak season. For the first time we knew exactly which ad brought which student."
                    </blockquote>
                    <figcaption>
                      <span className="av" style={{ "--h": "320" }}>KV</span>
                      <span><b>Kunal Verma</b><small>Owner, coaching institute</small></span>
                    </figcaption>
                  </figure>
                </div>
              </article>
              <article className="case reveal" style={{ "--rd": "0.00s" }}>
                <div className="case-top">
                  {" "}
                  <small className="mono">Real estate developer · Pune</small>
                  {" "}
                  <b className="case-metric">2.6x</b>
                  <span className="case-label">more enquiries on the same budget</span>
                  <div className="case-tags">
                    <a href="/services/landing-page-designing">Landing Page Designing</a>
                    <a href="/services/performance-marketing">Performance Marketing</a>
                  </div>
                </div>
                <div className="case-body">
                  <div>
                    <h4>The challenge</h4>
                    <p>Google Ads visitors landed on a slow, general website and left without enquiring.</p>
                  </div>
                  <div>
                    <h4>What we did</h4>
                    <p>
                      We designed a landing page for each project with floor plans, prices and call buttons. We also rebuilt the Google campaigns around buyer keywords.
                    </p>
                  </div>
                  <figure className="case-quote">
                    <blockquote>
                      "They rebuilt our landing page and Google campaigns together. Same budget, 2.6x more enquiries. Simple as that."
                    </blockquote>
                    <figcaption>
                      <span className="av" style={{ "--h": "260" }}>AM</span>
                      <span><b>Arjun Mehta</b><small>Director, real estate developer</small></span>
                    </figcaption>
                  </figure>
                </div>
              </article>
              <article className="case reveal" style={{ "--rd": "0.08s" }}>
                <div className="case-top">
                  {" "}
                  <small className="mono">Home decor brand · Surat</small>
                  {" "}
                  <b className="case-metric">5/week → 5/day</b>
                  <span className="case-label">Instagram store orders</span>
                  <div className="case-tags">
                    <a href="/services/ecommerce-marketing">Ecommerce Marketing</a>
                    <a href="/services/content-marketing">Content Marketing</a>
                  </div>
                </div>
                <div className="case-body">
                  <div>
                    <h4>The challenge</h4>
                    <p>The products were beautiful, but plain product photos were not stopping people or bringing sales.</p>
                  </div>
                  <div>
                    <h4>What we did</h4>
                    <p>We shot and edited reel-style ads, set up catalogue ads and retargeting, and added cart reminders.</p>
                  </div>
                  <figure className="case-quote">
                    <blockquote>
                      "They shot, edited and ran our reel ads. Our Instagram store went from five orders a week to five a day."
                    </blockquote>
                    <figcaption>
                      <span className="av" style={{ "--h": "275" }}>RA</span>
                      <span><b>Ritu Agarwal</b><small>Founder, home decor brand</small></span>
                    </figcaption>
                  </figure>
                </div>
              </article>
              <article className="case reveal" style={{ "--rd": "0.00s" }}>
                <div className="case-top">
                  {" "}
                  <small className="mono">B2B SaaS · Bengaluru</small>
                  {" "}
                  <b className="case-metric">31</b>
                  <span className="case-label">sales calls booked in one month</span>
                  <div className="case-tags">
                    <a href="/services/performance-marketing">Performance Marketing</a>
                    <a href="/services/content-marketing">Content Marketing</a>
                  </div>
                </div>
                <div className="case-body">
                  <div>
                    <h4>The challenge</h4>
                    <p>The sales team needed meetings with HR heads, but cold emails were getting ignored.</p>
                  </div>
                  <div>
                    <h4>What we did</h4>
                    <p>
                      We ran LinkedIn lead ads with a free practical guide as the offer, plus a short follow-up sequence that booked demos.
                    </p>
                  </div>
                  <figure className="case-quote">
                    <blockquote>
                      "Our LinkedIn campaign booked 31 sales calls with HR heads in one month. That had never happened before."
                    </blockquote>
                    <figcaption>
                      <span className="av" style={{ "--h": "310" }}>SG</span>
                      <span><b>Sneha Gupta</b><small>Co-founder, b2b saas</small></span>
                    </figcaption>
                  </figure>
                </div>
              </article>
            </div>
          </div>
        </section>
        <section className="sec sec-cta">
          <div className="container">
            <div className="cta-band on-purple reveal">
              <div className="ct-glow" aria-hidden="true" />
              <div>
                <h2>{"Your business could be "}<em className="serif">next.</em></h2>
                <p>Tell us where you are today. We'll show you what's realistic in the next 90 days.</p>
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
