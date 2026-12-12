// Reviews data - Easy to edit and add new reviews
// To add a new review, simply add a new object to the array below

export interface Review {
  id: number
  rating: number // 1-5 stars
  text: string
  customerName: string // First name + last initial (e.g., "Carlos M.")
  location: string // City, GA
}

// Empty until real reviews are added — the reviews/testimonials sections
// that render this array are hidden entirely while it's empty (winter 2026).
export const reviews: Review[] = []

// Google review link — points to the approved GEORGIA (Covington) Business
// Profile. The old g.page link pointed at the Florida profile; do not revert.
// (Owner-provided share link; resolves to the Lawn Masters V5 INC panel.)
export const googleReviewLink = "https://share.google/AM7DCDpim0yALiqCR"

// Business name for display
export const businessName = "Lawn Masters V5 INC"
