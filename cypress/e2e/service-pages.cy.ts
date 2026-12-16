// Per-service SEO landing pages (/services/[slug]).

describe("Service Landing Pages", () => {
  const services = [
    { slug: "flower-bed-makeovers", h1: "Flower Bed Makeovers in Covington & Conyers, GA" },
    { slug: "rock-hardscape-beds", h1: "Rock & Hardscape Beds in Covington & Conyers, GA" },
    { slug: "leaf-property-cleanups", h1: "Leaf & Property Cleanups in Covington & Conyers, GA" },
    { slug: "pressure-washing", h1: "Pressure Washing in Covington & Conyers, GA" },
    { slug: "exterior-window-washing", h1: "Exterior Window Washing in Covington & Conyers, GA" },
    { slug: "landscape-design", h1: "Landscape Design in Covington & Conyers, GA" },
  ]

  for (const service of services) {
    it(`loads /services/${service.slug} with the right heading`, () => {
      cy.visit(`/services/${service.slug}`)
      cy.get("h1").should("contain.text", service.h1)
      cy.get('script[type="application/ld+json"]').should("exist")
    })
  }

  it("returns 404 for a service outside the current offering", () => {
    cy.request({ url: "/services/mowing", failOnStatusCode: false })
      .its("status")
      .should("eq", 404)
  })

  it("has call and quote CTAs on a service page", () => {
    cy.visit("/services/pressure-washing")
    cy.get('a[href^="tel:"]').should("exist")
    cy.get('a[href="/quote"]').should("exist")
  })
})
