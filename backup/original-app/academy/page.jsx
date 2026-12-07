import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Offline Digital Marketing Course | Anokha Academy",
  description: "Offline digital marketing classes by Anokha Academy. Small batches, real ad accounts and easy Hinglish teaching. Coming soon.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Offline Digital Marketing Course | Anokha Academy",
    description: "Offline digital marketing classes by Anokha Academy. Small batches, real ad accounts and easy Hinglish teaching. Coming soon.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function AcademyPage() {
  return (
    <>
      <Header active="academy" />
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
              <span aria-current="page">Academy</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Anokha Academy</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Offline classroom training. "}<em>Coming soon.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              We're building an in-person program where you learn digital marketing hands-on, with a mentor in the room. Have a question? Send it below and we'll reply on WhatsApp.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="#query" className="btn btn-primary magnetic">{"Ask a question "}<i className="arr">→</i></a>
            </div>
          </div>
        </section>
        <section className="academy sec-flush" id="query">
          <div className="container">
            <div className="soon-grid">
              <div className="soon-card on-purple reveal">
                <div className="soon-top">
                  <span className="tag tag-white mono">Offline · In-person</span>
                  <span className="soon-live mono"><i />{" Admissions opening soon"}</span>
                </div>
                <div className="soon-word" aria-hidden="true"><span>Coming</span><em className="serif">soon.</em></div>
                <div className="classroom" aria-hidden="true">
                  <div className="board"><span className="mono">Meta Ads · Day 1</span></div>
                  <div className="seats-grid">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <ul className="plan">
                  <li><b>Classroom sessions</b><span>Learn face-to-face with a mentor</span></li>
                  <li><b>Small batches</b><span>So every question gets answered</span></li>
                  <li><b>Real ad accounts</b><span>Practice on live campaigns</span></li>
                  <li><b>All major platforms</b><span>{"Meta, Google, YouTube & LinkedIn"}</span></li>
                </ul>
                <img src="/assets/logo-mark.png" alt="" className="soon-mark" aria-hidden="true" />
              </div>
              <form className="query-card reveal" id="queryForm" style={{ "--rd": ".1s" }} noValidate>
                <div className="qc-head">
                  <span className="qc-ic" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9.5 9.5a2.5 2.5 0 1 1 3.3 2.4c-.5.2-.8.6-.8 1.1v.5 M12 16h.01" />
                    </svg>
                  </span>
                  <div>
                    <h3>Have a question about the training?</h3>
                    <p>Ask about dates, location, fees or anything else. We will reply on WhatsApp.</p>
                  </div>
                </div>
                <div className="field">
                  {" "}
                  <input id="q-name" name="name" type="text" placeholder=" " required autoComplete="name" />
                  {" "}
                  <label htmlFor="q-name">Your name</label>
                  {" "}
                </div>
                <div className="field-row">
                  <div className="field">
                    {" "}
                    <input id="q-phone" name="phone" type="tel" placeholder=" " required autoComplete="tel" inputMode="tel" />
                    {" "}
                    <label htmlFor="q-phone">WhatsApp number</label>
                    {" "}
                  </div>
                  <div className="field">
                    {" "}
                    <input id="q-city" name="city" type="text" placeholder=" " autoComplete="address-level2" />
                    {" "}
                    <label htmlFor="q-city">City</label>
                    {" "}
                  </div>
                </div>
                <div className="field">
                  {" "}
                  <textarea id="q-msg" name="query" rows="4" placeholder=" " required />
                  {" "}
                  <label htmlFor="q-msg">Your query</label>
                  {" "}
                </div>
                <button type="submit" className="btn btn-primary btn-block magnetic">{"Send query "}<i className="arr">→</i></button>
                <p className="form-note mono">No spam. We reply on WhatsApp.</p>
                <div className="form-done" id="queryDone" aria-live="polite">
                  <div className="fd-check">
                    <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </div>
                  <h3>{"Thanks, "}<span id="qdName">friend</span>!</h3>
                  <p>We've got your query and will reply on WhatsApp soon.</p>
                </div>
              </form>
            </div>
          </div>
        </section>
        <section className="sec sec-tint">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">What you'll learn</p>
                <h2>{"Taught by people who "}<em className="serif">do this every day.</em></h2>
              </div>
              <p className="sec-note">This is the planned course. We will share the final modules when admissions open.</p>
            </div>
            <div className="feat-grid">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>{"Meta & Google Ads"}</h3>
                <p>Plan, launch and optimise campaigns on real ad accounts.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>{"SEO, GEO & AEO"}</h3>
                <p>Rank on Google and get recommended by AI assistants.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>{"Content & reels"}</h3>
                <p>Hooks, scripts, shooting and editing on a phone.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">04</span>
                <h3>{"WhatsApp & email"}</h3>
                <p>Broadcasts, flows and automations that sell.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">05</span>
                <h3>{"Funnels & landing pages"}</h3>
                <p>Build pages that turn clicks into leads.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">06</span>
                <h3>AI marketing tools</h3>
                <p>Use AI to plan, create and report faster.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="sec faq">
          <div className="container faq-inner">
            <div className="sec-head reveal">
              <p className="kicker mono">FAQ</p>
              <h2>{"About the "}<em className="serif">academy.</em></h2>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">When does the offline training start?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      We are planning the first batch now. Send your question from the Academy page and we will share dates, location and fees on WhatsApp when admissions open.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">Will the training be online or offline?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Offline. Classes happen in a classroom with a mentor. We teach in easy Hinglish, and complete beginners are welcome.
                    </p>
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
