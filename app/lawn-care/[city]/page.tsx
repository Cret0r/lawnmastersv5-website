import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ReviewCard } from "@/components/review-card"
import { springRush } from "@/lib/spring-rush-content"
import { reviews, googleReviewLink, leaveReviewLink } from "@/lib/reviews-data"
import { BUSINESS, smsHref } from "@/lib/business-info"
import { cityPages, getCityPage } from "@/lib/city-pages"
import { Phone, MessageSquare, CheckCircle, MapPin, Flower2, Fence, SprayCan, LeafyGreen, Droplets, TreePine, Star } from "lucide-react"

export function generateStaticParams() {
  return cityPages.map((c) => ({ city: c.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const { city } = await params
  const page = getCityPage(city)
  if (!page) return {}
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `https://${BUSINESS.domain}/lawn-care/${page.slug}` },
  }
}

// Winter 2026 services — same 6 as the homepage and /services.
const cityServices = [
  { icon: Flower2, title: "Flower Bed Makeovers", description: "Weeds out, crisp edges, fresh mulch or pine straw." },
  { icon: Fence, title: "Rock & Hardscape Beds", description: "Low-maintenance beds that stay clean all year." },
  { icon: SprayCan, title: "Pressure Washing", description: "Driveways, sidewalks, walkways, patios." },
  { icon: LeafyGreen, title: "Leaf & Property Cleanups", description: "Front and back, hauled or blown to the wood line." },
  { icon: Droplets, title: "Exterior Window Washing", description: "Streak-free exterior glass." },
  { icon: TreePine, title: "Landscape Design", description: "Custom garden design, planting plans, and full landscape installations." },
]

export default async function CityPage({ params }: { params: Promise<{ city: string }> }) {
  const { city } = await params
  const page = getCityPage(city)
  if (!page) notFound()

  const cityReviews = reviews.filter((r) => r.location?.startsWith(page.city))
  const displayReviews = cityReviews.length > 0 ? cityReviews : reviews

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Landscaping",
    name: `Property Transformations in ${page.city}, GA`,
    description: page.description,
    url: `https://${BUSINESS.domain}/lawn-care/${page.slug}`,
    areaServed: { "@type": "City", name: page.city, containedInPlace: { "@type": "State", name: "Georgia" } },
    provider: { "@id": `https://${BUSINESS.domain}/#business` },
    // Refresh tiers as offers; the custom-quote tier deliberately has no price.
    offers: springRush.refreshTiers.tiers.map((tier) => {
      const numeric = tier.price.replace(/[^0-9]/g, "")
      return {
        "@type": "Offer",
        name: tier.name,
        ...(numeric ? { price: numeric, priceCurrency: "USD" } : {}),
        description: `${tier.name} — ${tier.promise}`,
      }
    }),
  }

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navigation />

      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-foreground">
          <div className="absolute inset-0 z-0">
            <Image src={page.heroImage} alt={`Property transformation in ${page.city}, Georgia`} fill className="object-cover opacity-25" priority />
          </div>
          <div className="relative z-10 container mx-auto px-4 text-center">
            <span className="inline-flex items-center gap-2 text-primary text-sm font-semibold uppercase tracking-wider mb-3">
              <MapPin className="w-4 h-4" aria-hidden="true" />
              {page.city}, Georgia
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary-foreground mb-6 text-balance">{page.h1}</h1>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8 leading-relaxed">{page.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-8 py-6 transition-all hover:scale-105">
                <a href={BUSINESS.telHref} className="inline-flex items-center gap-2">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </Button>
              <Button asChild size="lg" className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90 text-base sm:text-lg px-8 py-6 transition-all hover:scale-105">
                <a href={smsHref(`Hi, I'd like a free estimate for a property refresh in ${page.city}. My address is ____.`)} className="inline-flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  Text for a Free Quote
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Local angle */}
        <section className="py-14 sm:py-18 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">Why {page.city} homeowners choose us</span>
              <p className="text-lg sm:text-xl text-foreground mt-4 leading-relaxed">{page.localAngle}</p>
              <p className="text-sm text-muted-foreground mt-4">{page.neighborhoodsLine}</p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-14 sm:py-18 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground text-balance">
                What we do in {page.city}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto">
              {cityServices.map((service) => (
                <Card key={service.title} className="bg-card border-border hover:border-primary/40 transition-all duration-300 hover:shadow-md">
                  <CardContent className="p-6">
                    <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                      <service.icon className="w-6 h-6 text-primary" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="text-center mt-8">
              <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                <Link href="/services">See All Services</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Refresh packages (transformation-first) */}
        <section className="py-14 sm:py-18 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground">
                {page.city} Property Refresh Packages
              </h2>
              <p className="text-muted-foreground mt-2">{springRush.refreshTiers.subheadline}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto items-stretch">
              {springRush.refreshTiers.tiers.map((tier) => (
                <Card
                  key={tier.name}
                  className={
                    tier.highlighted
                      ? "relative flex flex-col border-primary ring-2 ring-primary/20 shadow-lg"
                      : "relative flex flex-col border-border hover:border-primary/40 hover:shadow-md transition-all"
                  }
                >
                  {tier.highlighted && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-full">
                      Most Popular
                    </div>
                  )}
                  <CardContent className="p-6 sm:p-8 flex flex-col flex-1">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">{tier.badge}</p>
                    <p className="text-lg font-semibold text-foreground mb-1">{tier.name}</p>
                    <div className="flex items-baseline gap-1 mb-1">
                      <span className="text-3xl font-bold text-foreground">{tier.price.replace(/\*$/, "")}</span>
                      {tier.price.endsWith("*") && (
                        <span className="text-xs font-normal text-muted-foreground leading-none">*</span>
                      )}
                    </div>
                    <p className="text-sm text-primary italic mb-5">{tier.promise}</p>
                    <ul className="flex-1 space-y-2.5 mb-6">
                      {tier.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                          <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <Button asChild className={tier.highlighted ? "w-full bg-primary hover:bg-primary/90 text-primary-foreground" : "w-full bg-foreground hover:bg-foreground/90 text-background"}>
                      <Link href="/quote" className="inline-flex items-center justify-center gap-2">
                        Get My Free Estimate
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="max-w-3xl mx-auto mt-10 text-center">
              <p className="text-sm text-foreground bg-card border border-border rounded-xl px-6 py-4">
                {springRush.offer.bundle}
              </p>
              <p className="text-sm text-muted-foreground mt-4">{springRush.guarantee.text}</p>
            </div>
          </div>
        </section>

        {/* Walk-through guarantee */}
        <section className="py-12 sm:py-16 bg-foreground">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <div className="max-w-2xl mx-auto">
              <p className="text-sm text-primary font-semibold uppercase tracking-wider mb-3">
                Every job in {page.city}. Guaranteed.
              </p>
              <p className="text-xl sm:text-2xl font-serif text-primary-foreground leading-snug text-balance">
                {springRush.guarantee.text}
              </p>
            </div>
          </div>
        </section>

        {/* City Q&A — question-phrased headings for featured snippets */}
        <section className="py-14 sm:py-18 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground text-balance">
                Common questions in {page.city}
              </h2>
            </div>
            <div className="max-w-3xl mx-auto flex flex-col gap-6">
              {page.faqs.map((f) => (
                <div key={f.question} className="bg-card border border-border rounded-xl p-6 sm:p-8">
                  <h3 className="text-lg sm:text-xl font-serif text-foreground mb-3">{f.question}</h3>
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">{f.answer}</p>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground text-center mt-8">
              More answers on our <Link href="/faq" className="text-primary hover:underline">FAQ page</Link>.
            </p>
          </div>
        </section>

        {/* Reviews — hidden entirely until real reviews are added */}
        {displayReviews.length > 0 && (
          <section className="py-14 sm:py-18 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">5.0 on Google</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground mt-2 text-balance">
                  Reviews from Google
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mb-10">
                {displayReviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent transition-all"
                >
                  <a href={googleReviewLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Read our Google reviews
                  </a>
                </Button>
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105">
                  <a href={leaveReviewLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                    <Star className="w-5 h-5" />
                    Leave us a review
                  </a>
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="py-16 sm:py-20 bg-foreground">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif text-primary-foreground mb-4 text-balance">
              Ready for a better-looking property in {page.city}?
            </h2>
            <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
              Free estimates, fast replies, and no contracts. Call, text, or request a quote online — English or Spanish.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-10 py-6 transition-all hover:scale-105">
                <a href={BUSINESS.telHref} className="inline-flex items-center gap-2">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-10 py-6 bg-transparent transition-all">
                <Link href="/quote">Request Free Estimate</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
