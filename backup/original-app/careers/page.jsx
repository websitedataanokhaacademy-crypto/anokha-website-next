import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Careers in Digital Marketing | Anokha Academy",
  description: "Join Anokha Academy's team of performance marketers, content creators, designers and automation specialists.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Careers in Digital Marketing | Anokha Academy",
    description: "Join Anokha Academy's team of performance marketers, content creators, designers and automation specialists.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function CareersPage() {
  return (
    <>
      <Header />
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
              <span aria-current="page">Careers</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Careers</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Build brands that "}<em>feel anokha.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              We're a small, hands-on team that cares about real results. If you love marketing and want to learn fast, we'd like to hear from you.
            </p>
            <div className="hero-ctas load-in" style={{ "--d": ".3s" }}>
              <a href="mailto:hello@anokhaacademy.com?subject=Job%20application" className="btn btn-primary magnetic">
                {"Send your CV "}
                <i className="arr">→</i>
              </a>
            </div>
          </div>
        </section>
        <section className="sec">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">Why Anokha Academy</p>
              <h2>{"A place to do "}<em className="serif">your best work.</em></h2>
            </div>
            <div className="feat-grid feat-grid-4">
              <article className="feat reveal" style={{ "--rd": "0.00s" }}>
                <span className="n">01</span>
                <h3>Real accounts from day one</h3>
                <p>Work on live campaigns and real budgets, not dummy projects.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.06s" }}>
                <span className="n">02</span>
                <h3>Learn from practitioners</h3>
                <p>Everyone here runs campaigns. You learn by doing, with feedback.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.12s" }}>
                <span className="n">03</span>
                <h3>Small team, big ownership</h3>
                <p>Your work is visible, and your ideas get tried.</p>
              </article>
              <article className="feat reveal" style={{ "--rd": "0.18s" }}>
                <span className="n">04</span>
                <h3>Grow with the academy</h3>
                <p>Help teach what you know as Anokha Academy launches.</p>
              </article>
            </div>
          </div>
        </section>
        {" "}
        {/* Update this list with your current openings */}
        {" "}
        <section className="sec sec-tint">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">Roles we hire for</p>
                <h2>{"Don't see your role? "}<em className="serif">Write to us anyway.</em></h2>
              </div>
              <p className="sec-note">
                {"Email your CV and a few lines about yourself to "}
                <a className="link" href="mailto:hello@anokhaacademy.com">hello@anokhaacademy.com</a>
                .
              </p>
            </div>
            <div className="roles">
              <div className="role reveal">
                <b>Performance Marketing Executive</b>
                <span>{"Meta & Google Ads"}</span>
                <a className="link" href="mailto:hello@anokhaacademy.com?subject=Performance%20Marketing%20Executive">Apply →</a>
              </div>
              <div className="role reveal">
                <b>{"SEO & AI Search Specialist"}</b>
                <span>{"SEO, GEO & AEO"}</span>
                <a className="link" href="mailto:hello@anokhaacademy.com?subject=SEO%20%26%20AI%20Search%20Specialist">Apply →</a>
              </div>
              <div className="role reveal">
                <b>{"Content Creator & Video Editor"}</b>
                <span>{"Reels, shorts & scripts"}</span>
                <a className="link" href="mailto:hello@anokhaacademy.com?subject=Content%20Creator%20%26%20Video%20Editor">Apply →</a>
              </div>
              <div className="role reveal">
                <b>Graphic Designer</b>
                <span>{"Ads, social & landing pages"}</span>
                <a className="link" href="mailto:hello@anokhaacademy.com?subject=Graphic%20Designer">Apply →</a>
              </div>
              <div className="role reveal">
                <b>Marketing Automation Specialist</b>
                <span>{"CRM, WhatsApp & AI tools"}</span>
                <a className="link" href="mailto:hello@anokhaacademy.com?subject=Marketing%20Automation%20Specialist">Apply →</a>
              </div>
              <div className="role reveal">
                <b>Marketing Intern</b>
                <span>Learn across every channel</span>
                <a className="link" href="mailto:hello@anokhaacademy.com?subject=Marketing%20Intern">Apply →</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
