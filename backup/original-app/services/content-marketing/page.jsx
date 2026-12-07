import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Content Marketing Services in India | Anokha Academy",
  description: "Reels, posts, blogs and videos that answer your customers' questions and build trust before they buy.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Content Marketing Services in India | Anokha Academy",
    description: "Reels, posts, blogs and videos that answer your customers' questions and build trust before they buy.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function ContentMarketingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"How many posts will I get every month?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It depends on your plan. Most clients get 12 to 20 pieces a month in different formats. We prefer fewer good posts over many weak ones.\"}}, {\"@type\": \"Question\", \"name\": \"Do you shoot videos too?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We write, shoot and edit reels and short videos. We can also give your team scripts to shoot on a phone.\"}}, {\"@type\": \"Question\", \"name\": \"When will I see results from content?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Likes and comments can grow in a few weeks. Leads from Google and social media usually take 3 to 6 months of regular posting.\"}}]}" }} />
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
              <span aria-current="page">Content Marketing</span>
            </nav>
            <span className="hero-ic load-in" style={{ "--d": ".05s" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" /></svg>
            </span>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Service</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>
              {"Content marketing that builds "}
              <em>trust before the sale.</em>
            </h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              People buy from brands they know and trust. We plan and make reels, posts, blogs and videos about the questions your customers really ask. Your brand looks helpful, not pushy.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="/contact?service=content-marketing" className="btn btn-primary magnetic">
                {"Get a free audit "}
                <i className="arr">→</i>
              </a>
              <a href="#included" className="btn btn-ghost magnetic">What's included</a>
            </div>
            <div className="good-for load-in" style={{ "--d": ".38s" }}>
              <span className="mono">Good for</span>
              <ul className="chips">
                <li>Personal brands</li>
                <li>D2C and retail</li>
                <li>B2B and SaaS</li>
                <li>Education</li>
              </ul>
            </div>
          </div>
        </section>
        <section className="sec" id="included">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What's included</p>
                <h2>{"Everything you get with "}<em className="serif">Content Marketing.</em></h2>
              </div>
              <p className="sec-note">
                Take the full package or only the parts you need. We will suggest the right mix in your free audit.
              </p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Content plan and calendar</h3>
                <p>Topics, formats and a monthly calendar you approve before we post.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Reels and short videos</h3>
                <p>We write the script, shoot and edit reels and YouTube Shorts.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Posts and carousels</h3>
                <p>Designs that people save and share.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>SEO blogs</h3>
                <p>Long articles that rank on Google and answer real questions.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>Case studies and free guides</h3>
                <p>Proof of your results and free resources that bring leads.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>One idea, many formats</h3>
                <p>We turn one idea into a reel, a post, an email and a blog.</p>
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
                <h3>Research</h3>
                <p>We study customer questions, competitor content and Google searches to find topics.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.1s" }}>
                <span className="step-n">02</span>
                <h3>Plan</h3>
                <p>Content topics and a monthly calendar that you approve first.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.2s" }}>
                <span className="step-n">03</span>
                <h3>Create and post</h3>
                <p>Scripts, shoots, editing, designs and blogs, posted on time.</p>
              </article>
              <article className="step reveal" style={{ "--rd": "0.3s" }}>
                <span className="step-n">04</span>
                <h3>Review</h3>
                <p>Every month we check what worked and make more of it.</p>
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
                  <li className="kpi"><span className="kpi-dot" />Reach and saves</li>
                  <li className="kpi"><span className="kpi-dot" />Engagement rate</li>
                  <li className="kpi"><span className="kpi-dot" />Visitors from Google</li>
                  <li className="kpi"><span className="kpi-dot" />Leads from content</li>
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
              <h2>{"Content Marketing, "}<em className="serif">answered.</em></h2>
              <p className="sec-note">
                {"More questions? "}
                <a className="link" href="/faq">See all FAQs</a>
                {" or message us on WhatsApp."}
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How many posts will I get every month?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      It depends on your plan. Most clients get 12 to 20 pieces a month in different formats. We prefer fewer good posts over many weak ones.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Do you shoot videos too?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>Yes. We write, shoot and edit reels and short videos. We can also give your team scripts to shoot on a phone.</p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">When will I see results from content?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Likes and comments can grow in a few weeks. Leads from Google and social media usually take 3 to 6 months of regular posting.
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
              <a href="/services/email-marketing" className="svc-card reveal" style={{ "--rd": "0.06s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                </span>
                <h3>Email Marketing</h3>
                <p>
                  Newsletters and automatic emails that welcome new customers, remind people about their cart and bring old buyers back.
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
                <h2>{"Ready to start with "}<em className="serif">Content Marketing?</em></h2>
                <p>Book a free 30-minute audit. We will show you what is working, where you are losing money and what to do first.</p>
              </div>
              <div className="hero-ctas">
                <a href="/contact?service=content-marketing" className="btn btn-white magnetic">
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
