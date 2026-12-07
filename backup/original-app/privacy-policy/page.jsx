import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy | Anokha Academy",
  description: "How Anokha Academy collects, uses and protects your personal information.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Privacy Policy | Anokha Academy",
    description: "How Anokha Academy collects, uses and protects your personal information.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function PrivacyPolicyPage() {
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
              <span aria-current="page">Privacy Policy</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>Legal</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>Privacy Policy</h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              How Anokha Academy collects, uses and protects your personal information.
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
              <h2>Information we collect</h2>
              <p>
                When you fill in a form on this website or message us, we collect the details you share, such as your name, phone/WhatsApp number, email address, business name, budget range and message.
              </p>
              <p>
                Like most websites, we may also collect basic usage data (pages visited, device and browser type) through analytics and advertising tools.
              </p>
              <h2>How we use it</h2>
              <p>To reply to your enquiry, schedule your free audit, share proposals and provide the services you sign up for.</p>
              <p>
                To improve our website and marketing. If you agree, we may also send you updates from time to time. You can say no at any time.
              </p>
              <h2>Sharing</h2>
              <p>
                We don't sell your personal information. We share it only with tools and service providers that help us run our business (for example messaging, email, CRM and analytics platforms), or when required by law.
              </p>
              <h2>{"Cookies & tracking"}</h2>
              <p>
                This website may use cookies and tracking pixels (such as Google Analytics and Meta Pixel) to understand visits and measure advertising. You can block cookies in your browser settings.
              </p>
              <h2>{"Data security & retention"}</h2>
              <p>
                We take reasonable steps to protect your information and keep it only as long as needed for the purposes above or as required by law.
              </p>
              <h2>Your rights</h2>
              <p>
                {"You can ask us to access, correct or delete your personal information by writing to "}
                <a className="link" href="mailto:hello@anokhaacademy.com">hello@anokhaacademy.com</a>
                .
              </p>
              <h2>Contact</h2>
              <p>
                {"Questions about this policy? Email "}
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
