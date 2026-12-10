import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { breadcrumbList } from "@/lib/seo/schema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read Foundry Frame's privacy policy, including how we collect, use, and protect personal information.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy",
    description:
      "Read how Foundry Frame collects, uses, and protects personal information.",
    url: "/privacy",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Foundry Frame | Ohio Web Design & Branding Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy",
    description:
      "Read how Foundry Frame collects, uses, and protects personal information.",
    images: ["/twitter-image"],
  },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbList([{ name: "Privacy Policy", path: "/privacy" }])} />
    <section className="pt-36 pb-20 lg:pt-44 lg:pb-28">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-10 [&>*]:max-w-4xl">
        <p className="eyebrow mb-4">
          Legal
        </p>
        <h1 className="mb-8 text-4xl font-heading font-bold text-ink sm:text-5xl">
          Privacy Policy
        </h1>
        <div className="space-y-6 text-sm leading-relaxed text-ink-soft">
          <p>
            Foundry Frame respects your privacy. This policy explains how we
            collect, use, and protect the information you share with us through
            this website.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Information We Collect
          </h2>
          <p>
            We may collect your name, email address, company information, and
            message details when you submit our contact form or communicate with
            us directly.
          </p>
          <p>
            When you arrive from an ad, email, or another website, we store a
            small cookie on your device for up to 90 days noting where you came
            from (such as the campaign name or referring site). If you later
            send us a form, that note is attached so we know which of our
            marketing reached you.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Analytics and Advertising
          </h2>
          <p>
            We use these services to see how visitors find and use this website
            and to measure our advertising:
          </p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              <strong>Google Analytics and Google Tag Manager:</strong> pages
              viewed, actions such as button clicks, form progress and
              purchases, the site or campaign that brought you, and general
              device and location information.
            </li>
            <li>
              <strong>Google Ads:</strong> whether a visit that followed one of
              our ads led to an inquiry or other action.
            </li>
            <li>
              <strong>Meta Pixel and Conversions API (Facebook and Instagram):</strong>{" "}
              pages viewed and actions such as inquiries, calls, bookings,
              checkouts and purchases. Our server also sends Meta some of these
              events, which can include your IP address, browser details, Meta
              cookie identifiers, and a hashed (scrambled) form of your email
              address and first name.
            </li>
            <li>
              <strong>Vercel Analytics:</strong> page views and actions on the
              site, without using cookies.
            </li>
          </ul>
          <p>
            Google and Meta use cookies or similar technology and may use this
            information to show you relevant ads, as described in their own
            policies.
          </p>
          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Your Choices
          </h2>
          <p>
            You can block or delete cookies in your browser settings. You can
            also manage Google ad personalization in{" "}
            <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">My Ad Center</a>, install the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Google Analytics opt-out add-on</a>, and manage Meta
            ads in your{" "}
            <a href="https://accountscenter.facebook.com/ad_preferences" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Meta ad preferences</a>.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            How We Use Information
          </h2>
          <p>
            We use submitted information to respond to inquiries, provide
            services, improve our website experience, and communicate project
            updates.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Data Sharing
          </h2>
          <p>
            We do not sell personal information. We only share data with trusted
            service providers to operate our website, deliver services, and
            measure our marketing. These include Vercel (hosting), Supabase (data storage),
            Resend (email), Stripe (payments), Anthropic (the AI behind our chat and website audits), and the analytics and advertising
            providers described above. Card details are entered on Stripe&apos;s
            payment page and are not stored by us.
          </p>

          <h2 className="pt-4 text-xl font-heading font-semibold text-ink">
            Contact
          </h2>
          <p>
            For privacy questions, contact us at jlatten@foundryframe.com.
          </p>

          <p className="pt-2 text-xs uppercase tracking-wider text-muted">
            Last updated: December 2026
          </p>
        </div>
      </div>
    </section>
    </>
  );
}
