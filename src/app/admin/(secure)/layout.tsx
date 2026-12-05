import { redirect } from "next/navigation";
import { getCurrentAdminUser } from "@/lib/admin-auth";
import { CMS_ENTITIES } from "@/lib/cms/types";
import { CMS_CONFIG } from "@/lib/cms/config";
import AdminSignOutButton from "@/components/admin/AdminSignOutButton";
import AdminNav from "@/components/admin/AdminNav";

const NAV_LINKS = [
  { label: "Dashboard", href: "/admin" },
  { label: "Leads", href: "/admin/leads" },
  { label: "Lead Finder", href: "/admin/leads/finder" },
  { label: "Package Quotes", href: "/admin/quotes" },
  { label: "Website Orders", href: "/admin/orders" },
  { label: "Founding Clients", href: "/admin/founding" },
  ...CMS_ENTITIES.map((entity) => ({ label: CMS_CONFIG[entity].label, href: `/admin/${entity}` })),
];

export default async function SecureAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const adminUser = await getCurrentAdminUser();

  if (!adminUser) {
    redirect("/admin/login");
  }

  return (
    <div>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 pt-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <p className="eyebrow mb-2">Admin</p>
            <p className="text-2xl font-heading font-bold tracking-tight text-ink">Foundry Frame CMS</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="glass-accent rounded-full px-3 py-1 text-xs font-semibold capitalize text-ink">
              {adminUser.role}
            </span>
            <AdminSignOutButton />
          </div>
        </div>

        <AdminNav links={NAV_LINKS} />
      </div>

      {children}
    </div>
  );
}
