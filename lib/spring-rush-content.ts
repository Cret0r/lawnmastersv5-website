// ═══════════════════════════════════════════════════
// HOMEPAGE CAMPAIGN CONTENT — Central content config
// Winter 2026: landscaping/property-transformation positioning, no
// recurring mowing service, no dollar amounts on the site — every tier
// points to the free on-site estimate.
// Phone/cities come from lib/business-info.ts — edit them THERE.
// File keeps its legacy name (see docs/DECISIONS.md — rename = churn).
// ═══════════════════════════════════════════════════

import { BUSINESS, CITIES_LINE, smsHref } from "./business-info"

export const springRush = {
  // — Announcement Bar
  announcement: {
    text: "Now booking winter property refreshes · Any 2 services = 10% off · Free on-site estimates · Se Habla Español",
    cta: "Get My Free Estimate",
    href: "/quote",
  },

  // — Hero (transformation-first)
  hero: {
    headline: "From Overgrown to Impressive — Often in One Day",
    subheadline:
      "Bed makeovers, rock and hardscape beds, pressure washing and full property cleanups. Get your property looking right this winter.",
    noContract: "Free on-site estimates · Walk-through guarantee · Se Habla Español",
    ctaCall: { label: "Call Now", href: BUSINESS.telHref },
    ctaText: {
      label: "Text Now",
      href: smsHref("Hi, I'd like a free estimate for a property refresh. My address is ____."),
    },
    secondaryLink: {
      label: "Get a Fast Estimate",
      href: "/quote",
    },
  },

  // — Trust badges (only show if true)
  trust: {
    badges: [
      { label: "Locally Owned & Operated", show: true },
      { label: "Walk-Through Guarantee", show: true },
      { label: "Se Habla Español", show: true },
    ],
  },

  // — Proof section. Images come from admin-featured gallery_items
  // (lib/gallery.ts → getFeaturedGalleryItems), not a hardcoded list —
  // gallery_items is the single source of truth (session 17). Only the
  // section headline is still sourced from this file.
  proof: {
    headline: "Real Before & After Transformations",
  },

  // — THE FRONT END: Refresh tiers. No dollar amounts on the site — every
  //   tier points to the free on-site estimate (owner rule, winter 2026).
  refreshTiers: {
    headline: "Property Refresh Packages",
    subheadline:
      "Every package is quoted free, in person, to your property — these are starting points, not flat rates.",
    tiers: [
      {
        name: "Curb Appeal Refresh",
        badge: "Front of House",
        price: "Free on-site estimate",
        promise: "The front of your house looks new by dinner.",
        features: [
          "Front beds weeded, edged & mulched",
          "Shrubs shaped",
          "Walkway & porch pressure washed",
        ],
        highlighted: false,
      },
      {
        name: "Full Property Refresh",
        badge: "Most Popular",
        price: "Free on-site estimate",
        promise: "Your whole property, back under control, in one day.",
        features: [
          "Full yard cleanup & haul-away",
          "Every bed weeded, edged & mulched",
          "All shrubs shaped",
          "Driveway pressure washed",
        ],
        highlighted: true,
      },
      {
        name: "Total Transformation",
        badge: "Overgrown & Pre-Sale",
        price: "Free on-site estimate",
        promise: "Neglected to knockout — usually within 48 hours.",
        features: [
          "Lot-level clearing & haul-away",
          "Beds rebuilt with fabric & fresh mulch",
          "Full pressure wash — driveway, house, walkways",
        ],
        highlighted: false,
      },
    ],
  },

  // — Winter offer block, shown near the packages.
  offer: {
    bundle: "Winter bundle: book any 2 services, get 10% off",
  },

  // — Guarantees
  guarantee: {
    // The transformation guarantee — said BEFORE the price, always.
    intro: "Our promise to you:",
    text: "When we finish, we walk the property with you. Anything you don't love, we fix on the spot — free.",
  },

  // — Referral
  referral: {
    primary: "$50 for every friend you refer.",
    secondary: "Paid after their job is done and paid, on jobs of $150 or more.",
  },

  // — Service area (homepage compact version)
  serviceArea: {
    text: `Now booking winter property refreshes in ${CITIES_LINE}, GA, and surrounding neighborhoods.`,
    cta: { label: "See If We Service Your Area", href: "/contact" },
  },

  // — Reviews (hidden until real reviews are added)
  reviews: {
    show: false, // flip to true once real reviews are provided
    items: [] as { name: string; text: string; rating: number }[],
  },
} as const
