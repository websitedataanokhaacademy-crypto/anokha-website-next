import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Digital Marketing FAQ | Anokha Academy",
  description: "Answers to common questions about Anokha Academy's digital marketing services, pricing, results and offline academy.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Digital Marketing FAQ | Anokha Academy",
    description: "Answers to common questions about Anokha Academy's digital marketing services, pricing, results and offline academy.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function FaqPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"FAQPage\", \"mainEntity\": [{\"@type\": \"Question\", \"name\": \"What does Anokha Academy do?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Anokha Academy is a digital marketing agency and business consultancy. We help business owners with strategy, and we run ads, SEO, AI search, content, WhatsApp and email marketing, funnels and automation. We are also starting an offline academy to teach these skills.\"}}, {\"@type\": \"Question\", \"name\": \"Which industries do you work with?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Clinics, coaching institutes, real estate, D2C and online stores, local businesses and B2B companies. If your customers are online, we can help.\"}}, {\"@type\": \"Question\", \"name\": \"How do we start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Book a free 30-minute growth audit. We look at your current marketing and tell you what is working, where you are losing money and what we would do first.\"}}, {\"@type\": \"Question\", \"name\": \"Do you work with clients in other cities?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Yes. We work with businesses across India on phone calls, video calls and WhatsApp.\"}}, {\"@type\": \"Question\", \"name\": \"What is the minimum ad budget to start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"For most local businesses, ₹15,000 to ₹20,000 per month for ads is a good start. If your budget is too small for your goal, we will tell you in the audit.\"}}, {\"@type\": \"Question\", \"name\": \"How much do your services cost?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"It depends on the services you need. After the free audit, we send a clear monthly quote with no hidden charges. Ad spend is paid directly to Google, Meta and other platforms. It is separate from our fee.\"}}, {\"@type\": \"Question\", \"name\": \"How soon will I see results?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Ads usually bring leads in the first 7 to 10 days, and results become steady after 4 to 6 weeks. SEO, GEO and content take longer, usually 3 to 6 months.\"}}, {\"@type\": \"Question\", \"name\": \"Do I have to sign a long contract?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"No. All plans are month to month. We want to earn your business every month.\"}}, {\"@type\": \"Question\", \"name\": \"Who owns the ad accounts and creatives?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You do, 100%. Ad accounts, pixels, pages and creatives stay in your name. If you leave, you take everything with you.\"}}, {\"@type\": \"Question\", \"name\": \"How will you report results?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"You get a short update on WhatsApp every week and a review call every month. We report leads, sales and cost per result, not just reach.\"}}, {\"@type\": \"Question\", \"name\": \"When does the offline training start?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"We are planning the first batch now. Send your question from the Academy page and we will share dates, location and fees on WhatsApp when admissions open.\"}}, {\"@type\": \"Question\", \"name\": \"Will the training be online or offline?\", \"acceptedAnswer\": {\"@type\": \"Answer\", \"text\": \"Offline. Classes happen in a classroom with a mentor. We teach in easy Hinglish, and complete beginners are welcome.\"}}]}" }} />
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
              <span aria-current="page">FAQ</span>
            </nav>
            <p className="kicker mono load-in" style={{ "--d": ".08s" }}>FAQ</p>
            <h1 className="page-title load-in" style={{ "--d": ".14s" }}>{"Questions we "}<em>get every week.</em></h1>
            <p className="page-lead load-in" style={{ "--d": ".22s" }}>
              Simple answers about how we work, pricing, results and the academy. Can't find your question? Message us on WhatsApp. A real person will reply.
            </p>
          </div>
        </section>
        <section className="sec sec-flush">
          <div className="container faq-page">
            <div className="faq-group">
              <h2 className="reveal">General</h2>
              <div className="acc reveal" style={{ "--rd": ".1s" }}>
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">What does Anokha Academy do?<span className="acc-ic" /></button>
                  <div className="acc-a">
                    <div>
                      <p>
                        Anokha Academy is a digital marketing agency and business consultancy. We help business owners with strategy, and we run ads, SEO, AI search, content, WhatsApp and email marketing, funnels and automation. We are also starting an offline academy to teach these skills.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">Which industries do you work with?<span className="acc-ic" /></button>
                  <div className="acc-a">
                    <div>
                      <p>
                        Clinics, coaching institutes, real estate, D2C and online stores, local businesses and B2B companies. If your customers are online, we can help.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">How do we start?<span className="acc-ic" /></button>
                  <div className="acc-a">
                    <div>
                      <p>
                        Book a free 30-minute growth audit. We look at your current marketing and tell you what is working, where you are losing money and what we would do first.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">
                    Do you work with clients in other cities?
                    <span className="acc-ic" />
                  </button>
                  <div className="acc-a">
                    <div>
                      <p>Yes. We work with businesses across India on phone calls, video calls and WhatsApp.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="faq-group">
              <h2 className="reveal">Services and pricing</h2>
              <div className="acc reveal" style={{ "--rd": ".1s" }}>
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">
                    What is the minimum ad budget to start?
                    <span className="acc-ic" />
                  </button>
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
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">
                    Who owns the ad accounts and creatives?
                    <span className="acc-ic" />
                  </button>
                  <div className="acc-a">
                    <div>
                      <p>
                        You do, 100%. Ad accounts, pixels, pages and creatives stay in your name. If you leave, you take everything with you.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="acc-item">
                  <button className="acc-q" aria-expanded="false">How will you report results?<span className="acc-ic" /></button>
                  <div className="acc-a">
                    <div>
                      <p>
                        You get a short update on WhatsApp every week and a review call every month. We report leads, sales and cost per result, not just reach.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="faq-group">
              <h2 className="reveal">Academy</h2>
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
                  <button className="acc-q" aria-expanded="false">
                    Will the training be online or offline?
                    <span className="acc-ic" />
                  </button>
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
          </div>
        </section>
        <section className="sec sec-cta">
          <div className="container">
            <div className="cta-band on-purple reveal">
              <div className="ct-glow" aria-hidden="true" />
              <div>
                <h2>{"Still have "}<em className="serif">questions?</em></h2>
                <p>Ask us anything on WhatsApp, or book a free audit and we'll answer them on the call.</p>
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
