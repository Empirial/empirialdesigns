// Pricing coder config. Owns src/components/Pricing.tsx — three plan/package
// tiers. Templates always render exactly 3 plans, each with up to 4 feature
// lines. See agents/shared.js SECTION_LIBRARY.
module.exports = {
  wireframes: [
    'Three pricing cards in a row, the middle one raised and marked "Most popular", each with name, price, period, a short description, a feature list, and a CTA button.',
    'A simple three-column table: plan names across the top, price row, then feature rows with checks, a CTA under each column.',
    'Three stacked pricing rows on wider screens becoming full-width bands, plan name and price on the left, features and CTA on the right.',
    // Style packs — ids 10/11/12, see agents/shared.js STYLE_WIREFRAME_ID.
    'Apple style: 3 glass/translucent rounded pricing cards, the middle one raised and marked "Most popular", pill CTAs, subtle lift on hover.',
    'Brutalist style: 3 hard-bordered plan blocks butted together in one bordered row, no rounding, the middle one on a solid accent fill, blunt uppercase names.',
    'Minimalist style: plans as quiet stacked rows with thin divider lines, name and price on one line, checked feature list, a text-link CTA.',
  ],
  extraInstructions: 'Exactly 3 plans. PLAN_n_NAME is short ("Starter", "Standard", "Full service", or real package names if given). PLAN_n_PRICE is just the number with its currency ("R450", "$29", "Free") — no period in this field. PLAN_n_PERIOD is the billing unit ("/month", "per visit", "one-off") or empty. PLAN_n_DESC is one short line on who the plan is for. PLAN_n_FEATURE_1..4 are short concrete inclusions (3-4 each, leave later ones empty if fewer). PLAN_n_CTA_TEXT is a specific action ("Choose Standard", "Book a Starter visit"). If the business never mentions real prices, use plausible round local figures and keep them clearly approximate in PLAN_n_DESC.',
};
