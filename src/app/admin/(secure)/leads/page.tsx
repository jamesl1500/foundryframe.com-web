import Link from "next/link";
import { listLeads } from "@/lib/leads/repository";

export default async function LeadsPage() {
  const leads = await listLeads();

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-8">
          <div>
            <p className="eyebrow mb-3">AI Prospecting</p>
            <h1 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-2 tracking-tight">Lead Website Generator</h1>
            <p className="text-sm text-body max-w-3xl">
              Add leads, analyze their existing websites with Playwright + Claude, and generate tailored landing page concepts with package recommendations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/admin/leads/finder"
              className="btn btn-glass btn-md"
            >
              Find Leads
            </Link>
            <Link
              href="/admin/leads/new"
              className="btn btn-primary btn-md"
            >
              Add New Lead
            </Link>
          </div>
        </div>

        {leads.length === 0 ? (
          <div className="p-8 text-sm text-body glass rounded-card">No leads yet. Create your first lead to start analysis.</div>
        ) : (
          <div className="overflow-x-auto glass rounded-card">
            <table className="min-w-full text-sm bg-paper">
              <thead className="bg-sand/60">
                <tr>
                  {[
                    "Lead",
                    "Company",
                    "Website",
                    "Industry",
                    "Status",
                    "Analyzed",
                    "Generated",
                    "Actions",
                  ].map((label) => (
                    <th key={label} className="px-4 py-3 text-left text-[11px] uppercase text-body tracking-wider font-semibold">
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id} className="border-t border-line hover:bg-canvas">
                    <td className="px-4 py-3 text-ink">{lead.name}</td>
                    <td className="px-4 py-3 text-ink-soft">{lead.company_name || "-"}</td>
                    <td className="px-4 py-3 text-ink-soft truncate max-w-[280px]">{lead.website_url}</td>
                    <td className="px-4 py-3 text-ink-soft">{lead.industry || "-"}</td>
                    <td className="px-4 py-3 text-ink-soft">{lead.status.replaceAll("_", " ")}</td>
                    <td className="px-4 py-3 text-ink-soft">{lead.last_analyzed_at ? "Yes" : "No"}</td>
                    <td className="px-4 py-3 text-ink-soft">{lead.generated_page_slug ? "Yes" : "No"}</td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/leads/${lead.id}`}
                        className="btn btn-glass btn-sm"
                      >
                        Open Workbench
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
