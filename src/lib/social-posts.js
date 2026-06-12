// Manifest for the campaign's social-media post library.
//
// Each post is an HTML creative rendered at its native pixel canvas
// (1080×1080 for feed, 1080×1920 for stories). The raw file lives under
// /public/social/<format>/ so it can be embedded in an <iframe> and
// linked directly from the gallery.
//
// Keep titles in `title` short — the auto-generated number prefix
// (FEED · 01) is rendered by the UI, so titles shouldn't repeat it.

export const FORMATS = {
  feed: {
    id: "feed",
    label: "Feed",
    badge: "Square · 1:1",
    width: 1080,
    height: 1080,
    aspect: "1 / 1",
    dir: "feed",
    blurb: "Square Instagram and Facebook feed creatives.",
  },
  story: {
    id: "story",
    label: "Story",
    badge: "Vertical · 9:16",
    width: 1080,
    height: 1920,
    aspect: "9 / 16",
    dir: "stories",
    blurb: "Full-bleed Instagram and TikTok story creatives.",
  },
};

export const CATEGORIES = [
  { id: "portrait", label: "Portrait" },
  { id: "typography", label: "Typography" },
  { id: "stats", label: "Stats" },
  { id: "policy", label: "Policy" },
  { id: "event", label: "Event" },
  { id: "editorial", label: "Editorial" },
  { id: "brand", label: "Brand" },
];

export const posts = [
  // ─── FEED ──────────────────────────────────────────────────────────────
  {
    slug: "feed-01-editorial-portrait",
    file: "01-editorial-portrait.html",
    format: "feed",
    title: "Editorial Portrait",
    category: "portrait",
    palette: "Canvas · Ember",
    description:
      "A cinematic candidate portrait framed by layered ember and moss blocks, with a polaroid landscape inset and editorial corner ticks.",
    tags: ["portrait", "editorial", "hero", "ember"],
  },
  {
    slug: "feed-02-typographic-manifesto",
    file: "02-typographic-manifesto.html",
    format: "feed",
    title: "Typographic Manifesto",
    category: "typography",
    palette: "Ink · Canvas",
    description:
      "A dense typographic statement laid over an ink ground — headline-as-architecture with ember accent rules.",
    tags: ["typography", "manifesto", "ink", "statement"],
  },
  {
    slug: "feed-03-landscape-cinematic",
    file: "03-landscape-cinematic.html",
    format: "feed",
    title: "Cinematic Landscape",
    category: "editorial",
    palette: "Forest · Ember",
    description:
      "Widescreen Oregon scene composited with foreground type — the candidate's voice over the land.",
    tags: ["landscape", "oregon", "cinematic"],
  },
  {
    slug: "feed-04-stats-luxury",
    file: "04-stats-luxury.html",
    format: "feed",
    title: "Luxury Stats",
    category: "stats",
    palette: "Moss · Canvas",
    description:
      "Four campaign numbers, displayed with editorial restraint against a deep moss gradient.",
    tags: ["stats", "numbers", "moss"],
  },
  {
    slug: "feed-05-pillar-triptych",
    file: "05-pillar-triptych.html",
    format: "feed",
    title: "Pillar Triptych",
    category: "policy",
    palette: "Canvas · Ink",
    description:
      "The campaign's three platform pillars set as a paper-stock triptych with hand-numbered corners.",
    tags: ["pillars", "policy", "triptych"],
  },
  {
    slug: "feed-06-quote-magazine",
    file: "06-quote-magazine.html",
    format: "feed",
    title: "Quote Magazine",
    category: "editorial",
    palette: "Canvas · Soft",
    description:
      "Pull-quote layout with magazine-grade typesetting, drop caps, and a named attribution rail.",
    tags: ["quote", "editorial", "magazine"],
  },
  {
    slug: "feed-07-event-poster",
    file: "07-event-poster.html",
    format: "feed",
    title: "Event Poster",
    category: "event",
    palette: "Ember · Canvas",
    description:
      "A high-impact ember rally poster with date, venue, and RSVP — built to stop the scroll.",
    tags: ["event", "rally", "poster", "ember"],
  },
  {
    slug: "feed-08-policy-card",
    file: "08-policy-card.html",
    format: "feed",
    title: "Policy Card Stack",
    category: "policy",
    palette: "Canvas · Moss",
    description:
      "Three policy planks rendered as paper cards on a soft canvas, each numbered and signed.",
    tags: ["policy", "cards", "platform"],
  },
  {
    slug: "feed-09-asymmetric-collage",
    file: "09-asymmetric-collage.html",
    format: "feed",
    title: "Asymmetric Collage",
    category: "editorial",
    palette: "Canvas · Deep",
    description:
      "A layered collage of imagery, typography, and material textures arranged on an asymmetric grid.",
    tags: ["collage", "editorial", "asymmetric"],
  },
  {
    slug: "feed-10-monogram-finale",
    file: "10-monogram-finale.html",
    format: "feed",
    title: "Monogram Finale",
    category: "brand",
    palette: "Black · Ember",
    description:
      "Closing brand mark on a near-black field — the campaign signature, lit by a single ember.",
    tags: ["brand", "monogram", "finale"],
  },

  // ─── STORIES ───────────────────────────────────────────────────────────
  {
    slug: "story-01-portrait-hero",
    file: "01-portrait-hero.html",
    format: "story",
    title: "Portrait Hero",
    category: "portrait",
    palette: "Ink · Ember",
    description:
      "Full-bleed vertical candidate portrait, cinematic crop, ember rim light on the lower third.",
    tags: ["portrait", "hero", "ink"],
  },
  {
    slug: "story-02-vertical-manifesto",
    file: "02-vertical-manifesto.html",
    format: "story",
    title: "Vertical Manifesto",
    category: "typography",
    palette: "Canvas · Ink",
    description:
      "A tall manifesto, big serif statements stacked, with vertical mono rules along the spine.",
    tags: ["typography", "manifesto", "vertical"],
  },
  {
    slug: "story-03-event-stack",
    file: "03-event-stack.html",
    format: "story",
    title: "Event Stack",
    category: "event",
    palette: "Moss · Canvas",
    description:
      "Stacked event schedule on a moss gradient — venue, time, and call-to-action laid out for thumb-stopping legibility.",
    tags: ["event", "schedule", "stack"],
  },
  {
    slug: "story-04-vertical-stats",
    file: "04-vertical-stats.html",
    format: "story",
    title: "Vertical Stats",
    category: "stats",
    palette: "Canvas · Ember",
    description:
      "A vertical run of campaign numbers, each its own monumental panel.",
    tags: ["stats", "numbers", "vertical"],
  },
  {
    slug: "story-05-quote-editorial",
    file: "05-quote-editorial.html",
    format: "story",
    title: "Quote Editorial",
    category: "editorial",
    palette: "Canvas · Soft",
    description:
      "A soft canvas quote slide with editorial spacing and a hand-set attribution rail.",
    tags: ["quote", "editorial", "soft"],
  },
  {
    slug: "story-06-volunteer-cta",
    file: "06-volunteer-cta.html",
    format: "story",
    title: "Volunteer Call",
    category: "event",
    palette: "Moss · Ember",
    description:
      "A vertical volunteer call-to-action on a radial moss field — ember rule, sign-up sketch.",
    tags: ["volunteer", "cta", "moss"],
  },
  {
    slug: "story-07-polaroid-collage",
    file: "07-polaroid-collage.html",
    format: "story",
    title: "Polaroid Collage",
    category: "editorial",
    palette: "Canvas · Deep",
    description:
      "Polaroid stack on canvas — handmade, intimate, dispatch-from-the-trail feel.",
    tags: ["collage", "polaroid", "trail"],
  },
  {
    slug: "story-08-pillar-poster",
    file: "08-pillar-poster.html",
    format: "story",
    title: "Pillar Poster",
    category: "policy",
    palette: "Ember · Ink",
    description:
      "Three pillars on an ember field — strident, poster-like, and built for republishing.",
    tags: ["pillars", "policy", "poster"],
  },
  {
    slug: "story-09-coordinates-map",
    file: "09-coordinates-map.html",
    format: "story",
    title: "Coordinates Map",
    category: "brand",
    palette: "Black · Sage",
    description:
      "A dark Oregon map with surveyor coordinates — the campaign as cartography.",
    tags: ["map", "oregon", "brand"],
  },
  {
    slug: "story-10-finale-monogram",
    file: "10-finale-monogram.html",
    format: "story",
    title: "Finale Monogram",
    category: "brand",
    palette: "Black · Canvas",
    description:
      "Closing brand monogram on near-black — the last slide before the call to action.",
    tags: ["brand", "monogram", "finale"],
  },
];

export function getPostBySlug(slug) {
  return posts.find((p) => p.slug === slug) ?? null;
}

export function getPostIndex(slug) {
  return posts.findIndex((p) => p.slug === slug);
}

export function getAdjacentPosts(slug) {
  const i = getPostIndex(slug);
  if (i === -1) return { prev: null, next: null };
  const prev = posts[(i - 1 + posts.length) % posts.length];
  const next = posts[(i + 1) % posts.length];
  return { prev, next };
}

export function getRelatedPosts(slug, limit = 3) {
  const current = getPostBySlug(slug);
  if (!current) return [];
  const sameCategory = posts.filter(
    (p) => p.slug !== slug && p.category === current.category,
  );
  const sameFormat = posts.filter(
    (p) => p.slug !== slug && p.format === current.format,
  );
  const seen = new Set();
  const out = [];
  for (const p of [...sameCategory, ...sameFormat, ...posts]) {
    if (p.slug === slug || seen.has(p.slug)) continue;
    seen.add(p.slug);
    out.push(p);
    if (out.length >= limit) break;
  }
  return out;
}

export function getCategoryLabel(id) {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function getPostFileUrl(post) {
  const dir = FORMATS[post.format].dir;
  return `/social/${dir}/${post.file}`;
}

export function getPostNumber(post) {
  const m = post.file.match(/^(\d+)/);
  return m ? m[1] : "—";
}
