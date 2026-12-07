// Shared site footer + floating WhatsApp button.

export default function Footer() {
  return (
    <>
      <footer className="footer on-purple">
        <div className="container">
          <div className="ft-hero">
            <div className="ft-brand">
              {" "}
              <a href="/" className="ft-logo" aria-label="Anokha Academy home">
                <img src="/assets/logo-horizontal.png" alt="Anokha Academy" width="1200" height="337" />
              </a>
              {" "}
              <p>Ads, SEO, AI search and automation that pay for themselves.</p>
            </div>
            <a href="mailto:hello@anokhaacademy.com" className="ft-hello">
              <small className="mono"><i className="ft-dot" />{" We reply within 24 hrs"}</small>
              <span className="ft-hello-big">{"Say hello "}<b aria-hidden="true">↗</b></span>
              <span className="ft-hello-mail">hello@anokhaacademy.com</span>
            </a>
          </div>
          <nav className="ft-nav" aria-label="Footer">
            <div className="ft-row">
              <span className="mono">Services</span>
              <div>
                <a href="/services/business-consulting">Business Consulting</a>
                <a href="/services/performance-marketing">Performance Marketing</a>
                <a href="/services/seo-services">SEO Services</a>
                <a href="/services/geo-services">GEO Services</a>
                <a href="/services/whatsapp-marketing">WhatsApp Marketing</a>
                <a href="/services">All 14 services →</a>
              </div>
            </div>
            <div className="ft-row">
              <span className="mono">Company</span>
              <div>
                <a href="/about">About</a>
                <a href="/work">Work</a>
                <a href="/blog">Blog</a>
                <a href="/academy">Academy</a>
                <a href="/careers">Careers</a>
                <a href="/faq">FAQ</a>
                <a href="/contact">Contact</a>
              </div>
            </div>
          </nav>
          <div className="ft-bot">
            <div className="ft-social">
              <a href="#" target="_blank" rel="noopener" aria-label="Instagram">
                <svg viewBox="0 0 24 24" className="s-stroke">
                  <path d="M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3z M12 8.2a3.8 3.8 0 1 1 0 7.6 3.8 3.8 0 1 1 0-7.6 M17.2 6.8h.01" />
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener" aria-label="YouTube">
                <svg viewBox="0 0 24 24">
                  <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z" />
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24">
                  <path d="M5 3.5A1.8 1.8 0 1 1 5 7a1.8 1.8 0 0 1 0-3.5zM3.5 8.5h3V20h-3zM9 8.5h2.9v1.6c.4-.8 1.4-1.8 3.1-1.8 3.2 0 3.8 2.1 3.8 4.9V20h-3v-6c0-1.4 0-3.2-2-3.2s-2.2 1.5-2.2 3.1V20H9z" />
                </svg>
              </a>
              <a href="/contact" data-wa="" aria-label="WhatsApp" className="s-wa">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
                </svg>
              </a>
            </div>
            <span className="ft-copy mono">
              {"© "}
              <span id="yr">2026</span>
              {" Anokha Academy · "}
              <a href="/privacy-policy">Privacy</a>
              {" · "}
              <a href="/terms">Terms</a>
            </span>
            <a href="#top" className="ft-up" aria-label="Back to top">↑</a>
          </div>
        </div>
      </footer>
      <a href="/contact" className="wa-float" data-wa="" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.4-.3z" />
        </svg>
      </a>
    </>
  );
}
