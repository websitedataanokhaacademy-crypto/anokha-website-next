// Shared site header (logo, desktop nav with services mega menu, theme picker, mobile menu).
// `active` = which nav item is highlighted: home | about | services | work | blog | academy | contact

export default function Header({ active }) {
  const desktopActive = (key) => (key === active ? { className: "active", "aria-current": "page" } : {});
  const mobileActive = (key) => (key === active ? { className: "active" } : {});

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="progress" aria-hidden="true"><span /></div>
      <header className="nav" id="nav">
        <a href="/" className="brand" aria-label="Anokha Academy home">
          <img src="/assets/logo-horizontal.png" alt="Anokha Academy" width="1200" height="337" className="brand-logo" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="/" {...desktopActive("home")}>Home</a>
          <a href="/about" {...desktopActive("about")}>About</a>
          <div className="has-mega">
            <a href="/services" {...desktopActive("services")}>
              {"Services "}
              <svg className="nav-caret" viewBox="0 0 12 8" aria-hidden="true"><path d="M1.5 1.5l4.5 4.5 4.5-4.5" /></svg>
            </a>
            <div className="mega">
              <div className="mega-col">
                <h5>{"Strategy & Growth"}</h5>
                <a href="/services/business-consulting" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3.5 8h17v11.5h-17z M9 8V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V8 M3.5 13h17 M11 13v2h2v-2" />
                    </svg>
                  </span>
                  <span><b>Business Consulting</b><small>Business plan and 1:1 advice</small></span>
                </a>
                <a href="/services/performance-marketing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17l6-6 4 4 8-8 M15 7h6v6" /></svg>
                  </span>
                  <span><b>Performance Marketing</b><small>Meta, Google, YouTube and LinkedIn ads</small></span>
                </a>
                <a href="/services/ecommerce-marketing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.3 11h10.8l2.2-7.5H6.4 M9 19.5h.01 M17 19.5h.01" /></svg>
                  </span>
                  <span><b>Ecommerce Marketing</b><small>Shopify, D2C and marketplaces</small></span>
                </a>
                <a href="/services/google-my-business" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 21s-7-6.2-7-11.2a7 7 0 0 1 14 0C19 14.8 12 21 12 21z M12 7.3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5" />
                    </svg>
                  </span>
                  <span><b>Google My Business</b><small>Rank on Google Maps, get calls</small></span>
                </a>
              </div>
              <div className="mega-col">
                <h5>{"Search & AI Visibility"}</h5>
                <a href="/services/seo-services" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 1 1 0-13 M15.5 15.5L21 21 M8 12l2-2.5 1.8 1.5L14 8" />
                    </svg>
                  </span>
                  <span><b>SEO Services</b><small>Rank higher on Google</small></span>
                </a>
                <a href="/services/geo-services" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 4.5h16v11H9.5L5 19.5v-4H4z M12 7l.9 2 2.1.9-2.1.9-.9 2.2-.9-2.2L9 9.9l2.1-.9z" />
                    </svg>
                  </span>
                  <span><b>GEO Services</b><small>Get recommended by ChatGPT and Gemini</small></span>
                </a>
                <a href="/services/aeo-services" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 3a9 9 0 1 1-4.5 16.8L3 21l1.2-4.5A9 9 0 0 1 12 3z M9.6 9.5a2.4 2.4 0 1 1 3.2 2.3c-.5.2-.8.6-.8 1.1v.6 M12 16.2h.01" />
                    </svg>
                  </span>
                  <span><b>AEO Services</b><small>Win Google answer boxes and voice search</small></span>
                </a>
              </div>
              <div className="mega-col">
                <h5>{"Funnels & Automation"}</h5>
                <a href="/services/funnel-designing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h18l-7 8.5V19l-4 2v-8.5z" /></svg>
                  </span>
                  <span><b>Funnel Designing</b><small>From ad click to sale</small></span>
                </a>
                <a href="/services/landing-page-designing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M3 4.5h18v15H3z M3 8.5h18 M6.5 6.5h.01 M7 12.5h7 M7 15.5h4 M16 12.5h1.5v3H16z" />
                    </svg>
                  </span>
                  <span><b>Landing Page Designing</b><small>Pages made to get leads</small></span>
                </a>
                <a href="/services/marketing-automation" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 4h6v6H4z M14 14h6v6h-6z M7 10v3.5a2 2 0 0 0 2 2h5 M17 14v-3.5a2 2 0 0 0-2-2h-5" />
                    </svg>
                  </span>
                  <span><b>Marketing Automation</b><small>CRM, auto follow-ups and workflows</small></span>
                </a>
                <a href="/services/ai-marketing-system" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z M18.5 15l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
                    </svg>
                  </span>
                  <span><b>A.I. Marketing System</b><small>AI chatbots, AI content and reports</small></span>
                </a>
              </div>
              <div className="mega-col">
                <h5>{"Content & Engagement"}</h5>
                <a href="/services/content-marketing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 3h9l4 4v14H6z M14.5 3v4.5H19 M9 12h7 M9 15.5h7 M9 8.5h3" />
                    </svg>
                  </span>
                  <span><b>Content Marketing</b><small>Reels, posts and blogs</small></span>
                </a>
                <a href="/services/whatsapp-marketing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 19.5l1.3-3.7A8 8 0 1 1 8.5 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a3.5 3.5 0 0 1-1.8-1.8l.8-1-1-2z" />
                    </svg>
                  </span>
                  <span><b>WhatsApp Marketing</b><small>Broadcasts, chatbots and catalogues</small></span>
                </a>
                <a href="/services/email-marketing" className="mega-link">
                  <span className="mega-ic">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6h17v12h-17z M4 6.5l8 6.5 8-6.5" /></svg>
                  </span>
                  <span><b>Email Marketing</b><small>Newsletters and automatic emails</small></span>
                </a>
              </div>
              <div className="mega-foot">
                <span>{"Not sure what you need? "}<b>Get a free 30-minute growth audit.</b></span>
                <span className="mega-foot-links">
                  <a href="/services" className="mega-all">All 14 services →</a>
                  <a href="/contact" className="mega-cta">{"Book free audit "}<i>→</i></a>
                </span>
              </div>
            </div>
          </div>
          <a href="/work" {...desktopActive("work")}>Work</a>
          <a href="/blog" {...desktopActive("blog")}>Blog</a>
          <a href="/academy" {...desktopActive("academy")}>Academy</a>
          <a href="/contact" {...desktopActive("contact")}>Contact</a>
        </nav>
        <div className="nav-right">
          <div className="theme-pick" id="themePick">
            <button className="theme-btn" id="themeBtn" aria-label="Change colour theme" aria-haspopup="true" aria-expanded="false">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3a9 9 0 0 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3z M7.5 11.5h.01 M10 7.5h.01 M14.5 7.5h.01 M17 11h.01" />
              </svg>
              <span className="tb-dot" />
            </button>
            <div className="theme-pop" role="radiogroup" aria-label="Colour theme">
              <p className="mono">Colour theme</p>
              <button className="theme-opt" role="radio" aria-checked="true" data-t="purple">
                <i style={{ "--c1": "#9d4edd", "--c2": "#7b2cbf" }} />
                Purple
              </button>
              <button className="theme-opt" role="radio" aria-checked="false" data-t="green">
                <i style={{ "--c1": "#22a061", "--c2": "#15803d" }} />
                Green
              </button>
              <button className="theme-opt" role="radio" aria-checked="false" data-t="blue">
                <i style={{ "--c1": "#3b82f6", "--c2": "#2563eb" }} />
                Blue
              </button>
              <button className="theme-opt" role="radio" aria-checked="false" data-t="orange">
                <i style={{ "--c1": "#ea580c", "--c2": "#c2410c" }} />
                Orange
              </button>
              <button className="theme-opt" role="radio" aria-checked="false" data-t="dark">
                <i style={{ "--c1": "#1c1825", "--c2": "#8b5cf6" }} />
                Dark
              </button>
            </div>
          </div>
          <a href="/contact" className="btn btn-sm btn-ink nav-cta magnetic">{"Free audit "}<i className="arr">→</i></a>
          <button className="burger" id="burger" aria-label="Open menu" aria-expanded="false"><span /><span /></button>
        </div>
      </header>
      <div className="mobile-menu" id="mobileMenu" aria-hidden="true">
        <div className="mm-glow" aria-hidden="true" />
        <nav className="mm-links" aria-label="Mobile">
          <a href="/" style={{ "--i": "0" }} {...mobileActive("home")}><em>01</em><span>Home</span><i>↗</i></a>
          <a href="/about" style={{ "--i": "1" }} {...mobileActive("about")}><em>02</em><span>About</span><i>↗</i></a>
          <a href="/services" style={{ "--i": "2" }} {...mobileActive("services")}><em>03</em><span>Services</span><i>↗</i></a>
          <a href="/work" style={{ "--i": "3" }} {...mobileActive("work")}><em>04</em><span>Work</span><i>↗</i></a>
          <a href="/blog" style={{ "--i": "4" }} {...mobileActive("blog")}><em>05</em><span>Blog</span><i>↗</i></a>
          <a href="/academy" style={{ "--i": "5" }} {...mobileActive("academy")}>
            <em>06</em>
            <span>{"Academy "}<b className="mm-soon">Soon</b></span>
            <i>↗</i>
          </a>
          <a href="/contact" style={{ "--i": "6" }} {...mobileActive("contact")}><em>07</em><span>Contact</span><i>↗</i></a>
        </nav>
        <div className="mm-bottom">
          <a href="/contact" className="mm-cta">
            <div><small className="mono">Free · 30-min call</small>{" "}<b>Book your growth audit</b>{" "}</div>
            <span className="mm-cta-arrow">→</span>
          </a>
          <div className="mm-contact">
            <a href="/contact" data-wa="" className="mm-chip">
              <svg viewBox="0 0 24 24">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
              </svg>
              {" WhatsApp"}
            </a>
            <a href="mailto:hello@anokhaacademy.com" className="mm-chip">
              <svg viewBox="0 0 24 24">
                <path d="M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5zm1.8.2 7.2 5.6 7.2-5.6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              </svg>
              {" Email"}
            </a>
          </div>
          <div className="mm-social mono">
            <a href="#" target="_blank" rel="noopener">Instagram ↗</a>
            <a href="#" target="_blank" rel="noopener">YouTube ↗</a>
            <a href="#" target="_blank" rel="noopener">LinkedIn ↗</a>
          </div>
        </div>
      </div>
    </>
  );
}
