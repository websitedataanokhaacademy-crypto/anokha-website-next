// Separate root layout for the admin panel, so the website's CSS and scripts don't load here.
import "./admin.css";
import { SHARED_CSS } from "@/components/cms/ui-css";

export const metadata = {
  title: "Admin · Anokha Academy",
  robots: { index: false, follow: false },
  icons: { icon: [{ url: "/assets/favicon.png", type: "image/png" }] },
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#16131d" };

export default function AdminRootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..800&display=swap" rel="stylesheet" />
        <style dangerouslySetInnerHTML={{ __html: SHARED_CSS }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
