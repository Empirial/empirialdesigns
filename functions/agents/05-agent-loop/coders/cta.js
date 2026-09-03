// Call-to-action coder config. Owns src/components/CallToAction.tsx — a
// single focused band near the end of the page pushing one next step.
// See agents/shared.js SECTION_LIBRARY.
module.exports = {
  wireframes: [
    'A full-width band in the brand colour, centered headline, one line of support text, and a single prominent button.',
    'A bordered panel, left-aligned headline and text on the left, primary button plus a secondary text link on the right.',
    'A centered stack on a subtle tinted background: small eyebrow label, headline, primary button, and a reassurance line beneath ("No obligation", "Reply within a day").',
    // Style packs — ids 10/11/12, see agents/shared.js STYLE_WIREFRAME_ID.
    'Apple style: a centered glass/translucent rounded panel with headline, one support line, and a single pill button, subtle lift on hover.',
    'Brutalist style: a full-width hard-bordered band on a solid accent fill, blunt uppercase headline on the left, one blocky button on the right.',
    'Minimalist style: a quiet left-aligned block above a thin top rule, headline, one line of text, and a plain text-link call to action.',
  ],
  extraInstructions: 'One clear next step only. HEADLINE is a direct invitation, 4-8 words ("Ready to book your first visit?"). SUBHEAD is one short sentence of reassurance or context. CTA_TEXT is the specific action ("Get a free quote", "Book a table"). SECONDARY_CTA_TEXT is a lower-commitment option ("See our work", "Call us") or empty. EYEBROW is 1-3 words or empty.',
};
