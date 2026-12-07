import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/cms/auth";
import { getLeads } from "@/lib/cms/content";
import AdminShell from "@/components/cms/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }) {
  if (!(await isAdmin())) redirect("/admin/login");
  const unread = (await getLeads()).filter((l) => !l.read).length;
  return <AdminShell unread={unread}>{children}</AdminShell>;
}
