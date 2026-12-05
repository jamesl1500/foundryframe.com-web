"use client";

import Link from "next/link";
import { useMemo, useState, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import type {
  LeadAuditRecord,
  LeadGeneratedPageRecord,
  LeadProposalRecord,
  LeadRecord,
  ProposalLineItem,
  PublishedPackageReference,
  PublishedServiceReference,
} from "@/lib/leads/types";

interface Props {
  lead: LeadRecord;
  latestAudit: LeadAuditRecord | null;
  latestPage: LeadGeneratedPageRecord | null;
  latestProposal: LeadProposalRecord | null;
  packages: PublishedPackageReference[];
  services: PublishedServiceReference[];
}

type ProposalDraftItem = ProposalLineItem;
type WorkbenchTab = "details" | "proposal" | "analysis";

const workbenchTabs: Array<{ id: WorkbenchTab; label: string }> = [
  { id: "details", label: "Lead Details" },
  { id: "proposal", label: "Proposal Studio" },
  { id: "analysis", label: "Analysis" },
];

const packageCategoryPurpose: Record<string, string> = {
  "website-packages": "Standalone website builds, from a focused starter site to a bespoke digital platform.",
  "launch-bundles": "Website, brand identity, and launch support combined into one coordinated engagement.",
  "maintenance-plans": "Ongoing website security, updates, performance, and development support.",
  "marketing-packages": "Recurring visibility, traffic, and lead-generation campaigns after launch.",
};

function formatCatalogPrice(price: number | null, billingPeriod?: string | null) {
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(price ?? 0);

  return billingPeriod === "monthly" ? `${amount}/mo` : amount;
}

export default function LeadWorkbenchClient({
  lead,
  latestAudit,
  latestPage,
  latestProposal,
  packages,
  services,
}: Props) {
  const router = useRouter();
  const [state, setState] = useState({
    name: lead.name,
    company_name: lead.company_name ?? "",
    website_url: lead.website_url,
    industry: lead.industry ?? "",
    contact_email: lead.contact_email ?? "",
    contact_phone: lead.contact_phone ?? "",
    company_size: lead.company_size ?? "",
    location: lead.location ?? "",
    notes: lead.notes ?? "",
    status: lead.status,
  });
  const [saving, setSaving] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [sendingProposal, setSendingProposal] = useState(false);
  const [creatingProposal, setCreatingProposal] = useState(false);
  const [proposal, setProposal] = useState(latestProposal);
  const [proposalItems, setProposalItems] = useState<ProposalDraftItem[]>([]);
  const [proposalBrief, setProposalBrief] = useState(lead.notes ?? "");
  const [proposalInstructions, setProposalInstructions] = useState("");
  const [timelineWeeks, setTimelineWeeks] = useState(8);
  const [depositPercent, setDepositPercent] = useState(50);
  const [discount, setDiscount] = useState(0);
  const [activeTab, setActiveTab] = useState<WorkbenchTab>("details");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [draftingEmail, setDraftingEmail] = useState(false);
  const [emailDraft, setEmailDraft] = useState<{ subject: string; body: string } | null>(null);
  const [copiedField, setCopiedField] = useState<"" | "subject" | "body">("");

  const issueCount = useMemo(() => latestAudit?.seo_issues?.length ?? 0, [latestAudit]);
  const normalizedRecommendations = useMemo(() => {
    const source = latestAudit?.recommendations;

    if (!source) {
      return [] as Array<{ category: string; action: string; expectedImpact: string }>;
    }

    const collection = Array.isArray(source)
      ? source
      : typeof source === "object" && source !== null && Array.isArray((source as { items?: unknown }).items)
        ? (source as { items: unknown[] }).items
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
  }, [latestAudit]);
  const recommendationCount = useMemo(() => normalizedRecommendations.length, [normalizedRecommendations]);
  const proposalSubtotal = useMemo(
    () => proposalItems.reduce((sum, item) => sum + item.price, 0),
    [proposalItems]
  );
  const packageGroups = useMemo(() => {
    const groups = new Map<string, {
      name: string;
      slug: string;
      purpose: string;
      items: PublishedPackageReference[];
    }>();

    packages.forEach((item) => {
      const slug = item.category?.slug || "other";
      const current = groups.get(slug) ?? {
        name: item.category?.name || "Other Packages",
        slug,
        purpose: packageCategoryPurpose[slug] || "Custom packaged offers for a defined business outcome.",
        items: [],
      };
      current.items.push(item);
      groups.set(slug, current);
    });

    return Array.from(groups.values());
  }, [packages]);

  function toggleCatalogItem(item: ProposalDraftItem) {
    setProposalItems((current) => {
      const exists = current.some((entry) => entry.kind === item.kind && entry.catalogId === item.catalogId);
      return exists
        ? current.filter((entry) => !(entry.kind === item.kind && entry.catalogId === item.catalogId))
        : [...current, item];
    });
  }

  function updateProposalItem(index: number, patch: Partial<ProposalDraftItem>) {
    setProposalItems((current) => current.map((item, itemIndex) => (
      itemIndex === index ? { ...item, ...patch } : item
    )));
  }

  function addCustomItem() {
    setProposalItems((current) => [
      ...current,
      {
        catalogId: `custom-${crypto.randomUUID()}`,
        kind: "custom",
        name: "",
        description: "",
        price: 0,
        deliverables: [],
      },
    ]);
  }

  async function createProposal() {
    setCreatingProposal(true);
    setError("");
    setSuccess("");

    const response = await fetch(`/api/admin/leads/${lead.id}/proposal`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: proposalItems,
        projectBrief: proposalBrief,
        instructions: proposalInstructions,
        timelineWeeks,
        depositPercent,
        discount,
      }),
    });
    const result = (await response.json()) as { data?: LeadProposalRecord; error?: string };

    if (!response.ok || !result.data) {
      setError(result.error ?? "Proposal generation failed.");
      setCreatingProposal(false);
      return;
    }

    setProposal(result.data);
    setCreatingProposal(false);
    setSuccess("Proposal and service agreement drafts generated.");
    router.refresh();
  }

  async function saveLead() {
    setSaving(true);
    setError("");
    setSuccess("");

    const response = await fetch(`/api/admin/leads/${lead.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(state),
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setError(result.error ?? "Unable to save lead.");
      setSaving(false);
      return;
    }

    setSaving(false);
    setSuccess("Lead updated.");
    router.refresh();
  }

  async function analyzeWebsite() {
    setAnalyzing(true);
    setError("");
    setSuccess("");

    const response = await fetch(`/api/admin/leads/${lead.id}/analyze`, {
      method: "POST",
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setError(result.error ?? "Website analysis failed.");
      setAnalyzing(false);
      return;
    }

    setAnalyzing(false);
    setSuccess("Analysis completed with Playwright crawl + Claude recommendations.");
    setActiveTab("analysis");
    router.refresh();
  }

  async function generateLandingPage() {
    setGenerating(true);
    setError("");
    setSuccess("");

    const response = await fetch(`/api/admin/leads/${lead.id}/generate`, {
      method: "POST",
    });

    const result = (await response.json()) as { error?: string };

    if (!response.ok) {
      setError(result.error ?? "Landing page generation failed.");
      setGenerating(false);
      return;
    }

    setGenerating(false);
    setSuccess("Lead preview generated successfully.");
    setActiveTab("analysis");
    router.refresh();
  }

  async function draftOutreachEmail() {
    setDraftingEmail(true);
    setError("");
    setSuccess("");

    const response = await fetch(`/api/admin/leads/${lead.id}/outreach-email`, {
      method: "POST",
    });

    const result = (await response.json()) as {
      error?: string;
      data?: { subject: string; body: string };
    };

    setDraftingEmail(false);

    if (!response.ok || !result.data) {
      setError(result.error ?? "Unable to draft the client email.");
      return;
    }

    setEmailDraft({ subject: result.data.subject, body: result.data.body });
    setActiveTab("analysis");
  }

  async function copyEmailField(field: "subject" | "body") {
    if (!emailDraft) return;

    try {
      await navigator.clipboard.writeText(emailDraft[field]);
      setCopiedField(field);
      setTimeout(() => setCopiedField(""), 2000);
    } catch {
      setError("Couldn't copy to the clipboard. Select the text and copy it manually.");
    }
  }

  async function sendProposalEmail() {
    setSendingProposal(true);
    setError("");
    setSuccess("");

    const response = await fetch(`/api/admin/leads/${lead.id}/send-proposal`, {
      method: "POST",
    });

    const result = (await response.json()) as {
      error?: string;
      sentTo?: string;
    };

    if (!response.ok) {
      setError(result.error ?? "Unable to send proposal email.");
      setSendingProposal(false);
      return;
    }

    setSendingProposal(false);
    setSuccess(`Proposal email sent to ${result.sentTo ?? (state.contact_email || "lead contact")}.`);
    router.refresh();
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) {
    let nextIndex = currentIndex;

    if (event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % workbenchTabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + workbenchTabs.length) % workbenchTabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = workbenchTabs.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = workbenchTabs[nextIndex];
    setActiveTab(nextTab.id);
    document.getElementById(`lead-tab-${nextTab.id}`)?.focus();
  }

  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 p-6 glass rounded-card">
          <div>
            <p className="eyebrow mb-2">Lead Workbench</p>
            <h1 className="text-4xl font-heading font-bold text-ink tracking-tight">{lead.company_name || lead.name}</h1>
            <p className="text-sm text-body mt-2">{lead.website_url}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={analyzeWebsite}
              disabled={analyzing}
              className="btn btn-primary btn-sm disabled:opacity-60"
            >
              {analyzing ? "Analyzing..." : "Analyze Website"}
            </button>
            <button
              type="button"
              onClick={generateLandingPage}
              disabled={generating}
              className="btn btn-glass btn-sm disabled:opacity-60"
            >
              {generating ? "Generating..." : "Generate Landing Page"}
            </button>
            {latestPage ? (
              <Link
                href={`/lead-preview/${latestPage.slug}`}
                target="_blank"
                className="btn btn-glass btn-sm"
              >
                Open Preview
              </Link>
            ) : null}
            <button
              type="button"
              onClick={sendProposalEmail}
              disabled={sendingProposal || !latestPage || !state.contact_email}
              className="btn btn-glass btn-sm disabled:opacity-50"
            >
              {sendingProposal ? "Sending..." : "Send Proposal Email"}
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Lead workspace sections"
          className="glass-nav grid grid-cols-3 gap-1 rounded-full p-1.5"
        >
          {workbenchTabs.map((tab, index) => {
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                id={`lead-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`lead-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`rounded-full border px-3 py-2.5 text-sm transition-colors ${
                  isActive
                    ? "border-ink bg-ink font-semibold text-white"
                    : "border-transparent text-ink-soft hover:border-ink hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {error ? <p className="text-sm text-red-700">{error}</p> : null}
        {success ? <p className="text-sm text-green-800">{success}</p> : null}

        <div
          id="lead-panel-details"
          role="tabpanel"
          aria-labelledby="lead-tab-details"
          tabIndex={0}
          hidden={activeTab !== "details"}
          className="p-6 glass rounded-card"
        >
          <p className="text-xs uppercase text-muted mb-4 tracking-wider font-semibold">Lead Details</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {[
              ["Lead Name", "name"],
              ["Company", "company_name"],
              ["Website", "website_url"],
              ["Industry", "industry"],
              ["Contact Email", "contact_email"],
              ["Contact Phone", "contact_phone"],
              ["Company Size", "company_size"],
              ["Location", "location"],
            ].map(([label, key]) => (
              <label key={key}>
                <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">{label}</span>
                <input
                  value={String(state[key as keyof typeof state] ?? "")}
                  onChange={(event) => setState((current) => ({ ...current, [key]: event.target.value }))}
                  className="admin-input w-full"
                />
              </label>
            ))}

            <label>
              <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Status</span>
              <select
                value={state.status}
                onChange={(event) => setState((current) => ({ ...current, status: event.target.value as typeof state.status }))}
                className="admin-input w-full"
               
              >
                <option value="new">New</option>
                <option value="qualified">Qualified</option>
                <option value="analysis_ready">Analysis Ready</option>
                <option value="proposal_generated">Proposal Generated</option>
                <option value="sent">Sent</option>
                <option value="closed_won">Closed Won</option>
                <option value="closed_lost">Closed Lost</option>
              </select>
            </label>

            <label className="lg:col-span-2">
              <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Notes</span>
              <textarea
                rows={4}
                value={state.notes}
                onChange={(event) => setState((current) => ({ ...current, notes: event.target.value }))}
                className="admin-input w-full"
              />
            </label>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={saveLead}
              disabled={saving}
              className="btn btn-primary btn-sm disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Lead"}
            </button>
            <Link href="/admin/leads" className="text-xs uppercase text-body hover:text-molten-deep tracking-wider font-semibold">
              Back to Leads
            </Link>
          </div>
        </div>

        <div
          id="lead-panel-proposal"
          role="tabpanel"
          aria-labelledby="lead-tab-proposal"
          tabIndex={0}
          hidden={activeTab !== "proposal"}
          className="glass rounded-card"
        >
          <div className="p-6 border-b border-line flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-xs uppercase text-muted mb-2 tracking-wider font-semibold">Proposal Studio</p>
              <h2 className="text-2xl font-heading font-bold text-ink tracking-tight">Scope, price, generate.</h2>
            </div>
            <div className="md:text-right">
              <p className="text-[11px] uppercase text-muted tracking-wider font-semibold">Proposal Total</p>
              <p className="text-2xl font-heading font-bold text-ink tracking-tight">
                {formatCatalogPrice(Math.max(0, proposalSubtotal - discount))}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[1.2fr_0.8fr]">
            <div className="p-6 xl:border-r border-line space-y-8">
              <section>
                <div className="flex items-baseline gap-3 mb-5">
                  <span className="text-xs font-bold text-ink">01</span>
                  <div>
                    <h3 className="text-sm font-bold text-ink">Choose the offer</h3>
                    <p className="text-xs text-muted mt-1">Packages are grouped by what they accomplish.</p>
                  </div>
                </div>
                <div className="space-y-5">
                  {packageGroups.map((group) => (
                    <div key={group.slug}>
                      <div className="mb-2">
                        <p className="text-xs font-bold uppercase text-ink tracking-wider font-semibold">{group.name}</p>
                        <p className="text-xs text-muted mt-1">{group.purpose}</p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {group.items.map((item) => {
                          const selected = proposalItems.some((entry) => entry.kind === "package" && entry.catalogId === item.id);
                          return (
                            <label key={item.id} className={`flex gap-3 border p-3 cursor-pointer rounded-bubble ${selected ? "border-ink bg-line" : "border-line hover:border-ink/50"}`}>
                              <input
                                type="checkbox"
                                checked={selected}
                                onChange={() => toggleCatalogItem({
                                  catalogId: item.id,
                                  kind: "package",
                                  name: item.name,
                                  description: item.description || item.tagline || "",
                                  price: item.price ?? 0,
                                  deliverables: item.features ?? [],
                                })}
                                className="mt-1 accent-ink"
                              />
                              <span className="min-w-0">
                                <span className="flex items-baseline justify-between gap-2">
                                  <span className="text-sm font-bold text-ink">{item.name}</span>
                                  <span className="text-xs text-ink-soft shrink-0">{formatCatalogPrice(item.price, item.billing_period)}</span>
                                </span>
                                <span className="block text-xs text-muted mt-1 line-clamp-2">{item.description || item.tagline}</span>
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>

                <details className="mt-5 glass rounded-card">
                  <summary className="cursor-pointer px-4 py-3 text-xs font-bold uppercase text-ink-soft hover:text-molten-deep tracking-wider font-semibold">
                    Add individual services ({services.length})
                  </summary>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 border-t border-line">
                    {services.map((item) => {
                      const selected = proposalItems.some((entry) => entry.kind === "service" && entry.catalogId === item.id);
                      return (
                        <label key={item.id} className={`flex gap-3 border p-3 cursor-pointer rounded-bubble ${selected ? "border-ink bg-line" : "border-line hover:border-ink/50"}`}>
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() => toggleCatalogItem({
                              catalogId: item.id,
                              kind: "service",
                              name: item.name,
                              description: item.description || item.short_description || "",
                              price: item.starting_price ?? 0,
                              deliverables: item.deliverables ?? [],
                            })}
                            className="mt-1 accent-ink"
                          />
                          <span className="min-w-0">
                            <span className="flex items-baseline justify-between gap-2">
                              <span className="text-sm font-bold text-ink">{item.name}</span>
                              <span className="text-xs text-ink-soft shrink-0">{formatCatalogPrice(item.starting_price)}</span>
                            </span>
                            <span className="block text-xs text-muted mt-1 line-clamp-2">{item.short_description || item.description}</span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </details>
              </section>

              <section>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-baseline gap-3">
                    <span className="text-xs font-bold text-ink">02</span>
                    <h3 className="text-sm font-bold text-ink">Review scope and pricing</h3>
                  </div>
                  <button type="button" onClick={addCustomItem} className="text-xs uppercase text-ink-soft hover:text-molten-deep tracking-wider font-semibold">
                    + Custom item
                  </button>
                </div>
                {proposalItems.length === 0 ? (
                  <p className="text-sm text-muted border border-dashed border-ink/25 p-4 rounded-bubble">No scope selected.</p>
                ) : (
                  <div className="divide-y divide-line border-y border-line">
                    {proposalItems.map((item, index) => (
                      <div key={`${item.kind}-${item.catalogId}`} className="grid grid-cols-1 sm:grid-cols-[1fr_130px_auto] gap-2 py-3">
                        <div className="space-y-2">
                          <input
                            value={item.name}
                            disabled={item.kind !== "custom"}
                            onChange={(event) => updateProposalItem(index, { name: event.target.value })}
                            aria-label={`Name for item ${index + 1}`}
                            className="admin-input admin-input-sm admin-input-bare w-full"
                          />
                          {item.kind === "custom" ? (
                            <input
                              value={item.description}
                              onChange={(event) => updateProposalItem(index, { description: event.target.value })}
                              placeholder="What is included?"
                              aria-label={`Description for item ${index + 1}`}
                              className="admin-input admin-input-sm w-full"
                            />
                          ) : null}
                        </div>
                        <label>
                          <span className="sr-only">Price for {item.name || `item ${index + 1}`}</span>
                          <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={item.price}
                            onChange={(event) => updateProposalItem(index, { price: Number(event.target.value) })}
                            className="admin-input admin-input-sm w-full"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setProposalItems((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                          aria-label={`Remove ${item.name || `item ${index + 1}`}`}
                          className="px-3 py-2 text-xs text-muted hover:text-molten-deep"
                        >
                          Remove
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>

            <section className="p-6 space-y-5">
              <div className="flex items-baseline gap-3">
                <span className="text-xs font-bold text-ink">03</span>
                <div>
                  <h3 className="text-sm font-bold text-ink">Brief and terms</h3>
                  <p className="text-xs text-muted mt-1">Claude writes the narrative; your inputs control the deal.</p>
                </div>
              </div>
              <label className="block">
                <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Project brief</span>
                <textarea
                  rows={7}
                  value={proposalBrief}
                  onChange={(event) => setProposalBrief(event.target.value)}
                  placeholder="Client goals, audience, constraints, and desired outcome."
                  className="admin-input w-full"
                />
              </label>
              <div className="grid grid-cols-3 gap-3">
                <label>
                  <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Weeks</span>
                  <input type="number" min="1" max="104" value={timelineWeeks} onChange={(event) => setTimelineWeeks(Number(event.target.value))} className="admin-input w-full" />
                </label>
                <label>
                  <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Deposit %</span>
                  <input type="number" min="0" max="100" value={depositPercent} onChange={(event) => setDepositPercent(Number(event.target.value))} className="admin-input w-full" />
                </label>
                <label>
                  <span className="block text-[11px] uppercase text-muted mb-2 tracking-wider font-semibold">Discount</span>
                  <input type="number" min="0" max={proposalSubtotal} value={discount} onChange={(event) => setDiscount(Number(event.target.value))} className="admin-input w-full" />
                </label>
              </div>
              <details className="glass rounded-card">
                <summary className="cursor-pointer px-4 py-3 text-[11px] uppercase text-body hover:text-molten-deep tracking-wider font-semibold">
                  Claude direction (optional)
                </summary>
                <div className="p-3 border-t border-line">
                  <textarea
                    rows={3}
                    value={proposalInstructions}
                    onChange={(event) => setProposalInstructions(event.target.value)}
                    placeholder="Tone, priorities, or strategic context."
                    className="admin-input w-full"
                  />
                </div>
              </details>
              <button
                type="button"
                onClick={createProposal}
                disabled={creatingProposal || proposalItems.length === 0 || proposalBrief.trim().length < 20}
                className="btn btn-primary w-full disabled:opacity-50"
              >
                {creatingProposal ? "Drafting with Claude..." : "Generate Documents"}
              </button>

              {proposal ? (
                <div className="border border-emerald-600/40 p-4 space-y-4 rounded-bubble">
                  <div>
                    <p className="text-[11px] uppercase text-emerald-800 tracking-wider font-semibold">Latest Draft</p>
                    <h3 className="text-lg font-heading font-bold text-ink mt-2 tracking-tight">{proposal.title}</h3>
                    <p className="text-xs text-body mt-1">
                      {formatCatalogPrice(proposal.total)} · Valid through {proposal.valid_until}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(["proposal", "agreement"] as const).map((document) => (
                      <a
                        key={document}
                        href={`/api/admin/leads/${lead.id}/proposal/${proposal.id}/${document}/docx`}
                        className="btn btn-glass btn-sm text-center"
                      >
                        Download {document === "proposal" ? "Proposal" : "Agreement"}
                      </a>
                    ))}
                  </div>
                  <p className="text-xs text-amber-800">Review business and legal terms before sending.</p>
                </div>
              ) : null}
            </section>
          </div>
        </div>

        <div
          id="lead-panel-analysis"
          role="tabpanel"
          aria-labelledby="lead-tab-analysis"
          tabIndex={0}
          hidden={activeTab !== "analysis"}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <article className="p-6 glass rounded-card">
            <p className="text-xs uppercase text-muted mb-4 tracking-wider font-semibold">Latest Analysis</p>
            {!latestAudit ? (
              <p className="text-sm text-body">No analysis yet. Run Analyze Website to generate a detailed Playwright + Claude audit.</p>
            ) : (
              <div className="space-y-4">
                <p className="text-4xl font-heading font-bold text-ink tracking-tight">{latestAudit.score ?? "-"}/100</p>
                <p className="text-sm text-ink-soft">{latestAudit.executive_summary}</p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 glass rounded-bubble">
                    <p className="text-[11px] uppercase text-muted tracking-wider font-semibold">Issues Found</p>
                    <p className="text-2xl font-bold text-ink">{issueCount}</p>
                  </div>
                  <div className="p-3 glass rounded-bubble">
                    <p className="text-[11px] uppercase text-muted tracking-wider font-semibold">Recommendations</p>
                    <p className="text-2xl font-bold text-ink">{recommendationCount}</p>
                  </div>
                </div>
                {latestAudit.crawl_snapshot?.pageSpeed?.mobile || latestAudit.crawl_snapshot?.pageSpeed?.desktop ? (
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 glass rounded-bubble">
                      <p className="text-[11px] uppercase text-muted tracking-wider font-semibold">PageSpeed Mobile</p>
                      <p className="text-2xl font-bold text-ink">{latestAudit.crawl_snapshot.pageSpeed.mobile?.performanceScore ?? "-"}</p>
                    </div>
                    <div className="p-3 glass rounded-bubble">
                      <p className="text-[11px] uppercase text-muted tracking-wider font-semibold">PageSpeed Desktop</p>
                      <p className="text-2xl font-bold text-ink">{latestAudit.crawl_snapshot.pageSpeed.desktop?.performanceScore ?? "-"}</p>
                    </div>
                  </div>
                ) : null}
                <div className="grid grid-cols-2 gap-3">
                    <Link
                    href={`/admin/leads/${lead.id}/analysis`}
                    className="btn btn-glass btn-sm inline-flex"
                    >
                    View Detailed Analysis
                    </Link>

                    {latestAudit.screenshot_url ? (
                    <Link href={latestAudit.screenshot_url} target="_blank" className="btn btn-glass btn-sm inline-flex">
                        Open Captured Screenshot
                    </Link>
                    ) : null}
                </div>
              </div>
            )}
          </article>

          <article className="p-6 glass rounded-card">
            <p className="text-xs uppercase text-muted mb-4 tracking-wider font-semibold">Generated Preview</p>
            {!latestPage ? (
              <p className="text-sm text-body">No generated page yet. After analysis, use Generate Landing Page to build a personalized concept with package recommendations.</p>
            ) : (
              <div className="space-y-4">
                <h3 className="text-2xl font-heading font-bold text-ink tracking-tight">{latestPage.page_title}</h3>
                <p className="text-sm text-ink-soft">{latestPage.hero_subheadline}</p>
                <p className="text-xs uppercase text-muted tracking-wider font-semibold">
                  Packages: {Array.isArray(latestPage.package_recommendations) ? latestPage.package_recommendations.length : 0}
                </p>
                <Link
                  href={`/lead-preview/${latestPage.slug}`}
                  target="_blank"
                  className="btn btn-glass btn-sm inline-flex"
                >
                  Open Landing Preview
                </Link>
              </div>
            )}
          </article>

          <article className="p-6 lg:col-span-2 glass rounded-card">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
              <div>
                <p className="text-xs uppercase text-muted tracking-wider font-semibold">Client Email</p>
                <p className="text-sm text-body mt-1">
                  A personal outreach email built from the analysis{latestPage ? " and landing preview" : ""}. Edit it, then copy it into your mail app.
                </p>
              </div>
              <button
                type="button"
                onClick={draftOutreachEmail}
                disabled={draftingEmail || !latestAudit}
                className="btn btn-primary btn-sm disabled:opacity-50"
              >
                {draftingEmail ? "Drafting..." : emailDraft ? "Redraft Email" : "Draft Email"}
              </button>
            </div>
            {!latestAudit ? (
              <p className="text-sm text-body">Run Analyze Website first. The email is written from the audit findings.</p>
            ) : !emailDraft ? (
              <p className="text-sm text-body">
                No draft yet.{latestPage ? "" : " Generate a landing page first if you want the email to include a preview link."}
              </p>
            ) : (
              <div className="space-y-4">
                {state.contact_email ? (
                  <p className="text-sm text-body">
                    To: <span className="text-ink">{state.contact_email}</span>
                  </p>
                ) : (
                  <p className="text-sm text-amber-800">No contact email on this lead yet. Add one in Lead Details.</p>
                )}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="outreach-subject" className="text-[11px] uppercase text-muted tracking-wider font-semibold">Subject</label>
                    <button
                      type="button"
                      onClick={() => copyEmailField("subject")}
                      className="text-[11px] uppercase text-accent-ink hover:text-molten-deep tracking-wider font-semibold"
                    >
                      {copiedField === "subject" ? "Copied" : "Copy Subject"}
                    </button>
                  </div>
                  <input
                    id="outreach-subject"
                    value={emailDraft.subject}
                    onChange={(event) => setEmailDraft({ ...emailDraft, subject: event.target.value })}
                    className="admin-input w-full"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label htmlFor="outreach-body" className="text-[11px] uppercase text-muted tracking-wider font-semibold">Body</label>
                    <button
                      type="button"
                      onClick={() => copyEmailField("body")}
                      className="text-[11px] uppercase text-accent-ink hover:text-molten-deep tracking-wider font-semibold"
                    >
                      {copiedField === "body" ? "Copied" : "Copy Body"}
                    </button>
                  </div>
                  <textarea
                    id="outreach-body"
                    value={emailDraft.body}
                    onChange={(event) => setEmailDraft({ ...emailDraft, body: event.target.value })}
                    rows={16}
                    className="admin-input w-full leading-relaxed"
                  />
                </div>
                <a
                  href={`mailto:${encodeURIComponent(state.contact_email)}?subject=${encodeURIComponent(emailDraft.subject)}&body=${encodeURIComponent(emailDraft.body)}`}
                  className="btn btn-glass btn-sm inline-flex"
                >
                  Open in Mail App
                </a>
              </div>
            )}
          </article>
        </div>
      </div>
    </section>
  );
}
