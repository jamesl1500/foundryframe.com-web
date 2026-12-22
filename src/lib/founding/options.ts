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

/* The founding offer covers The Spark only, so this asks how they'd rather
   pay. Older applications keep the budget band they were saved with. */
export const FOUNDING_BUDGETS = [
  "$1,200 one time",
  "$139/mo with Spark Monthly",
  "Not sure yet",
] as const;
