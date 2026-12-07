import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://sanejo.rw"),
  title: { default: "SANEJO Agribusiness | Fresh from Musanze", template: "%s | SANEJO Agribusiness" },
  description: "Fresh tomatoes, cucumbers and bell peppers grown with care in Gakoro, Musanze, Rwanda.",
  openGraph: { title: "SANEJO Agribusiness", description: "Fresh from our greenhouses, all year round.", type: "website", images: ["/opengraph-image"] },
  twitter: { card: "summary_large_image", title: "SANEJO Agribusiness", description: "Fresh from our greenhouses, all year round." },
  alternates: { canonical: "/" },
};
export const viewport: Viewport = { themeColor: "#2E7D32", width: "device-width", initialScale: 1 };
const structuredData = {
  "@context": "https://schema.org", "@graph": [
    { "@type": "Organization", name: "SANEJO Agribusiness Ltd", url: process.env.NEXT_PUBLIC_SITE_URL || "https://sanejo.rw", email: "sanejoagribusiness@gmail.com", telephone: "+250 784 053 502", founder: { "@type": "Person", name: "Jean De Dieu Tuyambaze" } },
    { "@type": "LocalBusiness", name: "SANEJO Agribusiness Ltd", address: { "@type": "PostalAddress", addressLocality: "Gakoro, Musanze", addressRegion: "Northern Province", addressCountry: "RW" }, telephone: "+250 784 053 502", email: "sanejoagribusiness@gmail.com" },
    { "@type": "ItemList", name: "SANEJO produce", itemListElement: ["Tomatoes", "Cucumbers", "Bell peppers"].map((name, index) => ({ "@type": "ListItem", position: index + 1, item: { "@type": "Product", name } })) },
  ],
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} /><Analytics /><SpeedInsights /></body></html>; }
