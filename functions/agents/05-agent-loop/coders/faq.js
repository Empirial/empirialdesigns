// FAQ coder config. Owns src/components/Faq.tsx — up to 6 question/answer
// pairs. Templates render every pair that has a question; leave later Q_n/A_n
// empty for a shorter list. See agents/shared.js SECTION_LIBRARY.
module.exports = {
  wireframes: [
    'A heading above a single column of expandable question rows (accordion), first one open, a chevron that rotates.',
    'A heading on the left, the question/answer list in two columns on the right on wider screens.',
    'A heading above a plain two-column grid of question/answer blocks, each question bold, answer beneath, no accordion.',
    // Style packs — ids 10/11/12, see agents/shared.js STYLE_WIREFRAME_ID.
    'Apple style: centered heading above glass/translucent rounded accordion rows, a plus icon that rotates to a cross, first row open.',
    'Brutalist style: heading above a hard-bordered two-column grid of question/answer blocks, no rounding, blunt uppercase questions, no accordion.',
    'Minimalist style: heading above a quiet stacked question/answer list with thin divider lines, lots of whitespace, no cards.',
  ],
  extraInstructions: 'Write 4 to 6 real questions a customer of THIS business would actually ask before buying — pricing, turnaround, area served, guarantees, what to expect. Q_n is the question in the customer\'s own voice. A_n is a direct, helpful answer in 1-2 sentences, no marketing padding. Fill Q_1..Q_n in order and leave the rest empty. SECTION_HEADING is short ("Common questions", "Before you book"). SECTION_SUBHEAD is one line or empty.',
};
