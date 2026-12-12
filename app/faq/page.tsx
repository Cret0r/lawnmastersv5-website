import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Image from "next/image"
import Link from "next/link"
import { BUSINESS } from "@/lib/business-info"

export const metadata: Metadata = {
  title: "Landscaping FAQ — Covington, GA | Lawn Masters V5",
  description:
    "Straight answers about landscaping and property refreshes in Covington, GA: pricing, scheduling, weather delays, guarantees, and Spanish-language service.",
  alternates: { canonical: "/faq" },
}

// Single source of truth for the page AND the FAQPage schema below.
// Answers are deliberately 40–60 words — the length featured snippets pull.
// ⚠️ Owner rule (7/14/2026): NO dollar amounts anywhere in these answers —
// point to the free on-site estimate instead. Do not add prices back.
const faqs: { question: string; answer: string }[] = [
  {
    question: "How much does a property refresh cost in Covington, GA?",
    answer:
      "It depends on your property — lot size, condition, and what needs doing drive the number, so we don't quote flat rates sight-unseen. Every estimate is free: we look at the property in person, then text you an exact written quote with no obligation. Most quotes go out the same day.",
  },
  {
    question: "Do you require contracts?",
    answer:
      "No. There are no contracts, and nothing to cancel — every job is quoted and booked on its own. We keep customers by showing up on time and doing clean work, not by locking anyone in.",
  },
  {
    question: "How long does a property refresh take?",
    answer:
      "Most refreshes — bed makeovers, cleanups, pressure washing — are finished in a single visit, often the same day we start. Larger or more overgrown properties, or ones combining several services, can take a day or two. We give you a realistic timeline at the free on-site estimate, before any work begins.",
  },
  {
    question: "What's included in a property refresh?",
    answer:
      "A property refresh takes an overgrown or neglected yard back to clean, usually in one visit: full cleanup and haul-away, beds weeded and edged with fresh mulch, shrubs shaped, and pressure washing for the driveway or walkways. We quote it after walking the property, and we walk the finished work with you.",
  },
  {
    question: "What happens if it rains on my scheduled service day?",
    answer:
      "We reschedule to the next available day and let you know. Pressure washing and bed work in the rain does more harm than good, so we wait for a dry window. A weather delay never affects your quote or your place in line — we just move the date.",
  },
  {
    question: "What if I'm not happy with the work?",
    answer:
      "Tell us on the spot — we walk every finished job with you, and anything you don't love, we fix immediately at no charge, no questions asked. Your property looks right before we leave, or we make it right.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve Covington, Conyers, Oxford, Porterdale, Social Circle, and Monroe — Newton County, Georgia and its edges. If you're just outside those areas, call or text (407) 600-0301 anyway; if we can route you efficiently, we may still be able to help.",
  },
  {
    question: "How do I get a free estimate?",
    answer:
      "Tap a service on our quote page and leave your phone number — it takes about ten seconds. We text you back fast, usually within the hour, set up a free on-site walk-through, and send a written quote priced to your property. No obligation, and the quote is good for 14 days.",
  },
  {
    question: "Do you speak Spanish? ¿Hablan español?",
    answer:
      "Sí — hablamos español. You can call, text, or do the entire estimate in Spanish; there's no translator in the middle and nothing gets lost. Llámenos o envíe un mensaje de texto al (407) 600-0301 y le atendemos en español, con presupuestos gratis y sin compromiso.",
  },
  {
    question: "My property is really overgrown — can you still help?",
    answer:
      "Yes — overgrown properties are our specialty. A property that's gotten away from you usually needs a bigger first-visit cleanup to reset it, so that first visit can cost more than a typical refresh. Send us a photo by text and we'll quote it accurately the first time.",
  },
  {
    question: "When should I pressure wash a driveway in Georgia?",
    answer:
      "Once a year keeps Georgia's humidity from winning. Algae, mold, and mildew build up fast on concrete here — most driveways show green or black staining by early summer. Late spring is the ideal slot, but if you can already see the staining, it's overdue. Estimates are free and take minutes.",
  },
  {
    question: "How does the referral program work?",
    answer:
      "Send us a friend and get $50 once their job is done and paid, on jobs of $150 or more. Just text us their name; no forms, no limit.",
  },
]

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
}

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-background">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navigation />
      <main>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/tree-shrub-care-pruning.jpg"
            alt="Landscaping questions answered"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-foreground/70 via-foreground/60 to-background" />
        </div>

        <div className="relative z-10 container mx-auto px-4 text-center">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-3 inline-block">
            Straight Answers
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif text-primary-foreground mb-6 text-balance">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-3xl mx-auto text-balance leading-relaxed">
            Pricing, scheduling, guarantees, and how property refreshes actually work in Newton County, Georgia.
          </p>
        </div>
      </section>

      {/* Q&A list */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto flex flex-col gap-6">
            {faqs.map((f) => (
              <div key={f.question} className="bg-card border border-border rounded-xl p-6 sm:p-8">
                <h2 className="text-xl sm:text-2xl font-serif text-foreground mb-3">{f.question}</h2>
                <p className="text-muted-foreground leading-relaxed">{f.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 sm:py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl sm:text-4xl font-serif text-primary-foreground mb-6 text-balance">
            Still have a question?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8 max-w-2xl mx-auto">
            Call or text {BUSINESS.phoneDisplay} — English or Spanish — or grab a free estimate in two taps.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-lg px-8"
            >
              <Link href="/quote">Get a Free Estimate</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-lg px-8 bg-transparent"
            >
              <a href={BUSINESS.telHref}>Call {BUSINESS.phoneDisplay}</a>
            </Button>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  )
}
