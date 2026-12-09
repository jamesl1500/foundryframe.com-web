/**
 * Shopify Tier Open Graph Image - Foundry Frame
 * ===============================================
 * Share image for each /packages/shopify/[slug] page: the tier name and
 * its starting price, read from src/lib/packages/shopify.ts.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

import { ImageResponse } from "next/og";
import { OgImageContent, size, contentType } from "@/lib/og-image";
import { SHOPIFY_TIERS, getShopifyTier } from "@/lib/packages/shopify";

export const alt = "Foundry Frame Shopify store package";
export { size, contentType };

export function generateStaticParams() {
  return SHOPIFY_TIERS.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tier = getShopifyTier(slug);

  return new ImageResponse(
    tier ? (
      <OgImageContent headline={[tier.name]} tagline={`${tier.pricePrefix ?? "From"} ${tier.priceLabel} · ${tier.headline}`} />
    ) : (
      <OgImageContent />
    ),
    { ...size }
  );
}
