import { listFoundingApplications } from "@/lib/founding/repository";
import { describeLeadSource } from "@/lib/lead-source";

async function loadApplications() {
  try {
    return { applications: await listFoundingApplications(), loadError: "" };
  } catch (error) {
    return {
      applications: [],
      loadError: error instanceof Error ? error.message : "Unable to load founding applications",
    };
  }
}

export default async function FoundingApplicationsPage() {
  const { applications, loadError } = await loadApplications();

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="mb-8">
          <p className="eyebrow mb-3">Founding Clients</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-ink mb-2 tracking-tight">Applications</h1>
          <p className="text-sm text-body max-w-3xl">
            Every application sent from /founding. Each one is also emailed to jlatten@ and leads@ when it
            comes in.
          </p>
        </div>

        {loadError ? (
          <div className="border border-red-600/40 bg-red-50 p-6 text-sm text-red-800 rounded-bubble">
            {loadError}. If the table doesn&apos;t exist yet, run
            <code className="mx-1">supabase/migrations/20261001000000_founding_applications.sql</code>
            against the Supabase project.
          </div>
        ) : applications.length === 0 ? (
          <div className="p-8 text-sm text-body glass rounded-card">No applications yet.</div>
        ) : (
          <div className="overflow-x-auto glass rounded-card">
            <table className="w-full text-sm text-left">
              <thead className="text-[11px] uppercase text-muted border-b border-line tracking-wider font-semibold">
                <tr>
                  <th className="p-4">Received</th>
                  <th className="p-4">Name</th>
                  <th className="p-4">Business</th>
                  <th className="p-4">Website</th>
                  <th className="p-4">Timeline</th>
                  <th className="p-4">Budget</th>
                  <th className="p-4">Source</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((application) => (
                  <tr key={application.id} className="border-b border-line last:border-b-0 text-ink-soft">
                    <td className="p-4 whitespace-nowrap">
                      {new Date(application.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="p-4">
                      <span className="block text-ink">{application.name}</span>
                      <a href={`mailto:${application.email}`} className="text-xs text-muted hover:text-molten-deep">
                        {application.email}
                      </a>
                    </td>
                    <td className="p-4">{application.business}</td>
                    <td className="p-4 break-all">{application.website_url || "None"}</td>
                    <td className="p-4">{application.timeline}</td>
                    <td className="p-4">{application.budget_range}</td>
                    <td className="p-4 text-xs text-body min-w-[220px]">{describeLeadSource(application.source)}</td>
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
