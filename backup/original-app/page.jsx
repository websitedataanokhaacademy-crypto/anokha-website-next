import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Anokha Academy | Digital Marketing Agency for Leads and Sales",
  description: "Anokha Academy is a digital marketing agency in India for ads, SEO, WhatsApp marketing, funnels and AI automation. Get more leads and sales. Book a free audit.",
  openGraph: {
    siteName: "Anokha Academy",
    title: "Anokha Academy | Digital Marketing Agency for Leads and Sales",
    description: "Digital marketing agency for ads, SEO, WhatsApp marketing, funnels and AI automation. Book a free growth audit.",
    images: [
      "/assets/logo-horizontal.png"
    ]
  }
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\"@context\": \"https://schema.org\", \"@type\": \"Organization\", \"name\": \"Anokha Academy\", \"alternateName\": \"Anokha\", \"description\": \"Anokha Academy is a digital marketing agency in India for ads, SEO, WhatsApp marketing, funnels and AI automation, with an offline digital marketing academy.\", \"email\": \"hello@anokhaacademy.com\"}" }} />
      <Header active="home" />
      <main id="top">
        {" "}
        {/* ============ HERO ============ */}
        {" "}
        <section className="hero" id="hero">
          <div className="hero-bg" aria-hidden="true">
            {" "}
            <div className="grid-lines" />
            {" "}
            <div className="blob b1" />
            {" "}
            <div className="blob b2" />
            {" "}
            <div className="spot" id="spot" />
            {" "}
          </div>
          <div className="container hero-inner">
            <div className="hero-copy">
              {" "}
              <p className="eyebrow mono load-in" style={{ "--d": ".05s" }}>
                <span className="live-dot" />
                {" Digital marketing agency for growing businesses "}
              </p>
              {" "}
              <h1 className="hero-title">
                <span className="line"><span>Digital marketing</span></span>
                <span className="line"><span>that brings real</span></span>
                <span className="line">
                  <span>
                    <em className="serif grad">leads and sales.</em>
                    {" "}
                    <svg className="scribble" viewBox="0 0 320 30" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M4 22 C 60 6, 120 4, 180 12 S 280 26, 316 8" />
                    </svg>
                    {" "}
                  </span>
                </span>
              </h1>
              <p className="hero-sub load-in" style={{ "--d": ".65s" }}>
                {" Anokha Academy is a digital marketing agency. We run ads, SEO, WhatsApp marketing, funnels and AI automation for growing businesses. Soon we will also teach these skills in our offline classroom. "}
              </p>
              <div className="hero-ctas load-in" style={{ "--d": ".75s" }}>
                <a href="#contact" className="btn btn-primary magnetic">{"Get a free growth audit "}<i className="arr">→</i></a>
                <a href="#services" className="btn btn-ghost magnetic">
                  <span className="play-ic">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 12h12M13 7l5 5-5 5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  {" Explore services "}
                </a>
              </div>
              <div className="proof load-in" style={{ "--d": ".85s" }}>
                <div className="avatars" aria-hidden="true">
                  <span style={{ "--h": "285" }}>RS</span>
                  <span style={{ "--h": "320" }}>PK</span>
                  <span style={{ "--h": "260" }}>AM</span>
                  <span style={{ "--h": "300" }}>NJ</span>
                </div>
                <div>
                  <div className="stars" aria-label="Rated 4.9 out of 5">{"★★★★★ "}<b>4.9</b></div>
                  {" "}
                  <small>{"from 120+ founders & business owners"}</small>
                  {" "}
                </div>
              </div>
            </div>
            {/* Visual: interactive ad demo */}
            <div className="hero-visual" id="heroVisual" style={{ "--dur": "6000ms" }}>
              {" "}
              <div className="hv-logo" data-depth="0.5" aria-hidden="true">
                <div className="hv-glow" />
                <span className="hv-ring r1" />
                <span className="hv-ring r2" />
                <span className="hv-ring r3" />
              </div>
              {" "}
              <div className="hv-badge" data-depth="1.6" aria-hidden="true">
                <svg viewBox="0 0 120 120">
                  {" "}
                  <defs><path id="circ" d="M60 60 m-46 0 a46 46 0 1 1 92 0 a46 46 0 1 1 -92 0" /></defs>
                  {" "}
                  <text><textPath href="#circ">{"RESULTS, NOT REACH ✦ RESULTS, NOT REACH ✦ "}</textPath></text>
                </svg>
                <img src="/assets/logo-mark.png" alt="" />
              </div>
              {" "}
              <div className="phone-wrap" aria-hidden="true">
                <div className="phone" id="phone" data-p="meta">
                  <div className="screen" id="screen">
                    {" "}
                    <div className="island" />
                    {" "}
                    <div className="status"><span>9:41</span><span className="st-r"><i /><i /><i /><b /></span></div>
                    {" "}
                    {/* Meta: Instagram reel ad */}
                    {" "}
                    <div className="scr scr-meta is-active" data-p="meta">
                      {" "}
                      <div className="ig-progress"><i /></div>
                      {" "}
                      <div className="ig-top">
                        <span className="ig-av">yb</span>
                        <div><b>yourbrand</b><small>Sponsored</small></div>
                        <span className="ig-more">•••</span>
                      </div>
                      {" "}
                      <div className="ig-creative">
                        {" "}
                        <span className="ig-chip">Festive drop</span>
                        {" "}
                        <strong>40%<em>off</em></strong>
                        <p>Handcrafted kurtas · Free shipping</p>
                      </div>
                      {" "}
                      <div className="ig-orbs"><i /><i /><i /></div>
                      {" "}
                      <div className="ig-side">
                        <span>
                          <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
                          <b id="igLikes">12.4k</b>
                        </span>
                        <span>
                          <svg viewBox="0 0 24 24"><path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z" /></svg>
                          <b>318</b>
                        </span>
                        <span>
                          <svg viewBox="0 0 24 24"><path d="M21 3L3 10.5l7 2.5 2.5 7z M10 13l5-5" /></svg>
                          <b>1.2k</b>
                        </span>
                      </div>
                      {" "}
                      <p className="ig-cap">
                        <b>yourbrand</b>
                        {" Diwali collection is live, only till Sunday. Tap to shop before sizes run out."}
                      </p>
                      {" "}
                      <span className="ig-cta" data-tap="">{"Shop now "}<i>›</i></span>
                      {" "}
                    </div>
                    {" "}
                    {/* Google: search ad */}
                    {" "}
                    <div className="scr scr-google" data-p="google">
                      <div className="g-search">
                        <svg viewBox="0 0 24 24">
                          <path d="M20 10.5h-8v3.2h4.6A5 5 0 1 1 15.4 8l2.3-2.3A8.2 8.2 0 1 0 20.2 12c0-.5 0-1-.2-1.5z" />
                        </svg>
                        <span id="gQuery" />
                        <i className="caret" />
                      </div>
                      <div className="g-tabs"><span className="on">All</span><span>Maps</span><span>Images</span><span>Videos</span></div>
                      <div className="g-ad" id="gAd">
                        {" "}
                        <small><b>Sponsored</b></small>
                        {" "}
                        <div className="g-site">
                          <span className="g-fav">S</span>
                          <div><b>Smile Studio Dental</b><small>www.smilestudio.in</small></div>
                        </div>
                        <span className="g-title">Painless Root Canal in 1 Visit. Book a Free Check-up</span>
                        <p>4.9★ rated · 12 yrs experience · Open today till 9 pm · EMI available</p>
                        <div className="g-links"><span data-tap="">Book appointment</span><span>Call now</span></div>
                      </div>
                      <div className="g-org">
                        <i style={{ width: "40%" }} />
                        <i style={{ width: "85%" }} />
                        <i style={{ width: "70%" }} />
                      </div>
                      <div className="g-org">
                        <i style={{ width: "35%" }} />
                        <i style={{ width: "90%" }} />
                        <i style={{ width: "60%" }} />
                      </div>
                      <div className="g-org"><i style={{ width: "45%" }} /><i style={{ width: "80%" }} /></div>
                    </div>
                    {" "}
                    {/* YouTube: in-stream ad */}
                    {" "}
                    <div className="scr scr-yt" data-p="yt">
                      <div className="yt-player">
                        {" "}
                        <div className="yt-creative">
                          <strong>Admissions open<br /><em>2027 batch.</em></strong>
                          <span className="yt-orb" />
                        </div>
                        {" "}
                        <span className="yt-ad">{"Ad · "}<b id="ytTime">0:15</b></span>
                        {" "}
                        <span className="yt-skip" id="ytSkip">Skip in 5</span>
                        {" "}
                        <div className="yt-bar"><i /></div>
                        {" "}
                      </div>
                      <div className="yt-cta">
                        <span className="yt-av">yb</span>
                        <div><b>yourbrand</b><small>yourbrand.in</small></div>
                        <span className="yt-btn" data-tap="">Learn more</span>
                      </div>
                      <div className="yt-item">
                        <i />
                        <div><em style={{ width: "90%" }} /><em style={{ width: "60%" }} /></div>
                      </div>
                      <div className="yt-item">
                        <i />
                        <div><em style={{ width: "80%" }} /><em style={{ width: "50%" }} /></div>
                      </div>
                      <div className="yt-item">
                        <i />
                        <div><em style={{ width: "85%" }} /><em style={{ width: "55%" }} /></div>
                      </div>
                    </div>
                    {" "}
                    {/* LinkedIn: sponsored post */}
                    {" "}
                    <div className="scr scr-in" data-p="in">
                      <div className="li-post">
                        <div className="li-top">
                          <span className="li-av">yb</span>
                          <div><b>yourbrand</b><small>12,480 followers · Promoted</small></div>
                        </div>
                        <p>Your sales team spends 60% of its time on leads that never close. Here's the simple guide we use to fix it.</p>
                        <div className="li-media"><strong>The B2B<br />Lead Playbook</strong><small>Free guide · 24 pages</small></div>
                        <div className="li-foot"><span>yourbrand.com</span><span className="li-btn" data-tap="">Download</span></div>
                        <div className="li-react"><span><i /><i /><i /></span>842 · 64 comments</div>
                      </div>
                      <div className="li-post li-ghost">
                        <em style={{ width: "50%" }} />
                        <em style={{ width: "90%" }} />
                        <em style={{ width: "75%" }} />
                      </div>
                    </div>
                    {" "}
                    <span className="tap" id="tap" />
                    {" "}
                  </div>
                </div>
                {" "}
                <div className="bubbles" id="bubbles" />
                {" "}
              </div>
              {" "}
              {/* platform switcher */}
              {" "}
              <div className="pswitch" role="tablist" aria-label="See an ad on each platform">
                <button className="ps on" role="tab" aria-selected="true" data-p="meta">
                  <span className="pf pf-meta">
                    <svg viewBox="0 0 24 24">
                      <path d="M3 15.5C3 10.5 5.3 7 8 7c2 0 3.4 1.9 4 3 .6-1.1 2-3 4-3 2.7 0 5 3.5 5 8.5 0 2-1 3.5-2.6 3.5-2.4 0-4-4-6.4-8-2.4 4-4 8-6.4 8C4 19 3 17.5 3 15.5z" />
                    </svg>
                  </span>
                  <span className="ps-l">Meta</span>
                  <i className="ps-bar" />
                </button>
                <button className="ps" role="tab" aria-selected="false" data-p="google">
                  <span className="pf pf-google">
                    <svg viewBox="0 0 24 24">
                      <path d="M20 10.5h-8v3.2h4.6A5 5 0 1 1 15.4 8l2.3-2.3A8.2 8.2 0 1 0 20.2 12c0-.5 0-1-.2-1.5z" />
                    </svg>
                  </span>
                  <span className="ps-l">Google</span>
                  <i className="ps-bar" />
                </button>
                <button className="ps" role="tab" aria-selected="false" data-p="yt">
                  <span className="pf pf-yt">
                    <svg viewBox="0 0 24 24">
                      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" />
                    </svg>
                  </span>
                  <span className="ps-l">YouTube</span>
                  <i className="ps-bar" />
                </button>
                <button className="ps" role="tab" aria-selected="false" data-p="in">
                  <span className="pf pf-in">
                    <svg viewBox="0 0 24 24">
                      <path d="M5 3.5A1.8 1.8 0 1 1 5 7a1.8 1.8 0 0 1 0-3.5zM3.5 8.5h3V20h-3zM9 8.5h2.9v1.6c.4-.8 1.4-1.8 3.1-1.8 3.2 0 3.8 2.1 3.8 4.9V20h-3v-6c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V20H9z" />
                    </svg>
                  </span>
                  <span className="ps-l">LinkedIn</span>
                  <i className="ps-bar" />
                </button>
              </div>
              {" "}
              {/* result for the active platform */}
              {" "}
              <div className="result-chip" id="resultChip" data-depth="1.2" aria-live="polite">
                <small className="mono" id="rcLabel">Meta Ads · this week</small>
                <b id="rcValue">312 leads</b>
                <span id="rcSub">at ₹59 per lead</span>
              </div>
              {" "}
            </div>
          </div>
          <a href="#model" className="scroll-cue mono" aria-label="Scroll down"><span className="wheel" />{" scroll "}</a>
        </section>
        {" "}
        {/* ============ STATS ============ */}
        {" "}
        <section className="stats container">
          <div className="stat reveal">
            <b><span data-count="4.2" data-decimals="1" data-prefix="₹">0</span><sup>Cr+</sup></b>
            <p>{"ad spend managed across Meta, Google & YouTube"}</p>
          </div>
          <div className="stat reveal" style={{ "--rd": ".08s" }}>
            <b><span data-count="120">0</span><sup>+</sup></b>
            <p>brands, from local clinics to D2C labels</p>
          </div>
          <div className="stat reveal" style={{ "--rd": ".16s" }}>
            <b><span data-count="3.8" data-decimals="1">0</span><sup>x</sup></b>
            <p>average return on ad spend for ecommerce clients</p>
          </div>
          <div className="stat reveal" style={{ "--rd": ".24s" }}>
            <b><span data-count="48">0</span><sup>hrs</sup></b>
            <p>average time from free audit to live campaigns</p>
          </div>
        </section>
        {" "}
        {/* ============ BUSINESS MODEL ============ */}
        {" "}
        <section className="model container" id="model">
          <div className="sec-head reveal">
            <p className="kicker mono">( 00 ) Two ways to grow</p>
            <h2>{"Hire us to do it. "}<br /><em className="serif">Or learn to do it yourself.</em></h2>
          </div>
          <div className="model-grid">
            <a href="/services" className="model-card mc-services on-purple reveal">
              <div className="mc-top"><span className="tag mono">Done-for-you</span><span className="mc-arrow">↗</span></div>
              <h3>Services</h3>
              <p>Our team plans and runs your ads, SEO, content and funnels. You get leads, sales and a simple report every week.</p>
              <ul className="mini-list">
                <li>Ads · SEO · AI search</li>
                <li>{"WhatsApp, email & content"}</li>
                <li>{"Funnels & automation"}</li>
              </ul>
              <div className="mc-visual" aria-hidden="true">
                <div className="bars">
                  <i style={{ "--v": "30%" }} />
                  <i style={{ "--v": "48%" }} />
                  <i style={{ "--v": "40%" }} />
                  <i style={{ "--v": "66%" }} />
                  <i style={{ "--v": "58%" }} />
                  <i style={{ "--v": "82%" }} />
                  <i style={{ "--v": "95%" }} />
                </div>
              </div>
            </a>
            <a href="/academy" className="model-card mc-academy reveal" style={{ "--rd": ".1s" }}>
              <div className="mc-top"><span className="tag mono">Coming soon</span><span className="mc-arrow">↗</span></div>
              <h3>Training</h3>
              <p>Offline classes taught by people who run ads every day. Starting soon. Send us your questions.</p>
              <ul className="mini-list">
                <li>Offline classroom</li>
                <li>Small batches</li>
                <li>Real ad accounts</li>
              </ul>
              <div className="mc-visual" aria-hidden="true">
                <div className="vid-stack">{" "}<span /><span /><span className="vs-soon">Soon</span>{" "}</div>
              </div>
            </a>
          </div>
        </section>
        {" "}
        {/* ============ SERVICES ============ */}
        {" "}
        <section className="services on-purple" id="services">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">( 01 ) Services</p>
                <h2>{"Everything your brand needs "}<em className="serif">to get found,</em>{" trusted & bought."}</h2>
              </div>
              <div>
                <p className="sec-note">
                  14 services in one place, from business consulting to AI automation. Pick one or combine a few. Every project starts with a free audit.
                </p>
                {" "}
                <a href="/services" className="btn btn-white btn-sm magnetic svc-head-btn">
                  {"Explore all services "}
                  <i className="arr">→</i>
                </a>
                {" "}
              </div>
            </div>
            {" "}
            {" "}
            <div className="svc-minis">
              <a href="/services/business-consulting" className="svc-mini reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3.5 8h17v11.5h-17z M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8 M3.5 13h17 M11 13v2h2v-2" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>Business Consulting</b><small>Business plan and 1:1 advice</small></span>
                <i>↗</i>
              </a>
              <a href="/services/whatsapp-marketing" className="svc-mini reveal" style={{ "--rd": "0.05s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>WhatsApp Marketing</b><small>Broadcasts, chatbots and catalogues</small></span>
                <i>↗</i>
              </a>
              <a href="/services/email-marketing" className="svc-mini reveal" style={{ "--rd": "0.10s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                </span>
                <span className="svc-mini-t"><b>Email Marketing</b><small>Newsletters and automatic emails</small></span>
                <i>↗</i>
              </a>
              <a href="/services/funnel-designing" className="svc-mini reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                </span>
                <span className="svc-mini-t"><b>Funnel Designing</b><small>From ad click to sale</small></span>
                <i>↗</i>
              </a>
              <a href="/services/landing-page-designing" className="svc-mini reveal" style={{ "--rd": "0.05s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>Landing Page Designing</b><small>Pages made to get leads</small></span>
                <i>↗</i>
              </a>
              <a href="/services/content-marketing" className="svc-mini reveal" style={{ "--rd": "0.10s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" /></svg>
                </span>
                <span className="svc-mini-t"><b>Content Marketing</b><small>Reels, posts and blogs</small></span>
                <i>↗</i>
              </a>
              <a href="/services/ecommerce-marketing" className="svc-mini reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.8l2.2-7.5H6.4 M9 19.5h.01 M17 19.5h.01" /></svg>
                </span>
                <span className="svc-mini-t"><b>Ecommerce Marketing</b><small>Shopify, D2C and marketplaces</small></span>
                <i>↗</i>
              </a>
              <a href="/services/performance-marketing" className="svc-mini reveal" style={{ "--rd": "0.05s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                </span>
                <span className="svc-mini-t"><b>Performance Marketing</b><small>Meta, Google, YouTube and LinkedIn ads</small></span>
                <i>↗</i>
              </a>
              <a href="/services/google-my-business" className="svc-mini reveal" style={{ "--rd": "0.10s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s-7-6.2-7-11.2a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>Google My Business</b><small>Rank on Google Maps, get calls</small></span>
                <i>↗</i>
              </a>
              <a href="/services/marketing-automation" className="svc-mini reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>Marketing Automation</b><small>CRM, auto follow-ups and workflows</small></span>
                <i>↗</i>
              </a>
              <a href="/services/ai-marketing-system" className="svc-mini reveal" style={{ "--rd": "0.05s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>A.I. Marketing System</b><small>AI chatbots, AI content and reports</small></span>
                <i>↗</i>
              </a>
              <a href="/services/seo-services" className="svc-mini reveal" style={{ "--rd": "0.10s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>SEO Services</b><small>Rank higher on Google</small></span>
                <i>↗</i>
              </a>
              <a href="/services/geo-services" className="svc-mini reveal" style={{ "--rd": "0.00s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 4.5h16v11H9.5L5 19.5v-4H4z M12 7l.9 2 2.1.9-2.1.9-.9 2.2-.9-2.2L9 9.9l2.1-.9z" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>GEO Services</b><small>Get recommended by ChatGPT and Gemini</small></span>
                <i>↗</i>
              </a>
              <a href="/services/aeo-services" className="svc-mini reveal" style={{ "--rd": "0.05s" }}>
                <span className="ic">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z M9.6 9.5a2.4 2.4 0 1 1 3.2 2.3c-.5.2-.8.6-.8 1.1v.6 M12 16.2h.01" />
                  </svg>
                </span>
                <span className="svc-mini-t"><b>AEO Services</b><small>Win Google answer boxes and voice search</small></span>
                <i>↗</i>
              </a>
              <a href="/services" className="svc-mini svc-mini-all reveal" style={{ "--rd": ".05s" }}>
                <span className="svc-mini-t"><b>View all services</b><small>{"Details, process & FAQs"}</small></span>
                <i>→</i>
              </a>
            </div>
            {" "}
            {" "}
          </div>
        </section>
        {" "}
        {/* ============ PROCESS ============ */}
        {" "}
        <section className="process" id="process">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">( 02 ) How we work</p>
              <h2>{"From first call to "}<em className="serif">fully scaled</em>{" in four steps."}</h2>
            </div>
            <div className="steps" id="steps">
              <div className="steps-line"><span id="stepsFill" /></div>
              <article className="step reveal">
                <span className="step-n">01</span>
                <h3>Free audit</h3>
                <p>A 30-minute call. We check your ads, website and numbers and show you where you are losing money.</p>
                {" "}
                <span className="step-time mono">Day 1</span>
                {" "}
              </article>
              <article className="step reveal" style={{ "--rd": ".1s" }}>
                <span className="step-n">02</span>
                <h3>Plan</h3>
                <p>A clear plan: which channels, what budget, which creatives, and the numbers we will be judged on.</p>
                {" "}
                <span className="step-time mono">Day 3 to 5</span>
                {" "}
              </article>
              <article className="step reveal" style={{ "--rd": ".2s" }}>
                <span className="step-n">03</span>
                <h3>Launch</h3>
                <p>Tracking set up, creatives made and ads live. You can see where every rupee goes.</p>
                {" "}
                <span className="step-time mono">Week 2</span>
                {" "}
              </article>
              <article className="step reveal" style={{ "--rd": ".3s" }}>
                <span className="step-n">04</span>
                <h3>Grow and report</h3>
                <p>We stop what doesn't work, put more money in what works, and send a simple report every week.</p>
                {" "}
                <span className="step-time mono">Ongoing</span>
                {" "}
              </article>
            </div>
          </div>
        </section>
        {" "}
        {/* ============ ABOUT / WHY (bento) ============ */}
        {" "}
        <section className="about" id="about">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">( 03 ) About Anokha Academy</p>
                <h2>{"A small team that "}<em className="serif">treats your budget</em>{" like its own."}</h2>
              </div>
              <div>
                <p className="sec-note">
                  We are a small team of marketers who run campaigns every day. Next, we are opening an offline academy to teach what we do.
                </p>
                <a href="/about" className="link sec-link">More about us →</a>
              </div>
            </div>
            <div className="bento">
              <div className="bx bx-big reveal">
                <div className="bx-chart" aria-hidden="true">
                  <div className="bc-head"><span className="mono">Leads per week, client average</span><b>+214%</b></div>
                  <div className="bc-cols">
                    <i style={{ "--v": "22%" }}><em>W1</em></i>
                    <i style={{ "--v": "28%" }}><em>W2</em></i>
                    <i style={{ "--v": "26%" }}><em>W3</em></i>
                    <i style={{ "--v": "38%" }}><em>W4</em></i>
                    <i style={{ "--v": "45%" }}><em>W5</em></i>
                    <i style={{ "--v": "52%" }}><em>W6</em></i>
                    <i style={{ "--v": "61%" }}><em>W7</em></i>
                    <i style={{ "--v": "70%" }}><em>W8</em></i>
                    <i style={{ "--v": "84%" }}><em>W9</em></i>
                    <i className="hi" style={{ "--v": "96%" }}><em>W10</em></i>
                  </div>
                </div>
                <h3>Numbers first. Always.</h3>
                <p>We report leads, sales and cost per result. Reach and impressions alone don't pay your bills.</p>
              </div>
              <div className="bx reveal" style={{ "--rd": ".05s" }}>
                <span className="bx-ic">
                  <svg viewBox="0 0 24 24"><path d="M7 11V7a5 5 0 0 1 10 0v4M5 11h14v10H5z" /></svg>
                </span>
                <h3>No lock-in contracts</h3>
                <p>Monthly plans. If we don't deliver, you can leave any time.</p>
              </div>
              <div className="bx reveal" style={{ "--rd": ".1s" }}>
                <span className="bx-ic">
                  <svg viewBox="0 0 24 24"><path d="M4 20l1.4-4A8 8 0 1 1 9 19.3z M9 10h.01M12 10h.01M15 10h.01" /></svg>
                </span>
                <h3>Reports on WhatsApp</h3>
                <p>A short, easy update every Monday that takes one minute to read.</p>
              </div>
              <div className="bx bx-accent on-purple reveal" style={{ "--rd": ".15s" }}>
                <strong className="bx-num">100%</strong>
                <h3>You own everything</h3>
                <p>Ad accounts, pixels, pages and creatives are all in your name.</p>
              </div>
              <div className="bx reveal" style={{ "--rd": ".2s" }}>
                <span className="bx-ic">
                  <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h9" /></svg>
                </span>
                <h3>Creative + media, one roof</h3>
                <p>The same people make your ads and run them, so nobody passes the blame.</p>
              </div>
            </div>
          </div>
        </section>
        {" "}
        {/* ============ TESTIMONIALS ============ */}
        {" "}
        <section className="voices" aria-label="Client and student reviews">
          <div className="container">
            <div className="sec-head reveal">
              <p className="kicker mono">( 04 ) Kind words</p>
              <h2>{"Our clients, "}<em className="serif">in their words.</em></h2>
              {" "}
              <a href="/work" className="link sec-link">See case studies →</a>
              {" "}
            </div>
          </div>
          <div className="q-marquee">
            <div className="q-track">
              <figure className="q">
                <blockquote>
                  "Our cost per lead dropped from ₹310 to ₹96 in six weeks. The weekly WhatsApp report is the only agency update I actually read."
                </blockquote>
                <figcaption>
                  <span className="av" style={{ "--h": "290" }}>RS</span>
                  <b>Rahul Sharma</b>
                  <small>Founder, dental clinic chain · Delhi</small>
                </figcaption>
              </figure>
              <figure className="q">
                <blockquote>
                  "Admission enquiries doubled in our peak season, and for the first time we knew exactly which ad brought which student."
                </blockquote>
                <figcaption>
                  <span className="av" style={{ "--h": "320" }}>KV</span>
                  <b>Kunal Verma</b>
                  <small>Owner, coaching institute · Patna</small>
                </figcaption>
              </figure>
              <figure className="q">
                <blockquote>
                  "They rebuilt our landing page and Google campaigns together. Same budget, 2.6x more enquiries. Simple as that."
                </blockquote>
                <figcaption>
                  <span className="av" style={{ "--h": "260" }}>AM</span>
                  <b>Arjun Mehta</b>
                  <small>Director, real estate · Pune</small>
                </figcaption>
              </figure>
              <figure className="q">
                <blockquote>
                  "Finally an agency that explains things in plain Hindi. No jargon, no hiding behind 'reach' numbers."
                </blockquote>
                <figcaption>
                  <span className="av" style={{ "--h": "300" }}>NJ</span>
                  <b>Neha Jain</b>
                  <small>Owner, ethnic wear brand · Jaipur</small>
                </figcaption>
              </figure>
              <figure className="q">
                <blockquote>
                  "They shot, edited and ran our reel ads. Our Instagram store went from five orders a week to five a day."
                </blockquote>
                <figcaption>
                  <span className="av" style={{ "--h": "275" }}>RA</span>
                  <b>Ritu Agarwal</b>
                  <small>Founder, home decor brand · Surat</small>
                </figcaption>
              </figure>
              <figure className="q">
                <blockquote>
                  "Our LinkedIn campaign booked 31 sales calls with HR heads in one month. That had never happened before."
                </blockquote>
                <figcaption>
                  <span className="av" style={{ "--h": "310" }}>SG</span>
                  <b>Sneha Gupta</b>
                  <small>Co-founder, B2B SaaS · Bengaluru</small>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        {" "}
        {/* ============ BLOG ============ */}
        {" "}
        <section className="sec home-blog" id="blog">
          <div className="container">
            <div className="sec-head split reveal">
              <div>
                <p className="kicker mono">( 05 ) From the blog</p>
                <h2>{"Ideas you can "}<em className="serif">use this week.</em></h2>
              </div>
              <div>
                <p className="sec-note">Simple, useful guides on ads, SEO, AI search, WhatsApp and automation.</p>
                {" "}
                <a href="/blog" className="link sec-link">All articles →</a>
                {" "}
              </div>
            </div>
            {" "}
            {" "}
            <div className="post-grid">
              <a href="/blog/what-is-geo-generative-engine-optimization" className="post-card reveal" data-cat="geo-services" style={{ "--rd": "0.00s" }}>
                <div className="post-cover" style={{ "--h": "275" }} aria-hidden="true">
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
              <a href="/blog/seo-vs-aeo-vs-geo" className="post-card reveal" data-cat="aeo-services" style={{ "--rd": "0.06s" }}>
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
              <a href="/blog/whatsapp-business-app-vs-api" className="post-card reveal" data-cat="whatsapp-marketing" style={{ "--rd": "0.12s" }}>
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
            </div>
            {" "}
            {" "}
          </div>
        </section>
        {" "}
        {/* ============ FAQ ============ */}
        {" "}
        <section className="faq" id="faq">
          <div className="container faq-inner">
            <div className="sec-head reveal">
              <p className="kicker mono">( 06 ) FAQ</p>
              <h2>{"Questions we "}<em className="serif">get every week.</em></h2>
              <p className="sec-note">
                {"Have another question? Message us on WhatsApp. A real person will reply. "}
                <a className="link" href="/faq">See all FAQs →</a>
              </p>
            </div>
            <div className="acc reveal" style={{ "--rd": ".1s" }}>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">What's the minimum ad budget to start?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      For most local businesses, ₹15,000 to ₹20,000 per month for ads is a good start. If your budget is too small for your goal, we will tell you in the audit.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">How soon will I see results?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      Leads usually start in the first 7 to 10 days. Results become steady after 4 to 6 weeks of testing. Then we start increasing the budget.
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
                <button className="acc-q" aria-expanded="false">Who owns the ad accounts and creatives?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      You do, 100%. Ad accounts, pixels, pages and creatives stay in your name. If you leave, you take everything with you.
                    </p>
                  </div>
                </div>
              </div>
              <div className="acc-item">
                <button className="acc-q" aria-expanded="false">When does the offline training start?<span className="acc-ic" /></button>
                <div className="acc-a">
                  <div>
                    <p>
                      {"We are planning the first batch now. Send your question from the "}
                      <a className="link" href="/academy">Academy page</a>
                      {" and we will share dates, location and fees on WhatsApp when admissions open."}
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
        {" "}
        {/* ============ CONTACT ============ */}
        {" "}
        <section className="contact" id="contact">
          <div className="container">
            <div className="ct-card on-purple">
              <div className="ct-glow" aria-hidden="true" />
              <div className="ct-copy reveal">
                <p className="kicker mono">( 07 ) Let's talk</p>
                <h2>{"Let's make your brand "}<em className="serif grad">anokha.</em></h2>
                <p>Tell us a little about your business. We will reply within 24 hours with a time for your free audit.</p>
                <ul className="ct-lines">
                  <li><span className="mono">WhatsApp</span><a href="#" data-wa="">+91 00000 00000</a></li>
                  <li><span className="mono">Email</span><a href="mailto:hello@anokhaacademy.com">hello@anokhaacademy.com</a></li>
                  <li><span className="mono">Hours</span><span>Mon to Sat, 10am to 7pm IST</span></li>
                </ul>
              </div>
              <form className="ct-form reveal" id="ctForm" style={{ "--rd": ".1s" }} noValidate>
                <div className="field">
                  {" "}
                  <input id="f-name" name="name" type="text" placeholder=" " required autoComplete="name" />
                  {" "}
                  <label htmlFor="f-name">Your name</label>
                  {" "}
                </div>
                <div className="field">
                  {" "}
                  <input id="f-phone" name="phone" type="tel" placeholder=" " required autoComplete="tel" inputMode="tel" />
                  {" "}
                  <label htmlFor="f-phone">WhatsApp number</label>
                  {" "}
                </div>
                <div className="field">
                  {" "}
                  <input id="f-biz" name="business" type="text" placeholder=" " autoComplete="organization" />
                  {" "}
                  <label htmlFor="f-biz">Business / brand name</label>
                  {" "}
                </div>
                <fieldset className="chips-field">
                  <legend className="mono">Monthly ad budget</legend>
                  <label><input type="radio" name="budget" value="Under ₹20k" /><span>{"< ₹20k"}</span></label>
                  <label><input type="radio" name="budget" value="₹20k to ₹50k" defaultChecked /><span>₹20k to 50k</span></label>
                  <label><input type="radio" name="budget" value="₹50k to ₹2L" /><span>₹50k to 2L</span></label>
                  <label><input type="radio" name="budget" value="₹2L+" /><span>₹2L+</span></label>
                </fieldset>
                <button type="submit" className="btn btn-primary btn-block magnetic">{"Send it over "}<i className="arr">→</i></button>
                <p className="form-note mono">No spam. We reply on WhatsApp within 24 hrs.</p>
                <div className="form-done" id="formDone" aria-live="polite">
                  <div className="fd-check">
                    <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
                  </div>
                  <h3>{"Got it, "}<span id="fdName">friend</span>!</h3>
                  <p>We'll message you on WhatsApp within 24 hours.</p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
