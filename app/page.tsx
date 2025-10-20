import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LogoMarquee } from "@/components/logo-marquee"
import { Pricing } from "@/components/pricing"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

// ✅ Force static generation for low TTFB
export const dynamic = "force-static"

export default function Page() {
  // Structured data for pricing
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://travaround.com/#pricing",
    name: "Travel Packages",
    description: "Travel package pricing - Budget, Premium, and Luxury packages for all travel needs",
    url: "https://travaround.com/#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "Travel Services",
      description: "Professional travel services with three pricing tiers",
      offers: [
        {
          "@type": "Offer",
          name: "Budget Package",
          price: "299",
          priceCurrency: "USD",
          description: "5-day budget travel package with basic accommodations",
        },
        {
          "@type": "Offer",
          name: "Premium Package",
          price: "699",
          priceCurrency: "USD",
          description: "7-day premium travel package with 4-star accommodations",
        },
        {
          "@type": "Offer",
          name: "Luxury Package",
          price: "2049",
          priceCurrency: "USD",
          description: "10-day luxury travel package with 5-star accommodations",
        },
      ],
    },
  }

  // Structured data for main page
  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://travaround.com/",
    name: "Trav Around | Travel Made Simple, Reliable & Memorable",
    description:
      "From budget backpacking to luxury getaways, Trav Around delivers travel experiences that's fast, consistent, and built to create lasting memories.",
    url: "https://travaround.com/",
    mainEntity: {
      "@type": "Organization",
      name: "Trav Around",
      url: "https://travaround.com",
      sameAs: [
        "https://twitter.com/travaround",
        "https://www.youtube.com/@travaround",
        "https://instagram.com/travaround",
        "https://facebook.com/travaround",
      ],
    },
    hasPart: [
      {
        "@type": "WebPageElement",
        "@id": "https://travaround.com/#pricing",
        name: "Travel Packages",
        url: "https://travaround.com/#pricing",
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-gray-900 bg-white">
        <SiteHeader />
        <Hero />
        <Features />
        <LogoMarquee />
        <Pricing />
        <AppverseFooter />
      </main>

      {/* JSON-LD structured data */}
      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}
