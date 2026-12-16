import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import {
  Flower2,
  TreePine,
  Fence,
  Droplets,
  LeafyGreen,
  SprayCan,
  CheckCircle,
} from "lucide-react"
import Link from "next/link"
import { BUSINESS } from "@/lib/business-info"

export const metadata: Metadata = {
  // Kept under 60 chars so it doesn't truncate in search results
  title: "Landscaping, Pressure Washing & Property Transformations | Covington GA",
  description:
    "Flower bed makeovers, rock and hardscape beds, pressure washing, property cleanups, and landscape design in Covington, GA. Serving Newton County. Free estimates available.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  const services = [
    {
      icon: Flower2,
      title: "Flower Bed Makeovers",
      slug: "flower-bed-makeovers",
      description:
        "Weeds out, crisp edges, fresh mulch or pine straw — bring tired, overgrown beds back to a clean, defined look.",
      features: [
        "Weeding and bed edging",
        "Fresh mulch or pine straw",
        "Shrub pruning and shaping",
        "Border and layout cleanup",
        "Plant selection for your climate zone",
      ],
    },
    {
      icon: Fence,
      title: "Rock & Hardscape Beds",
      slug: "rock-hardscape-beds",
      description:
        "Low-maintenance rock and hardscape beds that stay clean all year, plus patios, walkways, and retaining walls built to last.",
      features: [
        "Rock and gravel bed conversions",
        "Custom patio design and construction",
        "Natural stone and paver walkways",
        "Retaining walls and garden borders",
        "Outdoor fire pits and seating areas",
      ],
    },
    {
      icon: SprayCan,
      title: "Pressure Washing",
      slug: "pressure-washing",
      description:
        "Bring your outdoor surfaces back to life with our professional pressure washing services. We remove years of dirt, grime, mold, and stains from driveways, sidewalks, patios, decks, and building exteriors.",
      features: [
        "Driveway and sidewalk cleaning",
        "Patio and deck restoration",
        "Building exterior and siding wash",
        "Fence and retaining wall cleaning",
        "Pre-paint surface preparation",
      ],
    },
    {
      icon: LeafyGreen,
      title: "Leaf & Property Cleanups",
      slug: "leaf-property-cleanups",
      description:
        "Front and back, hauled or blown to the wood line — full-property cleanups that handle the heavy lifting for you.",
      features: [
        "Leaf removal and disposal",
        "Full-yard cleanup and haul-away",
        "Garden bed cut-back",
        "Overgrowth reset for neglected properties",
        "Winter preparation",
      ],
    },
    {
      icon: Droplets,
      title: "Exterior Window Washing",
      slug: "exterior-window-washing",
      description: "Streak-free exterior glass — finish off a property refresh with windows that actually show it.",
      features: [
        "Interior and exterior glass cleaning",
        "Screen and track cleaning",
        "Hard-water spot removal",
        "Second-story and hard-to-reach windows",
      ],
    },
    {
      icon: TreePine,
      title: "Landscape Design & Installation",
      slug: "landscape-design",
      description:
        "Transform your property with custom landscape designs that reflect your style and enhance your home's curb appeal. From concept to completion, we handle every detail.",
      features: [
        "Custom design consultations",
        "Bed layout and border design",
        "Complete garden bed installation",
        "Mulching and soil amendment",
        "Full landscape installations",
      ],
    },
  ]

  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, i) => ({
      "@type": "Service",
      position: i + 1,
      serviceType: service.title,
      name: service.title,
      description: service.description,
      provider: { "@id": `https://${BUSINESS.domain}/#business` },
      areaServed: BUSINESS.cities.map((name) => ({ "@type": "City", name })),
    })),
  }

  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      <Navigation />

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-foreground to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-3 inline-block">What We Offer</span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary-foreground mb-6 text-balance">Our Services</h1>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto text-balance leading-relaxed">
            From bed makeovers to pressure washing and full property cleanups, Lawn Masters V5 serves Covington, GA and Newton County with 3+ years of hands-on experience.
          </p>
        </div>
      </section>

      {/* Services List */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="bg-card border-border overflow-hidden hover:shadow-md transition-shadow">
                <CardContent className="p-0">
                  <div className="grid md:grid-cols-3 gap-6 p-6 sm:p-8">
                    <div className="md:col-span-1">
                      <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4">
                        <service.icon className="w-7 h-7 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground mb-3 font-serif">{service.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{service.description}</p>
                    </div>
                    <div className="md:col-span-2">
                      <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">What we provide:</h4>
                      <ul className="space-y-3 mb-4">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-sm text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                      <Link href={`/services/${service.slug}`} className="text-sm font-medium text-primary hover:underline">
                        Learn more →
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-primary-foreground mb-6 text-balance">
            Interested in our services?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Request a free estimate today and discover what we can do for your property.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8"
          >
            <Link href="/quote">Get a Free Estimate</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
