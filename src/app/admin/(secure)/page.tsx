import Link from "next/link";
import { CMS_ENTITIES } from "@/lib/cms/types";
import { CMS_CONFIG } from "@/lib/cms/config";

export default function AdminDashboardPage() {
  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <p className="eyebrow mb-3">Content Operations</p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-ink mb-4 tracking-tight">CMS Dashboard</h1>
        <p className="text-body text-sm leading-relaxed max-w-3xl mb-8 lg:mb-10">
          This admin area is connected to Supabase and designed for full lifecycle content management. You can create, edit, publish, feature, and remove records across all core website entities.
        </p>

        <article className="glass-dark rounded-panel p-8 lg:p-10 mb-8 lg:mb-10">
          <p className="eyebrow mb-4">AI Sales Workflow</p>
          <h2 className="text-3xl font-heading font-bold tracking-tight text-white mb-3">Lead Website Generator</h2>
          <p className="text-white/75 text-sm leading-relaxed mb-6 max-w-3xl">
            Create leads, run Playwright + Claude website audits to identify SEO and conversion issues, then auto-generate tailored landing page concepts with package recommendations.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/leads"
              className="btn btn-molten btn-md"
            >
              Open Leads Workbench
            </Link>
            <Link
              href="/admin/leads/finder"
              className="btn btn-ghost-light btn-md"
            >
              Find New Leads
            </Link>
            <Link
              href="/admin/leads/new"
              className="btn btn-ghost-light btn-md"
            >
              Create Lead
            </Link>
          </div>
        </article>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {CMS_ENTITIES.map((entity) => {
            const config = CMS_CONFIG[entity];

            return (
              <article key={entity} className="glass rounded-card p-8 lg:p-10">
                <p className="eyebrow mb-4">Collection</p>
                <h2 className="text-3xl font-heading font-bold text-ink mb-3 tracking-tight">{config.label}</h2>
                <p className="text-body text-sm leading-relaxed mb-7">{config.description}</p>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/admin/${entity}`}
                    className="btn btn-primary btn-sm"
                  >
                    Manage {config.label}
                  </Link>
                  <Link
                    href={`/admin/${entity}/new`}
                    className="btn btn-glass btn-sm"
                  >
                    Create {config.singularLabel}
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
