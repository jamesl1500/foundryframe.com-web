import Link from "next/link";
import { notFound } from "next/navigation";
import { getLeadById, getLatestLeadAudit } from "@/lib/leads/repository";
import type { PageSpeedResult, PageSpeedSummary } from "@/lib/leads/types";

function severityClasses(severity: "high" | "medium" | "low") {
  if (severity === "high") {
    return "border-red-600/40 text-red-800";
  }

  if (severity === "medium") {
    return "border-amber-600/40 text-amber-800";
  }

  return "border-emerald-600/40 text-emerald-800";
}

function normalizeRecommendations(input: unknown) {
  if (!input) {
    return [] as Array<{ category: string; action: string; expectedImpact: string }>;
  }

  const collection = Array.isArray(input)
    ? input
    : typeof input === "object" && input !== null && Array.isArray((input as { items?: unknown }).items)
      ? (input as { items: unknown[] }).items
      : [];

  return collection
    .map((entry) => {
      if (typeof entry === "string") {
        return {
          category: "seo",
          action: entry,
          expectedImpact: "",
        };
      }

      if (!entry || typeof entry !== "object") {
        return null;
      }

      const record = entry as Record<string, unknown>;
      const action =
        typeof record.action === "string"
          ? record.action
          : typeof record.title === "string"
            ? record.title
            : typeof record.recommendation === "string"
              ? record.recommendation
              : "";

      if (!action) {
        return null;
      }

      const category =
        typeof record.category === "string"
          ? record.category
          : typeof record.type === "string"
            ? record.type
            : "seo";

      const expectedImpact =
        typeof record.expectedImpact === "string"
          ? record.expectedImpact
          : typeof record.expected_impact === "string"
            ? record.expected_impact
            : typeof record.impact === "string"
              ? record.impact
              : "";

      return {
        category,
        action,
        expectedImpact,
      };
    })
    .filter((item): item is { category: string; action: string; expectedImpact: string } => item !== null);
}

/* Lighthouse's own colour bands: 90+ good, 50-89 needs improvement. */
function scoreClasses(score: number | null) {
  if (score === null) return "border-ink/25 text-body";
  if (score >= 90) return "border-emerald-600/40 text-emerald-800";
  if (score >= 50) return "border-amber-600/40 text-amber-800";
  return "border-red-600/40 text-red-800";
}

function formatSeconds(ms: number | null) {
  return ms === null ? "-" : `${(ms / 1000).toFixed(1)}s`;
}

function formatMs(ms: number | null) {
  return ms === null ? "-" : `${Math.round(ms)}ms`;
}

function formatCls(value: number | null) {
  return value === null ? "-" : value.toFixed(2);
}

function PageSpeedPanel({ result }: { result: PageSpeedResult }) {
  const scores: Array<[string, number | null]> = [
    ["Performance", result.performanceScore],
    ["Accessibility", result.accessibilityScore],
    ["Best Practices", result.bestPracticesScore],
    ["SEO", result.seoScore],
  ];
  const labMetrics: Array<[string, string]> = [
    ["First Contentful Paint", formatSeconds(result.lab.firstContentfulPaintMs)],
    ["Largest Contentful Paint", formatSeconds(result.lab.largestContentfulPaintMs)],
    ["Total Blocking Time", formatMs(result.lab.totalBlockingTimeMs)],
    ["Speed Index", formatSeconds(result.lab.speedIndexMs)],
    ["Cumulative Layout Shift", formatCls(result.lab.cumulativeLayoutShift)],
  ];

  return (
    <div className="p-4 space-y-4 glass rounded-card">
      <p className="text-sm font-semibold text-ink capitalize">{result.strategy}</p>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {scores.map(([label, score]) => (
          <div key={label} className={`border rounded-bubble p-3 ${scoreClasses(score)}`}>
            <p className="text-[11px] uppercase text-muted tracking-wider font-semibold">{label}</p>
            <p className="text-2xl font-heading font-bold">{score ?? "-"}</p>
          </div>
        ))}
      </div>
      <div>
        <p className="text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Lab Metrics</p>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-sm">
          {labMetrics.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3 border-b border-line py-1">
              <dt className="text-body">{label}</dt>
              <dd className="text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      {result.field ? (
        <div>
          <p className="text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">
            Real Visitors (Chrome UX Report){result.field.overallCategory ? `: ${result.field.overallCategory.toLowerCase()}` : ""}
          </p>
          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-1 text-sm">
            <div className="flex justify-between gap-3 border-b border-line py-1">
              <dt className="text-body">LCP</dt>
              <dd className="text-ink">{formatSeconds(result.field.largestContentfulPaintMs)}</dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-line py-1">
              <dt className="text-body">INP</dt>
              <dd className="text-ink">{formatMs(result.field.interactionToNextPaintMs)}</dd>
            </div>
            <div className="flex justify-between gap-3 border-b border-line py-1">
              <dt className="text-body">CLS</dt>
              <dd className="text-ink">{formatCls(result.field.cumulativeLayoutShift)}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <p className="text-xs text-muted">No real-visitor data. The site doesn&apos;t get enough Chrome traffic for Google to report it.</p>
      )}
      {result.opportunities.length > 0 ? (
        <div>
          <p className="text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Biggest Opportunities</p>
          <ul className="space-y-1 text-sm text-ink-soft">
            {result.opportunities.map((opportunity) => (
              <li key={opportunity.title} className="flex justify-between gap-3">
                <span>{opportunity.title}</span>
                <span className="text-muted shrink-0">~{formatSeconds(opportunity.savingsMs)} saved</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}

function PageSpeedSection({ pageSpeed }: { pageSpeed: PageSpeedSummary | undefined }) {
  if (!pageSpeed) {
    return (
      <article className="p-6 space-y-2 glass rounded-card">
        <p className="text-xs uppercase text-muted tracking-wider font-semibold">Google PageSpeed</p>
        <p className="text-sm text-body">This analysis ran before PageSpeed was added. Run Analyze Website again to include it.</p>
      </article>
    );
  }

  const results = [pageSpeed.mobile, pageSpeed.desktop].filter(
    (result): result is PageSpeedResult => result !== null,
  );

  return (
    <article className="p-6 space-y-4 glass rounded-card">
      <p className="text-xs uppercase text-muted tracking-wider font-semibold">Google PageSpeed</p>
      {pageSpeed.error ? <p className="text-sm text-amber-800">PageSpeed issue: {pageSpeed.error}</p> : null}
      {results.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {results.map((result) => (
            <PageSpeedPanel key={result.strategy} result={result} />
          ))}
        </div>
      ) : null}
    </article>
  );
}

export default async function LeadAnalysisPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [lead, latestAudit] = await Promise.all([
    getLeadById(id),
    getLatestLeadAudit(id),
  ]);

  if (!lead) {
    notFound();
  }

  const normalizedRecommendations = normalizeRecommendations(latestAudit?.recommendations);

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-8">
        <div className="p-6 glass rounded-card">
          <Link href={`/admin/leads/${lead.id}`} className="text-xs uppercase text-body hover:text-molten-deep tracking-wider font-semibold">
            ← Back to Lead Workbench
          </Link>
          <p className="eyebrow mt-5 mb-2">Detailed Analysis</p>
          <h1 className="text-4xl font-heading font-bold text-ink tracking-tight">{lead.company_name || lead.name}</h1>
          <p className="text-sm text-body mt-2">{lead.website_url}</p>
        </div>

        {!latestAudit ? (
          <div className="p-6 text-sm text-body glass rounded-card">
            No analysis found yet. Return to the workbench and run Analyze Website.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <article className="p-4 glass rounded-card">
                <p className="text-[11px] uppercase text-muted mb-1 tracking-wider font-semibold">Score</p>
                <p className="text-3xl font-heading font-bold text-ink tracking-tight">{latestAudit.score ?? "-"}/100</p>
              </article>
              <article className="p-4 glass rounded-card">
                <p className="text-[11px] uppercase text-muted mb-1 tracking-wider font-semibold">Issues</p>
                <p className="text-3xl font-heading font-bold text-ink tracking-tight">{latestAudit.seo_issues?.length ?? 0}</p>
              </article>
              <article className="p-4 glass rounded-card">
                <p className="text-[11px] uppercase text-muted mb-1 tracking-wider font-semibold">Recommendations</p>
                <p className="text-3xl font-heading font-bold text-ink tracking-tight">{normalizedRecommendations.length}</p>
              </article>
              <article className="p-4 glass rounded-card">
                <p className="text-[11px] uppercase text-muted mb-1 tracking-wider font-semibold">Captured</p>
                <p className="text-sm text-ink-soft">{new Date(latestAudit.created_at).toLocaleString()}</p>
              </article>
            </div>

            <article className="p-6 space-y-3 glass rounded-card">
              <p className="text-xs uppercase text-muted tracking-wider font-semibold">Executive Summary</p>
              <p className="text-sm text-ink-soft leading-relaxed">{latestAudit.executive_summary || "No summary provided."}</p>
            </article>

            <PageSpeedSection pageSpeed={latestAudit.crawl_snapshot?.pageSpeed} />

            {Array.isArray(latestAudit.strengths) && latestAudit.strengths.length > 0 ? (
              <article className="p-6 space-y-3 glass rounded-card">
                <p className="text-xs uppercase text-muted tracking-wider font-semibold">Strengths</p>
                <ul className="space-y-2 text-sm text-ink-soft">
                  {latestAudit.strengths.map((strength, index) => (
                    <li key={`${strength}-${index}`}>• {strength}</li>
                  ))}
                </ul>
              </article>
            ) : null}

            {Array.isArray(latestAudit.seo_issues) && latestAudit.seo_issues.length > 0 ? (
              <article className="p-6 space-y-3 glass rounded-card">
                <p className="text-xs uppercase text-muted tracking-wider font-semibold">Issues Found</p>
                <div className="space-y-3">
                  {latestAudit.seo_issues.map((issue, index) => (
                    <div key={`${issue.title}-${index}`} className="p-4 space-y-2 glass rounded-card">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-base font-semibold text-ink">{issue.title}</h3>
                        <span className={`px-2 py-1 text-[11px] uppercase border rounded-full tracking-wider font-semibold ${severityClasses(issue.severity)}`}>
                          {issue.severity}
                        </span>
                      </div>
                      <p className="text-xs uppercase text-muted tracking-wider font-semibold">Why It Matters</p>
                      <p className="text-sm text-ink-soft">{issue.whyItMatters}</p>
                      <p className="text-xs uppercase text-muted tracking-wider font-semibold">Recommendation</p>
                      <p className="text-sm text-ink-soft">{issue.recommendation}</p>
                    </div>
                  ))}
                </div>
              </article>
            ) : null}

            {normalizedRecommendations.length > 0 ? (
              <article className="p-6 space-y-3 glass rounded-card">
                <p className="text-xs uppercase text-muted tracking-wider font-semibold">Recommendations</p>
                <div className="space-y-3">
                  {normalizedRecommendations.map((recommendation, index) => (
                    <div key={`${recommendation.action}-${index}`} className="p-4 space-y-2 glass rounded-card">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-base font-semibold text-ink">{recommendation.action}</h3>
                        <span className="btn btn-glass btn-sm">
                          {recommendation.category}
                        </span>
                      </div>
                      <p className="text-xs uppercase text-muted tracking-wider font-semibold">Expected Impact</p>
                      <p className="text-sm text-ink-soft">{recommendation.expectedImpact || "Impact details were not provided."}</p>
                    </div>
                  ))}
                </div>
              </article>
            ) : null}

            {latestAudit.full_report_markdown ? (
              <article className="p-6 space-y-3 glass rounded-card">
                <p className="text-xs uppercase text-muted tracking-wider font-semibold">Full Report</p>
                <pre className="text-xs leading-relaxed text-ink-soft whitespace-pre-wrap">
                  {latestAudit.full_report_markdown}
                </pre>
              </article>
            ) : null}

            <div className="flex flex-wrap gap-3 mt-6">
              {latestAudit.screenshot_url ? (
                <Link href={latestAudit.screenshot_url} target="_blank" className="btn btn-glass btn-sm">
                  Open Captured Screenshot
                </Link>
              ) : null}
              <Link href={`/admin/leads/${lead.id}`} className="btn btn-glass btn-sm">
                Back to Workbench
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
