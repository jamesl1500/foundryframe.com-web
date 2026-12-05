"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LeadCreateForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? ""),
      company_name: String(formData.get("company_name") ?? ""),
      website_url: String(formData.get("website_url") ?? ""),
      industry: String(formData.get("industry") ?? ""),
      contact_email: String(formData.get("contact_email") ?? ""),
      contact_phone: String(formData.get("contact_phone") ?? ""),
      company_size: String(formData.get("company_size") ?? ""),
      location: String(formData.get("location") ?? ""),
      notes: String(formData.get("notes") ?? ""),
    };

    const response = await fetch("/api/admin/leads", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const result = (await response.json()) as {
      data?: { id: string };
      error?: string;
    };

    if (!response.ok || !result.data) {
      setError(result.error ?? "Unable to create lead.");
      setLoading(false);
      return;
    }

    router.push(`/admin/leads/${result.data.id}`);
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 lg:p-8 space-y-4 glass rounded-card">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <label>
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Lead Name *</span>
          <input name="name" required className="admin-input w-full" />
        </label>

        <label>
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Company Name</span>
          <input name="company_name" className="admin-input w-full" />
        </label>

        <label className="lg:col-span-2">
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Website URL *</span>
          <input
            name="website_url"
            type="url"
            required
            placeholder="https://example.com"
            className="admin-input w-full"
          />
        </label>

        <label>
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Industry</span>
          <input name="industry" className="admin-input w-full" />
        </label>

        <label>
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Company Size</span>
          <input name="company_size" className="admin-input w-full" />
        </label>

        <label>
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Contact Email</span>
          <input name="contact_email" type="email" className="admin-input w-full" />
        </label>

        <label>
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Contact Phone</span>
          <input name="contact_phone" className="admin-input w-full" />
        </label>

        <label className="lg:col-span-2">
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Location</span>
          <input name="location" className="admin-input w-full" />
        </label>

        <label className="lg:col-span-2">
          <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Notes</span>
          <textarea name="notes" rows={4} className="admin-input w-full" />
        </label>
      </div>

      {error ? <p className="text-sm text-red-700">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="btn btn-primary btn-md disabled:opacity-60"
      >
        {loading ? "Creating..." : "Create Lead"}
      </button>
    </form>
  );
}
