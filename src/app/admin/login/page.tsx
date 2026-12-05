"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const supabase = createSupabaseBrowserClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (signInError) {
      setError(signInError.message || "Login failed.");
      setLoading(false);
      return;
    }

    router.push("/admin");
    router.refresh();
  }

  return (
    <section className="flex items-start py-14 lg:py-20">
      <div className="max-w-lg mx-auto w-full px-6">
        <div className="p-8 glass rounded-card">
          <p className="eyebrow mb-4">Foundry Frame CMS</p>
          <h1 className="text-4xl font-heading font-bold text-ink mb-3 tracking-tight">Admin Access</h1>
          <p className="text-sm text-body mb-8">
            Sign in with your Supabase account to manage case studies, services, packages, and clients.
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            <label className="block">
              <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Email</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                type="email"
                required
                className="admin-input w-full"
                placeholder="admin@foundryframe.com"
              />
            </label>

            <label className="block">
              <span className="block text-xs uppercase text-body mb-2 tracking-wider font-semibold">Password</span>
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                required
                className="admin-input w-full"
                placeholder="Your secure password"
              />
            </label>

            {error && <p className="text-sm text-red-700">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="btn btn-primary btn-md w-full disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in to CMS"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
