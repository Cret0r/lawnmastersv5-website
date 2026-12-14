import Link from "next/link"
import { Button } from "@/components/ui/button"
import { MessageSquare, ClipboardCheck, Hammer, CheckCircle2 } from "lucide-react"

const steps = [
  {
    icon: MessageSquare,
    title: "Text, call, or fill out the form",
    text: "Tell us what you need and leave your number — takes about 10 seconds.",
  },
  {
    icon: ClipboardCheck,
    title: "Free on-site estimate",
    text: "We walk your property and send a written quote, usually the same day.",
  },
  {
    icon: Hammer,
    title: "We do the work",
    text: "Scheduled around your property, done right the first time.",
  },
  {
    icon: CheckCircle2,
    title: "We walk it with you",
    text: "We walk the property together and fix anything in the agreed work before we leave.",
  },
]

/** Shared 4-step "How It Works" section — homepage (after the services grid) and every service page. */
export function HowItWorks() {
  return (
    <section className="py-14 sm:py-18 bg-secondary">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">How It Works</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-foreground mt-2 text-balance">
            From First Text to Finished Property
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={step.title} className="bg-card border border-border rounded-xl p-6 text-center">
              <div className="bg-primary/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
                <step.icon className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">Step {index + 1}</p>
              <h3 className="text-base font-semibold text-foreground mb-2">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground transition-all hover:scale-105">
            <Link href="/quote">Get My Free Estimate</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
