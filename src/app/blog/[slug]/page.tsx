/**
 * Individual Blog Post Page - Foundry Frame
 * ============================================
 * Flat, brutalist-minimal blog article layout.
 * Grayscale hero, clean typography, rule dividers.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { seoTitle, summarize } from "@/lib/seo/meta";
import JsonLd from "@/components/seo/JsonLd";
import { PUBLIC_SITE_URL as siteUrl } from "@/lib/seo/schema";
import { PROPOSAL_CTA_LABEL, PROPOSAL_HREF } from "@/lib/site-facts";

/* ============================================================
   DATA: Blog post content
   ============================================================ */
const blogPosts: Record<
  string,
  {
    title: string;
    category: string;
    date: string;
    readTime: string;
    author: string;
    authorRole: string;
    authorImage: string;
    image: string;
    content: string[];
  }
> = {
  "why-branding-matters-more-than-ever": {
    title: "Why Branding Matters More Than Ever in 2026",
    category: "Branding",
    date: "April 10, 2026",
    readTime: "6 min read",
    author: "James Latten",
    authorRole: "Founder & Creative Director",
    authorImage: "/james-latten.jpg",
    image: "/images/stock/service-branding.jpg",
    content: [
      "In an age where consumers are bombarded with thousands of marketing messages daily, a strong brand identity is no longer a luxury — it's a survival tool. Your brand is the first impression, the lasting memory, and the emotional connection that turns casual browsers into loyal customers.",
      "The landscape has shifted dramatically. With the rise of AI-generated content and the democratization of design tools, visual noise is at an all-time high. Brands that invest in thoughtful, strategic identity systems cut through the clutter and command attention in ways that template-based approaches simply cannot.",
      "A comprehensive rebrand can transform a business. When a company's visual identity feels dated, growth often stalls because customers can't quickly tell what makes it different. A cohesive brand system — from logo and color palette to visual direction and digital presence — gives people a clear, memorable reason to choose you over the competitor down the street.",
      "The key is understanding that branding goes far beyond a logo. It's the typography you choose, the way your photos are composed, the tone of your copy, the feel of your website, and the experience a customer has at every touchpoint. Consistency across all these elements builds trust, and trust builds business.",
      "Here are five reasons branding matters more than ever: First, differentiation in a crowded market is essential for survival. Second, consumers make purchasing decisions based on emotional connections, not just features. Third, strong brands command premium pricing. Fourth, cohesive branding reduces marketing costs over time by creating recognizable assets. Fifth, a well-defined brand attracts top talent who want to be part of something meaningful.",
      "If you're considering a brand refresh or building a new brand from scratch, the investment will pay dividends for years to come. The businesses that thrive in 2026 and beyond won't be the ones with the biggest budgets — they'll be the ones with the strongest brands.",
    ],
  },
  "5-web-design-trends-dominating": {
    title: "5 Web Design Trends: Which Are Worth Paying For?",
    category: "Web Design",
    date: "April 5, 2026",
    readTime: "3 min read",
    author: "James Latten",
    authorRole: "Founder & Creative Director",
    authorImage: "/james-latten.jpg",
    image: "/images/stock/service-web-design.jpg",
    content: [
      "Most web design trend lists are written to impress other designers. If you run a small business, the question is simpler: will this help a customer trust you and get in touch, and is it worth what it costs? Here is my take on five trends that are getting attention in 2026.",
      "## 1. 3D and immersive effects: skip it, in most cases",
      "A product you can spin around or a scene that moves as you scroll looks great in a portfolio. It also takes longer to build, adds weight to every page, and can struggle on the older phones some of your customers carry. If the shape of your product is the thing people are buying, such as custom furniture, a 3D view may earn its place. If you are a plumber, a salon or an accountant, clear photos of real work will do more for you than any 3D model.",
      "## 2. Oversized typography: worth it",
      "Large, confident headlines are one of the few trends that can make a site both look current and load quickly, because text is far lighter than a full-screen video or photo slider. The catch is that big type makes weak writing obvious. A headline should say what you do and where you do it. \"Roof repair in Lorain County\" will serve you better than \"Elevating excellence\", however large you set it. Check it on a phone, too: a headline that looks bold on a laptop can fill an entire small screen and push everything useful out of sight.",
      "## 3. Dark mode as the default: only if it fits your brand",
      "Dark designs can look sharp for a bar, a photographer or a tattoo studio, where the mood is part of what you sell. They are not automatically easier to read, especially for long stretches of text or outdoors in bright light. Choose the colors that suit your business and your customers, then make sure text stands out clearly against its background. That matters far more than whether the background is black or white.",
      "## 4. Small animations and scroll effects: yes, with restraint",
      "A button that responds when you tap it, or a form that clearly confirms your message was sent, helps people understand what just happened. That is animation doing a job. Content that fades in slowly as you scroll, or a page that takes over your scrolling, mostly makes visitors wait. A good test: if you removed the animation, would anyone be more confused? If not, keep it subtle or leave it out. Your site should also respect the reduced-motion setting that some people turn on because movement makes them uncomfortable.",
      "## 5. AI-personalized layouts: not yet, for most small sites",
      "The idea is a website that rearranges itself for each visitor. To do that well, it needs a lot of visitors to learn from, and someone to check what it is showing them. A local business site usually has neither. You will get further by building a clear page for each service and each kind of customer you want, so people land on the right information from the start.",
      "## What to spend money on first",
      "Before any trend, get these right: pages that load quickly on a phone, a plain statement of what you do and where, photos of your actual work, and an obvious way to call, book or send a message. Google measures part of this through its Core Web Vitals, which track how fast the main content appears, how quickly the page responds to a tap, and whether things jump around while loading. You can test your own site for free with Google's PageSpeed Insights.",
      "If your current site misses on any of those, fix that first. You can [run a free website audit](/audit) to see where you stand, or [compare our website packages](/packages/website) if you already know it is time to rebuild.",
    ],
  },
  "social-media-strategy-small-business": {
    title: "Social Media Strategy for Small Businesses: A Complete Guide",
    category: "Social Media",
    date: "March 20, 2026",
    readTime: "8 min read",
    author: "James Latten",
    authorRole: "Founder & Creative Director",
    authorImage: "/james-latten.jpg",
    image: "/images/stock/service-social-media.jpg",
    content: [
      "Social media can feel overwhelming for small business owners. With limited time and budget, how do you compete with brands that have dedicated marketing teams? The answer: work smarter, not harder.",
      "Start with one or two platforms where your target audience is most active. For B2B businesses, that's likely LinkedIn. For visual brands in fashion, food, or lifestyle, Instagram and TikTok are your best bets. For local businesses, don't underestimate the power of Facebook and Google Business Profile.",
      "Content is king, but consistency is the kingdom. It's better to post three high-quality pieces of content per week than to post daily with mediocre content. Create a content calendar, batch your content creation, and use scheduling tools to maintain a regular presence.",
      "Engagement is a two-way street. Don't just broadcast — respond to comments, engage with your audience's content, join relevant conversations, and build genuine community. The algorithm rewards authentic interaction over vanity metrics.",
      "User-generated content (UGC) is your secret weapon. Encourage customers to share their experiences with your products and repost their content (with permission). UGC is free, authentic, and drives higher trust than polished brand content.",
      "Finally, track what works. Use native analytics tools to understand what content resonates with your audience. Double down on what works and don't be afraid to experiment with new formats and ideas.",
    ],
  },
  "choosing-right-creative-agency": {
    title: "How to Choose the Right Creative Agency for Your Business",
    category: "Strategy",
    date: "March 8, 2026",
    readTime: "5 min read",
    author: "James Latten",
    authorRole: "Founder & Creative Director",
    authorImage: "/james-latten.jpg",
    image: "/images/stock/service-advertising.jpg",
    content: [
      "Choosing a creative agency is one of the most important business decisions you'll make. The right partner can transform your brand and drive significant growth. The wrong one can waste your budget and set you back months. Here's how to make the right choice.",
      "First, look at their portfolio — but look deeper than the surface. Pay attention to variety, consistency of quality, and whether their style aligns with your vision. Great agencies show range while maintaining a high standard across all work.",
      "Second, understand their process. A reputable agency will have a clear, structured methodology for how they approach projects. Ask about their discovery phase, revision process, timelines, and how they handle feedback. Red flags include vague processes or promises that sound too good to be true.",
      "Third, consider the team. You're not just hiring a company — you're working with people. Meet the team members who'll be handling your project. Do they understand your industry? Are they passionate about the work? Do they ask thoughtful questions about your business?",
      "Fourth, check references and reviews. Talk to past clients about their experience. Ask about communication, deliverable quality, adherence to timelines, and whether the results met expectations. Honest feedback from previous clients is invaluable.",
      "Finally, align on values and communication style. The best agency relationships feel like partnerships, not transactions. You should feel comfortable being honest, and they should be transparent about capabilities, costs, and potential challenges.",
    ],
  },
};

/** Turns [label](/path) in a paragraph into an internal link. */
function withLinks(paragraph: string) {
  /* Splitting on two capture groups yields text, label, path, text, ... */
  const parts = paragraph.split(/\[([^\]]+)\]\((\/[^)]*)\)/);
  return parts.map((part, i) => {
    if (i % 3 === 2) return null;
    if (i % 3 === 0) return part;
    return (
      <Link key={i} href={parts[i + 1]} className="font-semibold text-ink underline underline-offset-4 hover:text-molten-deep">
        {part}
      </Link>
    );
  });
}

/* ============================================================
   METADATA
   ============================================================ */

/** Cuts a paragraph to ~155 characters on a word boundary so search
    results show a whole meta description instead of a truncated one. */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts[slug];
  if (!post) return { title: "Post Not Found" };

  const url = `/blog/${slug}`;
  const description = summarize(post.content[0]);

  return {
    title: seoTitle(post.title),
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description,
      url,
      type: "article",
      images: [
        {
          url: post.image,
          alt: post.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      images: [post.image],
    },
  };
}

/* ============================================================
   STATIC PARAMS
   ============================================================ */
export function generateStaticParams() {
  return Object.keys(blogPosts).map((slug) => ({ slug }));
}

/* ============================================================
   COMPONENT
   ============================================================ */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts[slug];

  if (!post) notFound();

  /* Related posts: exclude current */
  const related = Object.entries(blogPosts)
    .filter(([s]) => s !== slug)
    .slice(0, 3);
  const canonicalUrl = `${siteUrl}/blog/${slug}`;
  const publishedDate = new Date(post.date);
  const blogPostingStructuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.content[0],
    image: [post.image],
    datePublished: Number.isNaN(publishedDate.getTime())
      ? undefined
      : publishedDate.toISOString(),
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Foundry Frame",
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/logo.svg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    articleSection: post.category,
  };
  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blog",
        item: `${siteUrl}/blog`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: canonicalUrl,
      },
    ],
  };

  return (
    <>
      <JsonLd data={[blogPostingStructuredData, breadcrumbStructuredData]} />

      {/* =============================================
          HERO
          ============================================= */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="absolute inset-0">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover grayscale"
            priority
          />
          <div className="absolute inset-0 bg-canvas/80" />
        </div>

        <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-10">
          <Link
            href="/blog"
            className="btn btn-glass min-h-10 px-4 text-sm mb-8"
          >
            ← All Posts
          </Link>

          <p className="eyebrow mb-4">
            {post.category} — {post.readTime}
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-ink leading-[1.05] tracking-tight max-w-4xl mb-8">
            {post.title}
          </h1>

          <div className="flex items-center gap-4 border-t border-ink/15 pt-6">
            <Image
              src={post.authorImage}
              alt={post.author}
              width={40}
              height={40}
              className="grayscale object-cover"
            />
            <div>
              <p className="text-ink text-sm font-medium">{post.author}</p>
              <p className="text-body text-xs">
                {post.authorRole} · {post.date}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          ARTICLE
          ============================================= */}
      <section className="py-20 lg:py-28">
        <article className="max-w-[1400px] mx-auto px-6 lg:px-10 lg:grid lg:grid-cols-12 lg:gap-x-10">
          <div className="space-y-6 max-w-3xl lg:col-span-7 lg:col-start-6">
            {post.content.map((paragraph, index) =>
              paragraph.startsWith("## ") ? (
                <h2
                  key={index}
                  className="pt-6 text-2xl sm:text-3xl font-heading font-bold text-ink tracking-tight"
                >
                  {paragraph.slice(3)}
                </h2>
              ) : (
                <p
                  key={index}
                  className={`text-body text-lg leading-relaxed ${
                    index === 0 ? "text-ink-soft text-xl" : ""
                  }`}
                >
                  {withLinks(paragraph)}
                </p>
              )
            )}
          </div>
        </article>
      </section>

      {/* =============================================
          POST CTA
          ============================================= */}
      <section className="py-20 lg:py-28">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 grid gap-y-2 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow mb-4">
                Work With Us
              </p>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-ink leading-tight mb-4">
                Ready to apply this to your business?
              </h2>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-body text-sm leading-relaxed mb-8 max-w-md">
              We build custom websites and brand experiences for small businesses
              across Ohio and beyond. Tell us about your goals and get a written
              proposal. No meetings required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href={PROPOSAL_HREF}
                className="btn btn-primary text-center"
              >
                {PROPOSAL_CTA_LABEL}
              </Link>
              <Link
                href="/packages"
                className="btn btn-glass text-center"
              >
                See Our Packages
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =============================================
          RELATED POSTS
          ============================================= */}
      {related.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
            <p className="eyebrow mb-10">
              More Articles
            </p>
            <div className="border-t border-ink/10">
              {related.map(([relSlug, relPost]) => (
                <Link
                  key={relSlug}
                  href={`/blog/${relSlug}`}
                  className="group flex items-center justify-between py-6 border-b border-ink/10"
                >
                  <div>
                    <p className="text-xs uppercase tracking-wider text-muted mb-1">
                      {relPost.category} — {relPost.date}
                    </p>
                    <h3 className="text-lg font-heading font-semibold text-ink group-hover:text-ink-soft transition-colors">
                      {relPost.title}
                    </h3>
                  </div>
                  <span className="text-muted text-sm hidden sm:block">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =============================================
          BACK
          ============================================= */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10 text-center">
          <Link
            href="/blog"
            className="btn btn-primary"
          >
            Back to Blog
          </Link>
        </div>
      </section>
    </>
  );
}
