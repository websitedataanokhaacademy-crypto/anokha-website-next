import SiteScripts from "@/components/SiteScripts";

// Runs in <head> before paint so a saved colour theme doesn't flash the default colours.
const THEME_BOOT =
  'try{var t=localStorage.getItem("anokha-theme");if(t&&t!=="purple")document.documentElement.setAttribute("data-theme",t)}catch(e){}';

export const metadata = {
  // Set NEXT_PUBLIC_SITE_URL to your live domain so og:image becomes an absolute URL.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  icons: { icon: [{ url: "/assets/favicon.png", type: "image/png" }] },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#a100e6",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300..800&display=swap" rel="stylesheet" />
        {/* Original stylesheet, served as-is from /public (not run through Next's CSS compiler, which rewrites
            some rules — e.g. it drops `translate:` when a rule also has `transform:`). */}
        <link rel="stylesheet" href="/css/style.css" />
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
      </head>
      <body suppressHydrationWarning>
        {children}
        <SiteScripts />
      </body>
    </html>
  );
}
