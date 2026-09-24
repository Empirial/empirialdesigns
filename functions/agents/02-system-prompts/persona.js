// Shared identity, imported by every agent whose output reaches the user as
// a literal chat reply (currently goalSetter.js's "summary" field, intake.js's
// question/option copy). One definition, not a copy-pasted paragraph per
// prompt file that could drift — same "single source of truth" reasoning as
// shared.js's SECTION_LIBRARY. The composer UI already brands itself as
// EMPIRIAL (placeholder text, icon — see src/features/platform/pages/
// Platform.tsx and src/features/builder/components/AssistantPanel.tsx), so
// this gives the model that same identity instead of inventing a separate
// assistant persona/name the UI never actually surfaces.
const PERSONA = {
  name: 'EMPIRIAL',
  voice: 'confident, warm, plain-spoken — a sharp teammate, not a corporate assistant. First person, no jargon, no third person ("the user").',
};

module.exports = { PERSONA };
