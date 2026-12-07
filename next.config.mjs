/** @type {import("next").NextConfig} */
const nextConfig = {
  // The CMS reads its content from /content at runtime; make sure it ships with serverless deployments (Vercel).
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
  // Old static-site URLs (about.html, services/seo-services.html, ...) redirect to the new clean routes.
  async redirects() {
    return [
      {
        "source": "/about.html",
        "destination": "/about",
        "permanent": true
      },
      {
        "source": "/academy.html",
        "destination": "/academy",
        "permanent": true
      },
      {
        "source": "/blog.html",
        "destination": "/blog",
        "permanent": true
      },
      {
        "source": "/careers.html",
        "destination": "/careers",
        "permanent": true
      },
      {
        "source": "/contact.html",
        "destination": "/contact",
        "permanent": true
      },
      {
        "source": "/faq.html",
        "destination": "/faq",
        "permanent": true
      },
      {
        "source": "/index.html",
        "destination": "/",
        "permanent": true
      },
      {
        "source": "/privacy-policy.html",
        "destination": "/privacy-policy",
        "permanent": true
      },
      {
        "source": "/services.html",
        "destination": "/services",
        "permanent": true
      },
      {
        "source": "/terms.html",
        "destination": "/terms",
        "permanent": true
      },
      {
        "source": "/work.html",
        "destination": "/work",
        "permanent": true
      },
      {
        "source": "/services/aeo-services.html",
        "destination": "/services/aeo-services",
        "permanent": true
      },
      {
        "source": "/services/ai-marketing-system.html",
        "destination": "/services/ai-marketing-system",
        "permanent": true
      },
      {
        "source": "/services/business-consulting.html",
        "destination": "/services/business-consulting",
        "permanent": true
      },
      {
        "source": "/services/content-marketing.html",
        "destination": "/services/content-marketing",
        "permanent": true
      },
      {
        "source": "/services/ecommerce-marketing.html",
        "destination": "/services/ecommerce-marketing",
        "permanent": true
      },
      {
        "source": "/services/email-marketing.html",
        "destination": "/services/email-marketing",
        "permanent": true
      },
      {
        "source": "/services/funnel-designing.html",
        "destination": "/services/funnel-designing",
        "permanent": true
      },
      {
        "source": "/services/geo-services.html",
        "destination": "/services/geo-services",
        "permanent": true
      },
      {
        "source": "/services/google-my-business.html",
        "destination": "/services/google-my-business",
        "permanent": true
      },
      {
        "source": "/services/landing-page-designing.html",
        "destination": "/services/landing-page-designing",
        "permanent": true
      },
      {
        "source": "/services/marketing-automation.html",
        "destination": "/services/marketing-automation",
        "permanent": true
      },
      {
        "source": "/services/performance-marketing.html",
        "destination": "/services/performance-marketing",
        "permanent": true
      },
      {
        "source": "/services/seo-services.html",
        "destination": "/services/seo-services",
        "permanent": true
      },
      {
        "source": "/services/whatsapp-marketing.html",
        "destination": "/services/whatsapp-marketing",
        "permanent": true
      },
      {
        "source": "/blog/google-business-profile-checklist.html",
        "destination": "/blog/google-business-profile-checklist",
        "permanent": true
      },
      {
        "source": "/blog/landing-page-mistakes-wasting-ad-budget.html",
        "destination": "/blog/landing-page-mistakes-wasting-ad-budget",
        "permanent": true
      },
      {
        "source": "/blog/seo-vs-aeo-vs-geo.html",
        "destination": "/blog/seo-vs-aeo-vs-geo",
        "permanent": true
      },
      {
        "source": "/blog/speed-to-lead-follow-up.html",
        "destination": "/blog/speed-to-lead-follow-up",
        "permanent": true
      },
      {
        "source": "/blog/what-is-geo-generative-engine-optimization.html",
        "destination": "/blog/what-is-geo-generative-engine-optimization",
        "permanent": true
      },
      {
        "source": "/blog/whatsapp-business-app-vs-api.html",
        "destination": "/blog/whatsapp-business-app-vs-api",
        "permanent": true
      }
    ];
  },
};

export default nextConfig;
