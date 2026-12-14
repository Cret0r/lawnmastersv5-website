import Link from "next/link"
import Image from "next/image"
import { SocialButtons } from "./social-buttons"
import { BUSINESS } from "@/lib/business-info"
import { leaveReviewLink } from "@/lib/reviews-data"

export function Footer() {
  return (
    <footer className="bg-foreground text-primary-foreground py-12 sm:py-16">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 max-w-6xl mx-auto">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="mb-4">
              <img
                src="/logo-contrast.png"
                alt="Lawn Masters V5"
                width={1638}
                height={497}
                loading="lazy"
                className="h-14 w-auto"
              />
            </div>
            <SocialButtons />
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services/flower-bed-makeovers" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Flower Bed Makeovers
                </Link>
              </li>
              <li>
                <Link href="/services/landscape-design" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Landscape Design
                </Link>
              </li>
              <li>
                <Link href="/services/rock-hardscape-beds" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Hardscaping
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Tree & Shrub Care
                </Link>
              </li>
              <li>
                <Link href="/services/pressure-washing" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Pressure Washing
                </Link>
              </li>
              <li>
                <Link href="/services/leaf-property-cleanups" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Leaf & Property Cleanups
                </Link>
              </li>
              <li>
                <Link href="/services/exterior-window-washing" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Exterior Window Washing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Company</h4>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/quote" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Free Estimate
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/service-policies" className="text-sm text-primary-foreground/70 hover:text-primary transition-colors">
                  Service Policies
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <div className="space-y-2.5 text-sm text-primary-foreground/70">
              <p>Serving Covington, GA &amp; Surrounding Areas</p>
              <p className="text-primary-foreground/70">
                <Link href="/lawn-care/covington" className="hover:text-primary transition-colors">Covington</Link>
                {" · "}
                <Link href="/lawn-care/conyers" className="hover:text-primary transition-colors">Conyers</Link>
                {" · "}
                <Link href="/lawn-care/oxford" className="hover:text-primary transition-colors">Oxford</Link>
                {" · "}
                <Link href="/lawn-care/porterdale" className="hover:text-primary transition-colors">Porterdale</Link>
                {" · "}
                <Link href="/lawn-care/social-circle" className="hover:text-primary transition-colors">Social Circle</Link>
                {" · "}
                <Link href="/lawn-care/monroe" className="hover:text-primary transition-colors">Monroe</Link>
              </p>
              <p>
                <a href={BUSINESS.telHref} className="hover:text-primary transition-colors">
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={BUSINESS.mailtoHref} className="hover:text-primary transition-colors">
                  {BUSINESS.email}
                </a>
              </p>
              <p>
                <a
                  href={leaveReviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  Review us on Google
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-8 text-center text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Lawn Masters V5. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
