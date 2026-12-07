// Every public URL is served from here. Pages live in the CMS store (content/pages/*.json, or Redis),
// so pages added in the admin panel work without touching code.
import { notFound, redirect, permanentRedirect } from "next/navigation";
import { getRenderBundle, getPage } from "@/lib/cms/content";
import { isAdmin } from "@/lib/cms/auth";
import SitePage from "@/components/cms/SitePage";

export const dynamic = "force-dynamic";

const toPath = async (params) => {
  const { slug } = await params;
  return "/" + (slug || []).map(decodeURIComponent).join("/").toLowerCase().replace(/\/+$/, "");
};

export async function generateMetadata({ params }) {
  const p = await toPath(params);
  const page = await getPage(p === "/" ? "/" : p.replace(/\/$/, ""));
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    openGraph: {
      siteName: "Anokha Academy",
      title: page.title,
      description: page.description,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
    robots: page.noindex || page.published === false ? { index: false, follow: false } : undefined,
  };
}

export default async function Page({ params, searchParams }) {
  const p = await toPath(params);
  const sp = await searchParams;
  const [{ page, layout, settings }, admin] = await Promise.all([getRenderBundle(p), isAdmin()]);

  const rd = (settings.redirects || []).find((r) => r.from && r.from.replace(/\/$/, "") === p);
  if (rd && rd.to && rd.to !== p) (rd.permanent ? permanentRedirect : redirect)(rd.to);

  if (!page) notFound();
  if (p === "/404" && !admin) notFound();
  if (page.published === false && !admin) notFound();

  if (settings.maintenance?.enabled && !admin) {
    return (
      <main id="top">
        <section className="page-hero nf">
          <div className="hero-bg" aria-hidden="true"><div className="grid-lines" /><div className="blob b1" /></div>
          <div className="container">
            <img src="/assets/logo-horizontal.png" alt={settings.siteName} width="240" style={{ height: "auto", marginBottom: 32 }} />
            <h1 className="page-title">{settings.maintenance.title}</h1>
            <p className="page-lead">{settings.maintenance.message}</p>
          </div>
        </section>
      </main>
    );
  }

  return <SitePage page={page} layout={layout} admin={admin} editing={admin && sp && "cms-edit" in sp} />;
}
