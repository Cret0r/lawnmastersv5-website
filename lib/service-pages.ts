// ═══════════════════════════════════════════════════
// PER-SERVICE LANDING PAGES — /services/[slug]
// Single source of truth for the 6 individual service pages. Mirrors the
// shape of lib/city-pages.ts. Edit copy HERE, not in app/services/[slug]/page.tsx.
// Owner rules: no prices, no mowing/"lawn care" framing, no "family business",
// no age/school mentions, no invented stats/stories/landmarks/distances, no
// "licensed & insured" claims. FAQ answers never include dollar amounts —
// point to the free on-site estimate instead.
// ═══════════════════════════════════════════════════

import type { GalleryCategory } from "./gallery-categories"

export interface ServicePage {
  slug: string
  /** Display name, used in H1, nav/footer links, and related-service chips */
  name: string
  /** "[Service] in Covington, GA | Lawn Masters V5" */
  title: string
  description: string
  /** "[Service] in Covington & Conyers, GA" */
  h1: string
  /** 2-3 short paragraphs on what it is and who it's for */
  intro: string[]
  /** "What's included" bullets — pulled from the matching service on /services */
  whatsIncluded: string[]
  faqs: { question: string; answer: string }[]
  /** Gallery category to pull real photos from; null = no matching category, show no photo block */
  galleryCategory: GalleryCategory | null
  /** Other service slugs to cross-link */
  relatedSlugs: string[]
}

export const servicePages: ServicePage[] = [
  {
    slug: "flower-bed-makeovers",
    name: "Flower Bed Makeovers",
    title: "Flower Bed Makeovers in Covington, GA | Lawn Masters V5",
    description:
      "Overgrown flower beds in Covington, GA brought back to a clean, defined look — weeding, edging, fresh mulch, and shrub shaping. Free on-site estimates. Se Habla Español.",
    h1: "Flower Bed Makeovers in Covington & Conyers, GA",
    intro: [
      "A flower bed makeover takes beds that have gotten away from you — weeds, bare patches, overgrown shrubs — and resets them to a clean, defined look. We pull the weeds, cut a crisp edge, and refresh the mulch or pine straw so the bed reads sharp from the street again.",
      "This service fits homeowners getting a property ready to sell, catching up on beds that slipped over a season, or just wanting the front of the house to look as good as the rest of it. We walk the property with you first, then quote the work to what's actually there — no guessing from a photo.",
      "Shrub pruning and shaping is usually part of the same visit, since overgrown shrubs and overgrown beds tend to go together.",
    ],
    whatsIncluded: [
      "Weeding and bed edging",
      "Fresh mulch or pine straw",
      "Shrub pruning and shaping",
      "Border and layout cleanup",
      "Plant selection for your climate zone",
    ],
    faqs: [
      {
        question: "How long does a flower bed makeover take?",
        answer:
          "Most single-property bed makeovers are finished in one visit. Properties with a lot of beds, or beds that haven't been touched in a long time, can take longer — we'll give you a realistic timeline at the free on-site estimate before any work starts.",
      },
      {
        question: "Do you remove the weeds by hand or just mulch over them?",
        answer:
          "We pull or dig out the weeds first, then edge and mulch — mulching over weeds just buys a few weeks before they push back through. A proper makeover deals with what's actually growing in the bed, not just what's on top of it.",
      },
      {
        question: "Can you match the mulch or pine straw I already have?",
        answer:
          "Yes — we'll ask what you're currently using, or look at what's left in the bed, and match it, or talk through switching materials if you're ready for a change. Either way, it's confirmed at the estimate, not guessed.",
      },
      {
        question: "What if my beds need more than weeding — like bare spots or dead shrubs?",
        answer:
          "That's normal for a bed that's been neglected a while. We'll point out what's salvageable versus what should come out, and price any additional planting or shrub replacement separately so you know what you're getting before we start.",
      },
    ],
    galleryCategory: "Landscaping",
    relatedSlugs: ["rock-hardscape-beds", "landscape-design", "leaf-property-cleanups"],
  },
  {
    slug: "rock-hardscape-beds",
    name: "Rock & Hardscape Beds",
    title: "Rock & Hardscape Beds in Covington, GA | Lawn Masters V5",
    description:
      "Low-maintenance rock and hardscape beds, patios, walkways, and retaining walls in Covington, GA. Built to stay clean year-round. Free on-site estimates.",
    h1: "Rock & Hardscape Beds in Covington & Conyers, GA",
    intro: [
      "Rock and hardscape beds trade mulch and planting upkeep for a clean, low-maintenance look that holds up through the year. We convert tired mulch beds to rock or gravel, and build patios, walkways, and retaining walls to go with them.",
      "This service works well for beds in tough spots — deep shade, heavy runoff, areas near a driveway or foundation — where plantings struggle anyway, and for anyone who wants their beds to look sharp without the seasonal mulch refresh.",
      "We walk the property with you to figure out which beds make sense for a hardscape conversion and which ones are better left planted, then quote the work either way.",
    ],
    whatsIncluded: [
      "Rock and gravel bed conversions",
      "Custom patio design and construction",
      "Natural stone and paver walkways",
      "Retaining walls and garden borders",
      "Outdoor fire pits and seating areas",
    ],
    faqs: [
      {
        question: "Is a rock bed really lower maintenance than mulch?",
        answer:
          "Yes — rock and gravel beds don't break down and need topping off the way mulch does, and they hold up better in heavy rain or runoff. You'll still want to clear leaves and debris off them occasionally, but there's no yearly mulch refresh.",
      },
      {
        question: "Can you build a patio or walkway as part of the same project?",
        answer:
          "Yes — patios, natural stone and paver walkways, and retaining walls are part of this service and are often done alongside a rock bed conversion so the whole area reads as one finished space.",
      },
      {
        question: "Do retaining walls need a permit in Covington?",
        answer:
          "It depends on the wall's height and location, which varies property to property — we'll flag it if your project looks like it needs one when we walk the site, so there are no surprises partway through.",
      },
      {
        question: "What edging keeps rock beds from spreading into the yard?",
        answer:
          "We set a physical border — steel, stone, or paver edging, depending on the look you want — so the rock stays contained and doesn't migrate into the grass. That border is quoted as part of the bed conversion.",
      },
    ],
    galleryCategory: "Landscaping",
    relatedSlugs: ["flower-bed-makeovers", "landscape-design", "pressure-washing"],
  },
  {
    slug: "leaf-property-cleanups",
    name: "Leaf & Property Cleanups",
    title: "Leaf & Property Cleanups in Covington, GA | Lawn Masters V5",
    description:
      "Front and back property cleanups in Covington, GA — leaf removal, haul-away, and bed cut-back. Free on-site estimates. Se Habla Español.",
    h1: "Leaf & Property Cleanups in Covington & Conyers, GA",
    intro: [
      "A property cleanup clears leaves, debris, and overgrowth from the whole property — front and back — and hauls it away or blows it to the wood line, whichever fits the property. It's the reset a yard needs after a season of neglect or a heavy leaf drop.",
      "This is the service most people start with on a property that's gotten away from them: once the ground is clear, bed work, pressure washing, and anything else shows up a lot more clearly.",
      "We quote every cleanup after walking the property, since lot size and how far things have gotten decide the scope — not a flat number.",
    ],
    whatsIncluded: [
      "Leaf removal and disposal",
      "Full-yard cleanup and haul-away",
      "Garden bed cut-back",
      "Overgrowth reset for neglected properties",
      "Winter preparation",
    ],
    faqs: [
      {
        question: "Do you haul the leaves and debris away, or just pile them up?",
        answer:
          "Depends on the property and what you'd prefer — we can haul leaves and debris off-site, or blow them back to the wood line if you have space for it. We'll confirm which at the estimate.",
      },
      {
        question: "When's the best time for a leaf cleanup?",
        answer:
          "Once most of the leaf drop is down — typically late fall into early winter around here. Leaves left wet and matted over winter smother grass and can invite mold, so getting ahead of that keeps the property cleaner into spring.",
      },
      {
        question: "My yard is really overgrown — can you still clean it up?",
        answer:
          "Yes — overgrown properties are common work for us. A yard that's gotten away from you usually needs a bigger first visit to reset it, which we'll account for in the estimate so there are no surprises.",
      },
      {
        question: "Do you cut back garden beds as part of a cleanup?",
        answer:
          "Yes — garden bed cut-back is part of this service. We clear out dead growth and debris from the beds along with the rest of the property so everything gets reset at once.",
      },
    ],
    galleryCategory: "Cleanups",
    relatedSlugs: ["flower-bed-makeovers", "pressure-washing", "rock-hardscape-beds"],
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing",
    title: "Pressure Washing in Covington, GA | Lawn Masters V5",
    description:
      "Driveway, sidewalk, patio, and exterior pressure washing in Covington, GA. Remove dirt, mold, and mildew stains. Free on-site estimates.",
    h1: "Pressure Washing in Covington & Conyers, GA",
    intro: [
      "Pressure washing strips years of dirt, grime, mold, and mildew staining off driveways, sidewalks, patios, decks, and building exteriors. Georgia's humidity brings that staining back fast, so it's one of the quickest ways to make a property look cared for again.",
      "We wash concrete, siding, fences, and retaining walls, and it's also a common pre-paint step when a surface needs to be clean before anything goes on it.",
      "Every surface gets the right pressure and approach — concrete can take more than siding or wood — which is part of why we look at the job before quoting it.",
    ],
    whatsIncluded: [
      "Driveway and sidewalk cleaning",
      "Patio and deck restoration",
      "Building exterior and siding wash",
      "Fence and retaining wall cleaning",
      "Pre-paint surface preparation",
    ],
    faqs: [
      {
        question: "How often should I pressure wash my driveway in Georgia?",
        answer:
          "About once a year keeps the humidity here from winning. Algae, mold, and mildew build up fast on concrete, and most driveways show green or black staining by early summer. If you can already see it, it's overdue.",
      },
      {
        question: "Is pressure washing safe for siding and wood decks?",
        answer:
          "Yes, when the pressure and technique match the surface — siding and wood need a gentler approach than concrete to avoid damage. We adjust for each surface rather than using one setting for everything.",
      },
      {
        question: "Can pressure washing remove oil stains from a driveway?",
        answer:
          "It removes most oil and grease staining, though very old or deep-set stains may lighten rather than disappear completely. We'll give you a realistic expectation for your specific stains at the estimate rather than promising a guaranteed result sight-unseen.",
      },
      {
        question: "Do you pressure wash before painting?",
        answer:
          "Yes — pre-paint surface preparation is part of this service. A clean, mildew-free surface holds paint better and longer, so washing first is worth doing even if painting isn't happening right away.",
      },
    ],
    galleryCategory: "Pressure Washing",
    relatedSlugs: ["exterior-window-washing", "leaf-property-cleanups", "rock-hardscape-beds"],
  },
  {
    slug: "exterior-window-washing",
    name: "Exterior Window Washing",
    title: "Exterior Window Washing in Covington, GA | Lawn Masters V5",
    description:
      "Streak-free exterior window washing in Covington, GA — glass, screens, tracks, and hard-water spot removal. Free on-site estimates.",
    h1: "Exterior Window Washing in Covington & Conyers, GA",
    intro: [
      "Exterior window washing gets streaks, dust, pollen, and water spots off your glass so the rest of a property refresh actually shows. It's often the last step that makes a cleanup or bed makeover look finished from the street.",
      "We clean the glass, screens, and tracks, and handle hard-water spotting that builds up on exterior windows over time.",
      "Second-story and hard-to-reach windows are part of this service too — we'll let you know at the estimate what access looks like for your property.",
    ],
    whatsIncluded: [
      "Interior and exterior glass cleaning",
      "Screen and track cleaning",
      "Hard-water spot removal",
      "Second-story and hard-to-reach windows",
    ],
    faqs: [
      {
        question: "Do you clean window screens and tracks too?",
        answer:
          "Yes — screen and track cleaning is included, not just the glass itself. Tracks collect as much dirt and pollen as the glass does, so leaving them out would undercut the result.",
      },
      {
        question: "Can you remove hard-water spots from windows?",
        answer:
          "In most cases, yes. Hard-water spotting responds well to the right cleaning approach, though spots that have etched into the glass over a long time may lighten rather than fully disappear. We'll assess your windows at the estimate.",
      },
      {
        question: "Do you wash second-story windows?",
        answer:
          "Yes, where access allows it safely. We'll look at your property's layout at the free estimate and let you know exactly what's reachable before any work is scheduled.",
      },
      {
        question: "How often should exterior windows be washed?",
        answer:
          "Most properties look noticeably better with a wash once or twice a year, more often if you're near trees with heavy pollen drop. We can talk through a schedule that fits your property at the estimate.",
      },
    ],
    galleryCategory: null,
    relatedSlugs: ["pressure-washing", "leaf-property-cleanups"],
  },
  {
    slug: "landscape-design",
    name: "Landscape Design",
    title: "Landscape Design in Covington, GA | Lawn Masters V5",
    description:
      "Custom landscape design and installation in Covington, GA — bed layout, planting plans, and full garden installations. Free on-site estimates.",
    h1: "Landscape Design in Covington & Conyers, GA",
    intro: [
      "Landscape design starts with a plan for your property — bed layout, borders, and what gets planted where — before anything goes in the ground. It's the right starting point for a property that needs more than a touch-up: a new bed system, a redesigned front yard, or a full landscape installation.",
      "We handle the design conversation with you on-site, then install what's agreed on: beds, borders, mulching, soil amendment, and planting.",
      "This pairs naturally with rock and hardscape work when part of the design calls for it, and with a cleanup first if the property needs a clean slate before a new design goes in.",
    ],
    whatsIncluded: [
      "Custom design consultations",
      "Bed layout and border design",
      "Complete garden bed installation",
      "Mulching and soil amendment",
      "Full landscape installations",
    ],
    faqs: [
      {
        question: "Do I need a full design plan, or can you just redo one bed?",
        answer:
          "Either works — a full design makes sense for a property-wide refresh, but plenty of landscape design visits are focused on one area, like a front bed or an entryway. We scope it to what you actually want at the estimate.",
      },
      {
        question: "What plants do you recommend for my yard?",
        answer:
          "It depends on the spot's sun, shade, and drainage, which we look at on-site rather than guessing from a photo. We'll walk you through options suited to the specific conditions of your property before anything is planted.",
      },
      {
        question: "How long does a landscape design and installation take?",
        answer:
          "Smaller bed designs are often finished in a single visit. Larger installs — new bed systems, full front-yard redesigns — can take more than one visit, and we'll give you a realistic timeline at the free on-site estimate.",
      },
      {
        question: "Can landscape design include soil work, or just planting?",
        answer:
          "Soil amendment and mulching are part of this service, not an add-on — a design only holds up if what's underneath it is actually good for what's being planted.",
      },
    ],
    galleryCategory: "Landscaping",
    relatedSlugs: ["flower-bed-makeovers", "rock-hardscape-beds"],
  },
]

export function getServicePage(slug: string): ServicePage | undefined {
  return servicePages.find((s) => s.slug === slug)
}
