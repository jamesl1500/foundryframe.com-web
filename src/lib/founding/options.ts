/**
 * Founding Client options - Foundry Frame
 * =========================================
 * Choices for the /founding application form, shared by the form and the
 * API route so the server only accepts values the form offers.
 *
 * @author James Latten
 * @copyright 2026 Foundry Frame. All rights reserved.
 */

export const FOUNDING_TIMELINES = [
  "As soon as possible",
  "In the next 1–2 months",
  "In 3–6 months",
  "Just exploring",
] as const;

/* The founding offer is The Spark at $1,200. Higher bands flag applicants
   who may need more than The Spark (Blueprint from $2,500, Architect from
   $3,500). Older applications keep the band they were saved with. */
export const FOUNDING_BUDGETS = [
  "Around $1,200 (The Spark)",
  "$1,200 – $2,500",
  "$2,500 – $4,000",
  "$4,000+",
  "Not sure yet",
] as const;
