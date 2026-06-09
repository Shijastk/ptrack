// Canonical heading type-scale, shared across every page hero so the H1 sizing
// is consistent site-wide. Font size has no direct SEO weight — what matters is
// one descriptive H1 per page and an unbroken h1 → h2 → h3 hierarchy — but a
// single source of truth keeps the visual scale uniform and easy to retune.
//
// Layout classes (margins, max-width, alignment) stay on the call site; this
// constant owns only the type scale (size, weight, leading, tracking, colour).
// `!` important guards the size against utility-order collisions when a caller
// also passes a `titleClassName`.

/** Primary page H1 — used by PageHero and every bespoke hero. */
export const HERO_H1_CLASS =
  '!text-4xl lg:!text-5xl !font-extrabold leading-[1.1] tracking-[-1.5px] text-navy text-balance'

/** Section H2 — primary content section headings within a page. */
export const SECTION_H2_CLASS = 'text-2xl font-bold tracking-tight text-navy'

/** Sub-section H3 — nested headings under an H2. */
export const SUBSECTION_H3_CLASS = 'text-lg font-bold text-navy'
