import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Hero } from "@/components/site/sections/Hero";
import { Services } from "@/components/site/sections/Services";
import { BeforeAfter } from "@/components/site/sections/BeforeAfter";
import { WhyChoose } from "@/components/site/sections/WhyChoose";
import { Testimonials } from "@/components/site/sections/Testimonials";
import { BookingForm } from "@/components/site/sections/BookingForm";
import { FAQ } from "@/components/site/sections/FAQ";
import { siteConfig } from "@/lib/site-config";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${siteConfig.name} — Podologia | Pés saudáveis, passos leves` },
      { name: "description", content: siteConfig.description },
      { property: "og:title", content: `${siteConfig.name} — Podologia` },
      { property: "og:description", content: siteConfig.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: `${siteConfig.name} — Podologia`,
          image: "/og-image.jpg",
          telephone: `+${siteConfig.whatsapp.raw}`,
          openingHours: "Mo-Sa 08:00-18:00",
          priceRange: "€€",
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <Services />
      <BeforeAfter />
      <WhyChoose />
      <Testimonials />
      <BookingForm />
      <FAQ />
    </SiteLayout>
  );
}
