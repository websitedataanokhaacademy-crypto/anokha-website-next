import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Terms of Service | Anokha Academy",
  description: "The terms that apply when you use the Anokha Academy website and services.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Terms of Service | Anokha Academy",
    description: "The terms that apply when you use the Anokha Academy website and services.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function TermsPage() {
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
              <span aria-current="page">Terms of Service</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Legal</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>Terms of Service</h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              The terms that apply when you use the Anokha Academy website and services.
            </p>
          </div>
        </section>
        {" "}
        {/* Template text. Have it reviewed by a legal professional before going live */}
        {" "}
        <section className="sec sec-flush">
          <div className="container">
            <article className="legal">
              <p className="mono legal-date">Last updated: November 2026</p>
              <h2>Using this website</h2>
              <p>By using this website you agree to these terms. The content is for general information and may change without notice.</p>
              <h2>Our services</h2>
              <p>
                The scope, deliverables, fees and timelines for any service are agreed in writing (proposal, quote or agreement) before work begins. That written agreement takes priority over this page.
              </p>
              <h2>{"Fees & ad spend"}</h2>
              <p>
                Our fees are separate from advertising spend, which is paid directly to the platforms (Meta, Google, LinkedIn and others). Platform charges, such as WhatsApp messaging fees, are also billed separately.
              </p>
              <h2>Results</h2>
              <p>
                We work hard to improve your results, but marketing outcomes depend on many factors outside our control, including platforms, competition, your offer and market conditions. We do not guarantee specific rankings, leads or revenue.
              </p>
              <h2>Ownership</h2>
              <p>
                Ad accounts, pixels, pages and creatives made for you belong to you once the related invoices are paid. We may show anonymised results in our portfolio unless you ask us not to.
              </p>
              <h2>Cancellation</h2>
              <p>
                Service plans are month-to-month unless agreed otherwise in writing. Please give notice before your next billing cycle to cancel.
              </p>
              <h2>Limitation of liability</h2>
              <p>
                To the extent permitted by law, Anokha Academy is not liable for indirect or consequential losses arising from use of this website or our services.
              </p>
              <h2>Contact</h2>
              <p>
                {"Questions about these terms? Email "}
                <a className="link" href="mailto:hello@anokhaacademy.com">hello@anokhaacademy.com</a>
                .
              </p>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
