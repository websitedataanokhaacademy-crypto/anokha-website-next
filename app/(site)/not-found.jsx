// 404 page — its content is the "/404" page in the CMS (editable from the admin panel).
import { getRenderBundle } from "@/lib/cms/content";
import { isAdmin } from "@/lib/cms/auth";
import SitePage from "@/components/cms/SitePage";

export default async function NotFound() {
  const [{ page, layout }, admin] = await Promise.all([getRenderBundle("/404"), isAdmin()]);
  if (!page) {
    return (
      <main id="top">
        <section className="page-hero nf"><div className="container"><h1 className="page-title">Page not found</h1></div></section>
      </main>
    );
  }
  return (
    <>
      <title>{page.title}</title>
      <SitePage page={page} layout={layout} admin={admin} editing={false} />
    </>
  );
}
