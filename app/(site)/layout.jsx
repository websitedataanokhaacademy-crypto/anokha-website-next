import SiteScripts from "@/components/SiteScripts";
import { getSettings } from "@/lib/cms/content";
import { headElements } from "@/lib/cms/render";

// Content comes from the CMS store, so render on every request (edits show up immediately).
export const dynamic = "force-dynamic";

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

const THEMES = ["purple", "green", "blue", "orange", "dark"];
const noCloseTag = (s, tag) => String(s || "").replace(new RegExp(`</(${tag})`, "gi"), "<\\/$1");

export default async function SiteLayout({ children }) {
  const s = await getSettings();
  const def = THEMES.includes(s.defaultTheme) ? s.defaultTheme : "purple";
  // Runs in <head> before paint so a saved (or default) colour theme doesn't flash the purple colours.
  const themeBoot =
    `window.__CMS=${JSON.stringify({ whatsapp: s.whatsapp || "", defaultTheme: def })};` +
    `try{var t=localStorage.getItem("anokha-theme")||${JSON.stringify(def)};if(t&&t!=="purple")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300..800&display=swap" rel="stylesheet" />
        {/* Original stylesheet, served as-is from /public (not run through Next's CSS compiler, which rewrites
            some rules — e.g. it drops `translate:` when a rule also has `transform:`). */}
        <link rel="stylesheet" href="/css/style.css" />
        <script dangerouslySetInnerHTML={{ __html: themeBoot }} />
        {!s.showThemePicker && <style dangerouslySetInnerHTML={{ __html: ".theme-pick{display:none!important}" }} />}
        {s.customCss && <style id="cms-custom-css" dangerouslySetInnerHTML={{ __html: noCloseTag(s.customCss, "style") }} />}
        {headElements(s.headHtml)}
      </head>
      <body suppressHydrationWarning>
        {children}
        {s.bodyHtml && <div id="cms-body-code" style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: s.bodyHtml }} />}
        <SiteScripts />
      </body>
    </html>
  );
}
