import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { BUSINESS } from "@/lib/business-info"

export const metadata = {
  title: "Service Policies — Lawn Masters V5 Covington, GA",
  description:
    "Learn about Lawn Masters V5 service policies including pricing, weather delays, and scheduling in Covington, GA.",
  alternates: { canonical: "/service-policies" },
}

export default function ServicePolicies() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="container mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="mb-10">
            <Link href="/" className="text-sm text-primary hover:text-primary/80 mb-6 inline-block">
              ← Back to home
            </Link>
            <h1 className="text-4xl sm:text-5xl font-serif text-foreground mb-3">Service Policies</h1>
            <p className="text-lg text-muted-foreground">
              Clear, friendly guidelines for working with Lawn Masters V5.
            </p>
          </div>

          <div className="space-y-10">
            {/* Pricing & Property Condition */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Pricing & Property Condition</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our pricing is based on typical residential lawn sizes. If your property is significantly larger, has challenging terrain, or requires extra work due to overgrowth or poor conditions, we may adjust the price after an initial assessment.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For one-time cuts or first visits, we&apos;ll provide a quote after seeing the lawn. Visit frequency may adjust based on growth rate and weather conditions.
              </p>
            </section>

            {/* Service Access */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Service Access</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                To keep our routes running smoothly, we ask that gates remain accessible on service days. If a gate is locked, we may need to reschedule your service.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Please let us know in advance if there are any access issues or safety concerns with your property.
              </p>
            </section>

            {/* Weather Delays */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Weather Delays</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                We may reschedule services if weather makes it unsafe to work (heavy rain, lightning, extreme heat, etc.). We&apos;ll contact you to find a new date that works.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                A weather delay never affects your quote or your place in line — we just move the date as soon as conditions improve.
              </p>
            </section>

            {/* Overgrowth Conditions */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Overgrown or Neglected Properties</h2>
              <p className="text-muted-foreground leading-relaxed">
                If a property is significantly overgrown or hasn&apos;t been maintained in a long time, we may charge extra for the initial reset or need multiple visits to bring it back to normal. We&apos;ll always confirm this with you at the free on-site estimate before we start.
              </p>
            </section>

            {/* Referral Credits */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Referral Credits</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                <strong>$50 for every friend you refer.</strong>
              </p>
              <p className="text-muted-foreground leading-relaxed text-sm italic">
                *Paid after their job is done and paid, on jobs of $150 or more.
              </p>
            </section>

            {/* Scheduling Changes */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4">Scheduling Changes</h2>
              <p className="text-muted-foreground leading-relaxed">
                If you need to reschedule or cancel a booked service, let us know as soon as possible. We&apos;ll work with you to find a time that fits your schedule.
              </p>
            </section>
          </div>

          {/* CTA Section */}
          <div className="mt-16 pt-10 border-t border-border text-center">
            <p className="text-muted-foreground mb-6">Questions about our policies?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={BUSINESS.telHref}
                className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg hover:bg-primary/90 transition-colors"
              >
                Call Us
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-3 rounded-lg hover:bg-foreground/90 transition-colors"
              >
                Send a Message
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
