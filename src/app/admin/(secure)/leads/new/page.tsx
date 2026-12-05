import Link from "next/link";
import LeadCreateForm from "@/components/admin/LeadCreateForm";

export default function NewLeadPage() {
  return (
    <section className="py-10 lg:py-12">
      <div className="max-w-[1100px] mx-auto px-6 lg:px-10">
        <div className="mb-7">
          <Link href="/admin/leads" className="text-xs uppercase text-body hover:text-molten-deep tracking-wider font-semibold">
            ← Back to Leads
          </Link>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold text-ink mt-4 mb-2 tracking-tight">Create New Lead</h1>
          <p className="text-body text-sm">
            Add a lead profile to kick off website analysis and AI-generated redesign concepts.
          </p>
        </div>

        <LeadCreateForm />
      </div>
    </section>
  );
}
