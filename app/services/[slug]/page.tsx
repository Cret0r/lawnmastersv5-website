import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { GalleryItemCard } from "@/components/gallery-item-card"
import { ReviewCard } from "@/components/review-card"
import { HowItWorks } from "@/components/how-it-works"
import { BUSINESS, CITIES_LINE, smsHref } from "@/lib/business-info"
import { servicePages, getServicePage } from "@/lib/service-pages"
import { getGalleryItemsByCategory } from "@/lib/gallery"
import { reviews, googleReviewLink, leaveReviewLink } from "@/lib/reviews-data"
import { Phone, MessageSquare, CheckCircle, Star } from "lucide-react"

export function generateStaticParams() {
  return servicePages.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const page = getServicePage(slug)
  if (!page) return {}
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `https://${BUSINESS.domain}/services/${page.slug}` },
  }
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = getServicePage(slug)
  if (!page) notFound()

  const photos = page.galleryCategory ? await getGalleryItemsByCategory(page.galleryCategory) : []
  const relatedPages = page.relatedSlugs.map((s) => getServicePage(s)).filter((s): s is NonNullable<typeof s> => !!s)

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: page.name,
    name: page.name,
    description: page.description,
    url: `https://${BUSINESS.domain}/services/${page.slug}`,
    provider: { "@id": `https://${BUSINESS.domain}/#business` },
    areaServed: BUSINESS.cities.map((name) => ({ "@type": "City", name })),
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navigation />

      <main>
        {/* Hero */}
        <section className="relative pt-32 pb-20 overflow-hidden bg-foreground">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-foreground to-background opacity-90" />
          </div>
          <div className="relative z-10 container mx-auto px-4 text-center">
            <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-3 inline-block">
              What We Offer
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary-foreground mb-6 text-balance">
              {page.h1}
            </h1>
            <div className="max-w-2xl mx-auto mb-8 flex flex-col gap-4">
              {page.intro.map((p, i) => (
                <p key={i} className="text-lg text-primary-foreground/80 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base sm:text-lg px-8 py-6 transition-all hover:scale-105">
                <a href={BUSINESS.telHref} className="inline-flex items-center gap-2">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  Call {BUSINESS.phoneDisplay}
                </a>
              </Button>
              <Button asChild size="lg" className="bg-primary-foreground text-foreground hover:bg-primary-foreground/90 text-base sm:text-lg px-8 py-6 transition-all hover:scale-105">
                <a href={smsHref(`Hi, I'd like a free estimate for ${page.name.toLowerCase()}. My address is ____.`)} className="inline-flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                  Text for a Free Quote
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section className="py-14 sm:py-18 bg-background">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground text-balance mb-8 text-center">
                What's included
              </h2>
              <Card className="bg-card border-border">
                <CardContent className="p-6 sm:p-8">
                  <ul className="space-y-3">
                    {page.whatsIncluded.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="text-sm sm:text-base text-muted-foreground">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <HowItWorks />

        {/* Photos — real gallery items only, omitted entirely if none match */}
        {photos.length > 0 && (
          <section className="py-14 sm:py-18 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground text-balance">
                  Recent {page.name} Work
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 max-w-5xl mx-auto">
                {photos.map((item) => (
                  <GalleryItemCard
                    key={item.id}
                    itemType={item.item_type}
                    beforeImage={item.before_url}
                    afterImage={item.after_url}
                    title={item.title}
                    description={item.description}
                    services={item.services}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* FAQs */}
        <section className="py-14 sm:py-18 bg-secondary">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="text-center mb-10">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground text-balance">
                {page.name} FAQs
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

        {/* Reviews */}
        {reviews.length > 0 && (
          <section className="py-14 sm:py-18 bg-background">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <span className="text-primary font-semibold text-sm uppercase tracking-wider">5.0 on Google</span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground mt-2 text-balance">
                  Reviews from Google
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-5xl mx-auto mb-10">
                {reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent transition-all">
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

        {/* Related services */}
        {relatedPages.length > 0 && (
          <section className="py-14 sm:py-18 bg-secondary">
            <div className="container mx-auto px-4 sm:px-6">
              <div className="text-center mb-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground text-balance">
                  Related Services
                </h2>
              </div>
              <div className="flex flex-wrap gap-4 justify-center max-w-3xl mx-auto">
                {relatedPages.map((rp) => (
                  <Link
                    key={rp.slug}
                    href={`/services/${rp.slug}`}
                    className="px-5 py-3 bg-card border border-border rounded-full text-sm font-medium text-foreground hover:border-primary hover:text-primary transition-colors"
                  >
                    {rp.name}
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Final CTA */}
        <section className="py-16 sm:py-20 bg-foreground">
          <div className="container mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl font-serif text-primary-foreground mb-4 text-balance">
              Ready for {page.name.toLowerCase()}?
            </h2>
            <p className="text-primary-foreground/70 mb-2 max-w-lg mx-auto">
              Free estimates, fast replies, and no contracts. Call, text, or request a quote online — English or Spanish.
            </p>
            <p className="text-sm text-primary-foreground/50 mb-8">Serving {CITIES_LINE}, GA.</p>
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
