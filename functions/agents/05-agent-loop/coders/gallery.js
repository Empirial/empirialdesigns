// Gallery coder config. Owns src/components/Gallery.tsx — a photo grid /
// portfolio / recent-work section. Image URLs are asset tokens (never written
// by the copywriter — filled with a placeholder until real photos are wired
// in, see docs/MULTI_AGENT_ORCHESTRATION.md); the coder only writes the
// heading, the per-image alt text, and the optional CTA.
module.exports = {
  wireframes: [
    'A heading above a responsive 3-column grid of six equal photos with rounded corners.',
    'A heading and one line of intro text, then a masonry-style grid of six photos of varying heights.',
    'A heading beside a horizontally scrolling row of six photos, with a text link to see more.',
  ],
  extraInstructions: 'SECTION_HEADING names what the grid shows ("Recent work", "Our space", "Selected projects"). SECTION_SUBHEAD is one short line or empty. Provide between 3 and 6 images: fill IMAGE_1_ALT upward and leave the rest blank (a blank ALT drops that image). Each IMAGE_n_ALT is a specific, literal description of what that photo should show for this business (e.g. "A finished bathroom renovation with marble tiling"), which doubles as the search term for sourcing the real photo. CTA_TEXT is a specific link label ("See the full portfolio") or empty.',
};
