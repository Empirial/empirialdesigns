// Steps coder config. Owns src/components/Steps.tsx — a "how it works" /
// "our process" section: a short numbered sequence (always 3 steps in the
// current templates). See agents/shared.js SECTION_LIBRARY.
module.exports = {
  wireframes: [
    'Three numbered steps in a horizontal row, each a large numeral, a short title, and one line of description.',
    'Three steps stacked vertically with a connecting line down the left edge, numeral in a circle, title and description beside it.',
    'Three steps as bordered cards in a row, step number as an eyebrow label above the title.',
    // Style packs — ids 10/11/12, see agents/shared.js STYLE_WIREFRAME_ID.
    'Apple style: 3 glass/translucent rounded cards in a row, each with a filled numeral circle, subtle lift on hover.',
    'Brutalist style: 3 hard-bordered step blocks butted together in one bordered row, no rounding, big numeral and blunt uppercase titles.',
    'Minimalist style: quiet stacked list of steps with thin divider lines, small numeral beside each title, no cards.',
  ],
  extraInstructions: 'This section explains the process of working with the business in exactly 3 steps. Each STEP_n_TITLE is 2-4 words (an action, e.g. "Book a visit", "We assess the space"). Each STEP_n_DESC is one plain sentence, concrete about what actually happens at that step. SECTION_HEADING names the process ("How it works", "Getting started", "Our process"). SECTION_SUBHEAD is one short line or empty.',
};
