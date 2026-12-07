import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Page not found | Anokha Academy",
  description: "This page doesn't exist.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Page not found | Anokha Academy",
    description: "This page doesn't exist.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="page-hero nf">
          <div className="hero-bg" aria-hidden="true">
            <div className="grid-lines" />
            <div className="blob b1" />
          </div>
          <div className="container">
            <b className="nf-code grad load-in">404</b>
            <h1 className="page-title load-in" style={{ "--d": ".1s" }}>{"This page took a "}<em>wrong turn.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".18s" }}>The page you're looking for doesn't exist or has moved.</p>
            <div className="hero-ctas load-in" style={{ "--d": ".26s" }}>
              <a href="/" className="btn btn-primary magnetic">{"Back to home "}<i className="arr">→</i></a>
              <a href="/services" className="btn btn-ghost magnetic">Browse services</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
