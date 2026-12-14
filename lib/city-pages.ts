// ═══════════════════════════════════════════════════
// PER-CITY LANDING PAGES — /lawn-care/[city]
// Local-SEO copy for each target city. Each entry gets unique,
// city-specific copy (not templated boilerplate) so the pages
// don't read as doorway pages.
// Winter 2026: landscaping/property-transformation positioning, no
// mowing or recurring-service language. The URL path keeps its legacy
// /lawn-care/ slug (rename = churn, see docs/DECISIONS.md) but the
// visible copy no longer uses "lawn care."
// h1 must keep the exact substring "Property Transformations in <City>, GA"
// (SEO keyword + asserted by cypress/e2e/city-pages.cy.ts).
// ═══════════════════════════════════════════════════

export interface CityPage {
  slug: string
  city: string
  /** Title tag — targets "property refresh <city> ga" / landscaping searches */
  title: string
  description: string
  h1: string
  intro: string
  /** City-specific selling point paragraph */
  localAngle: string
  heroImage: string
  neighborhoodsLine: string
  /**
   * Question-phrased Q&As rendered as headings + emitted as FAQPage schema
   * (featured-snippet / AEO play). Keep answers 40–60 words and UNIQUE per
   * city. ⚠️ Owner rule: NO dollar amounts in answers — point to the free
   * on-site estimate instead.
   */
  faqs: { question: string; answer: string }[]
}

export const cityPages: CityPage[] = [
  {
    slug: "covington",
    city: "Covington",
    title: "Property Refresh & Landscaping in Covington, GA | Lawn Masters V5",
    description:
      "We transform overgrown properties in Covington, GA — bed makeovers, hardscape beds, pressure washing, full cleanups. Free estimates — Se Habla Español.",
    h1: "Property Transformations in Covington, GA",
    intro:
      "Lawn Masters V5 is based right here in Covington — when you call, you're talking to the owner who shows up and does the work. We take properties that have gotten away from people and make them look new again.",
    localAngle:
      "Covington's older homes along the Hwy 278 corridor are our home turf. Georgia humidity is hard on driveways and siding here — mildew staining shows up fast — so most Covington refreshes pair the yard cleanup with a driveway pressure wash. One visit, and the whole property reads new from the street.",
    heroImage: "/hero-lawn-care-new.jpg",
    neighborhoodsLine:
      "Serving all of Covington and Newton County, including the Hwy 278 corridor and downtown square area.",
    faqs: [
      {
        question: "How much does a property refresh cost in Covington, GA?",
        answer:
          "Every refresh is priced to the property — lot size, how far gone the yard is, and what needs hauling away drive the number, so we never quote flat rates sight-unseen. The estimate is free: we walk the property with you, then text a written quote, usually the same day.",
      },
      {
        question: "Do you offer pressure washing in Covington too?",
        answer:
          "Yes — driveway and exterior pressure washing is one of our most-booked Covington services, and it's built into our refresh packages. Georgia humidity puts mildew stains on the older concrete around the Hwy 278 corridor fast; washing it as part of the refresh makes the whole property read new at once.",
      },
    ],
  },
  {
    slug: "conyers",
    city: "Conyers",
    title: "Property Refresh & Landscaping in Conyers, GA | Lawn Masters V5",
    description:
      "HOA-notice rescue, property cleanups, bed makeovers & pressure washing in Conyers, GA. Free estimates — Se Habla Español.",
    h1: "Property Transformations in Conyers, GA",
    intro:
      "Conyers is where overgrown properties meet HOA letters — and that's exactly the work Lawn Masters V5 does best. We bring a property back under control in one visit: cleanup, beds, shrubs, pressure washing.",
    localAngle:
      "The neighborhoods off Hwy 138 mean HOA standards — and a violation notice nobody wants. When one lands, we prioritize fixing exactly what's cited, fast, with before-and-after photos you can send straight back to the board.",
    heroImage: "/lawn-care-mowing-stripes.jpg",
    neighborhoodsLine:
      "Serving Conyers and Rockdale County, including the neighborhoods off Hwy 138.",
    faqs: [
      {
        question: "Can you fix an HOA violation notice in Conyers fast?",
        answer:
          "Yes — HOA rescues are a specialty. We prioritize the cited items — overgrowth, beds, edging, debris — and send you before-and-after photos to forward to the board so you have proof the violation is resolved.",
      },
      {
        question: "How much does a property refresh cost in Conyers, GA?",
        answer:
          "It depends on the property — lot size and condition set the number, so we quote after seeing it, never blind. Estimates are free and fast, and because we route multiple homes per street in Conyers, scheduling stays efficient.",
      },
    ],
  },
  {
    slug: "oxford",
    city: "Oxford",
    title: "Property Refresh & Landscaping in Oxford, GA | Lawn Masters V5",
    description:
      "Bed rebuilds, overgrowth cleanups & tree-lined lot care in Oxford, GA — transformations first. Free estimates — Se Habla Español.",
    h1: "Property Transformations in Oxford, GA",
    intro:
      "Just up the road from our Covington base, Oxford's mature, tree-lined lots are beautiful — until the beds and borders get away from you. We rebuild them: weeding, edging, fresh mulch, shrub shaping, haul-away.",
    localAngle:
      "Oxford's tree-lined lots near Oxford College fight back by June — leaf litter, shade-driven weeds, and overgrown borders are the jobs we see most here. A full bed refresh transforms these properties more than anything else, which is why it anchors most of our Oxford work.",
    heroImage: "/hero-landscaping-lush-garden.jpg",
    neighborhoodsLine:
      "Serving Oxford and northern Newton County, including the streets around Oxford College.",
    faqs: [
      {
        question: "Do you clean up overgrown flower beds in Oxford, GA?",
        answer:
          "All the time — Oxford's tree-lined lots near the college fill beds with leaf litter and shade weeds by June. Our bed refreshes (weeding, edging, fresh mulch, defined borders) transform these properties in a single visit and keep them clean for months afterward.",
      },
      {
        question: "When should I schedule a leaf cleanup for a tree-lined lot in Oxford?",
        answer:
          "Late fall, once most of the leaf drop is down — usually November. Oxford's mature-tree lots near the college can bury beds and walkways fast, and wet, matted leaves left over winter smother grass and invite mold. A single cleanup before winter sets in keeps the property clean through spring.",
      },
    ],
  },
  {
    slug: "porterdale",
    city: "Porterdale",
    title: "Property Refresh & Landscaping in Porterdale, GA | Lawn Masters V5",
    description:
      "Bed makeovers, hardscape beds, pressure washing & full property cleanups for homes in and around Porterdale, GA. Free estimates — Se Habla Español.",
    h1: "Property Transformations in Porterdale, GA",
    intro:
      "Lawn Masters V5 serves homes in and around Porterdale as part of our Newton County service area. We take properties that have gotten away from people and bring them back to a clean, cared-for look — cleanup, beds, pressure washing, all in one visit when possible.",
    localAngle:
      "Porterdale properties see the same overgrowth and bed-related work we handle across Newton County — beds that have gotten away from people, shrubs that need shaping, and driveways and walkways that build up mold and mildew staining in Georgia's humidity. A full property refresh addresses all of it in one visit.",
    heroImage: "/hero-lawn-care-new.jpg",
    neighborhoodsLine: "Serving homes in and around Porterdale, GA.",
    faqs: [
      {
        question: "How much does a property refresh cost in Porterdale, GA?",
        answer:
          "Every refresh is priced to the property — lot size, condition, and what needs hauling away drive the number, so we never quote flat rates sight-unseen. The estimate is free: we walk the property with you, then text a written quote, usually the same day.",
      },
      {
        question: "Do you offer pressure washing in Porterdale too?",
        answer:
          "Yes — driveway and exterior pressure washing is built into our refresh packages and is one of our most-requested services across Newton County. Georgia humidity puts mildew staining on concrete fast, so washing it as part of the refresh makes the whole property read new at once.",
      },
    ],
  },
  {
    slug: "social-circle",
    city: "Social Circle",
    title: "Property Refresh & Landscaping in Social Circle, GA | Lawn Masters V5",
    description:
      "Bed makeovers, hardscape beds, pressure washing & full property cleanups for homes in and around Social Circle, GA. Free estimates — Se Habla Español.",
    h1: "Property Transformations in Social Circle, GA",
    intro:
      "Lawn Masters V5 serves homes in and around Social Circle as part of our Newton County service area. We reset properties that have gotten overgrown or neglected — cleanup, bed work, pressure washing — and quote the job after seeing it, never sight-unseen.",
    localAngle:
      "Homes around Social Circle need the same core work we see across our service area: beds reset with weeding and fresh mulch, shrubs shaped, and driveways or walkways pressure washed to clear the mold and mildew staining Georgia's humidity causes. Most properties benefit from pairing a few of these in one visit.",
    heroImage: "/lawn-care-mowing-stripes.jpg",
    neighborhoodsLine: "Serving homes in and around Social Circle, GA.",
    faqs: [
      {
        question: "How much does a property refresh cost in Social Circle, GA?",
        answer:
          "It depends on the property — lot size and condition set the number, so we quote after seeing it, never blind. Estimates are free and fast, and because we route multiple properties per visit across the area, scheduling stays efficient.",
      },
      {
        question: "What areas around Social Circle do you serve?",
        answer:
          "We serve homes in and around Social Circle as part of our wider Newton County service area, which also covers Covington, Conyers, Oxford, Porterdale, and Monroe. If you're just outside that area, call or text and we'll let you know if we can route you efficiently.",
      },
    ],
  },
  {
    slug: "monroe",
    city: "Monroe",
    title: "Property Refresh & Landscaping in Monroe, GA | Lawn Masters V5",
    description:
      "Bed makeovers, hardscape beds, pressure washing & full property cleanups for homes in and around Monroe, GA. Free estimates — Se Habla Español.",
    h1: "Property Transformations in Monroe, GA",
    intro:
      "Lawn Masters V5 serves homes in and around Monroe as part of our Newton County service area. We take on properties that need a reset — overgrowth cleared, beds rebuilt, surfaces pressure washed — and quote every job after walking the property with you.",
    localAngle:
      "Properties around Monroe need the same work we handle across the service area: full cleanups for yards that have gotten away from people, bed makeovers with fresh mulch and crisp edges, and pressure washing to clear the mildew staining that builds up fast on concrete in Georgia's humidity.",
    heroImage: "/hero-landscaping-lush-garden.jpg",
    neighborhoodsLine: "Serving homes in and around Monroe, GA.",
    faqs: [
      {
        question: "How much does a property refresh cost in Monroe, GA?",
        answer:
          "Every refresh is priced to the property — lot size, how far gone the yard is, and what needs hauling away drive the number. The estimate is free: we walk the property with you, then text a written quote, usually the same day.",
      },
      {
        question: "Do you clean up overgrown properties in Monroe, GA?",
        answer:
          "Yes — overgrown properties are common work for us. A yard that's gotten away from you usually needs a bigger first-visit cleanup to reset it, and we account for that at the free on-site estimate so there are no surprises once work starts.",
      },
    ],
  },
]

export function getCityPage(slug: string): CityPage | undefined {
  return cityPages.find((c) => c.slug === slug)
}
