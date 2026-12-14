// Reviews data - Easy to edit and add new reviews
// To add a new review, simply add a new object to the array below

export interface Review {
  id: number
  rating: number // 1-5 stars
  text: string
  customerName: string // kept for internal reference only — never rendered (owner rule: no reviewer names shown on-site)
  location?: string // City, GA — kept for internal reference only, not set on any current review and never rendered
}

// First 4 real Google reviews (added session reviews-dec14, Dec 2026) —
// replaces the empty-array/hidden-section state from the winter 2026 rebrand.
export const reviews: Review[] = [
  {
    id: 1,
    rating: 5,
    text: "Great job and service!",
    customerName: "Jonathan V.",
  },
  {
    id: 2,
    rating: 5,
    text: "Great service, always on time and very professional",
    customerName: "Leslie G.",
  },
  {
    id: 3,
    rating: 5,
    text: "Yard looks amazing after every visit. Highly recommend.",
    customerName: "Pidela Y.",
  },
  {
    id: 4,
    rating: 5,
    text: "Very good, the way they took care of my backyard they got rid of all the trees and forest I had stuck on the fence.",
    customerName: "Google reviewer",
  },
]

// Google review link — points to the approved GEORGIA (Covington) Business
// Profile. The old g.page link pointed at the Florida profile; do not revert.
// (Owner-provided share link; resolves to the Lawn Masters V5 INC panel.)
export const googleReviewLink = "https://share.google/AM7DCDpim0yALiqCR"

// Direct "ask for reviews" link for the SAME Georgia/Covington profile as
// googleReviewLink above — a different g.page format, but owner-confirmed
// (Dec 13, 2026) to be copied from that profile's own review panel, not a
// repeat of the old Florida g.page mixup (see docs/GOTCHAS.md #30).
export const leaveReviewLink = "https://g.page/r/Cepz1S6xKETfEBM/review"

// Business name for display
export const businessName = "Lawn Masters V5 INC"
