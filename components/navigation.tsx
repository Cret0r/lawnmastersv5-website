"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Menu, X } from "lucide-react"
import { leaveReviewLink } from "@/lib/reviews-data"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <nav
      // Sits below the announcement bar when it's visible (var set by
      // AnnouncementBar; 0 when dismissed or absent) instead of under it.
      style={{ top: "var(--announcement-height, 0px)" }}
      className={`fixed left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm shadow-lg border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center">
            <img
              src={isScrolled ? "/logo-color.png" : "/logo-contrast.png"}
              alt="Lawn Masters V5"
              width={1638}
              height={497}
              className="h-16 w-auto"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/services"
              className={`transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}
            >
              Services
            </Link>
            <Link
              href="/gallery"
              className={`transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className={`transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}
            >
              About
            </Link>
            <Link
              href="/faq"
              className={`transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}
            >
              FAQ
            </Link>
            <Link
              href="/contact"
              className={`transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}
            >
              Contact
            </Link>
            <a
              href={leaveReviewLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`transition-colors ${isScrolled ? "text-muted-foreground hover:text-foreground" : "text-primary-foreground/80 hover:text-primary-foreground"}`}
            >
              Write a Review
            </a>
          </div>

          <div className="flex items-center gap-3">
            <Button asChild className="hidden sm:inline-flex bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/quote">Free Estimate</Link>
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${isScrolled ? "text-foreground hover:bg-muted" : "text-primary-foreground hover:bg-primary-foreground/10"}`}
              aria-label="Toggle menu"
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-foreground/30 backdrop-blur-sm md:hidden"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-menu"
        // inert removes the closed drawer from tab order and the a11y tree
        inert={!isMobileMenuOpen}
        // 5rem = nav height (h-20); offset further when the bar is visible
        style={{ top: "calc(var(--announcement-height, 0px) + 5rem)" }}
        className={`fixed right-0 bottom-0 w-72 bg-card shadow-xl transform transition-transform duration-300 ease-in-out md:hidden border-l border-border ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 gap-6">
          <Link
            href="/services"
            className="text-foreground hover:text-primary transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Services
          </Link>
          <Link
            href="/gallery"
            className="text-foreground hover:text-primary transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Gallery
          </Link>
          <Link
            href="/about"
            className="text-foreground hover:text-primary transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            About
          </Link>
          <Link
            href="/faq"
            className="text-foreground hover:text-primary transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            FAQ
          </Link>
          <Link
            href="/contact"
            className="text-foreground hover:text-primary transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Contact
          </Link>
          <a
            href={leaveReviewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-primary transition-colors text-lg"
            onClick={closeMobileMenu}
          >
            Write a Review
          </a>

          <div className="border-t border-border pt-6 flex flex-col gap-3">
            <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/quote" onClick={closeMobileMenu}>
                Free Estimate
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
