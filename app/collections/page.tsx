import Header from "@/components/header"
import Footer from "@/components/footer"
import CollectionsPageContent from "@/components/collections-page-content"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Collections | Maison Elegance - Haute Couture de Luxe",
  description:
    "Explorez nos collections complètes de haute couture: Robes, Accessoires, Vêtements sur Mesure et Éditions Limitées exclusives avec filtres de prix et recherche.",
  keywords: ["collections", "haute couture", "robes", "accessoires", "vêtements de designer", "mode de luxe"],
  openGraph: {
    title: "Collections | Maison Elegance",
    description: "Découvrez nos collections exclusives de haute couture",
    type: "website",
  },
}

export default function CollectionsPage() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <CollectionsPageContent />
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Collections Maison Elegance",
            description: "Nos collections complètes de haute couture",
            url: "https://maisonelegance.com/collections",
          }),
        }}
      />
    </main>
  )
}
