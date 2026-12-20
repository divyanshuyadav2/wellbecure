import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import SmoothScroll from "@/components/animations/SmoothScroll";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { BackgroundScene } from "@/components/three";
import { COMPANY, INTRO } from "@/data/company";
import "./globals.css";

const sora = Sora({ variable: "--font-sora", subsets: ["latin"], weight: ["400", "600", "700", "800"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: {
    default: `${COMPANY.name} | ${COMPANY.tagline}`,
    template: `%s | ${COMPANY.short} Pharmaceuticals`,
  },
  description: INTRO,
  keywords: ["Wellbecure", "Wellbecure Pharmaceuticals", "pharma company Mumbai", "gastroenterology", "Dopivit", "Tocofre", "Dotex"],
  verification: { google: COMPANY.googleVerification },
  openGraph: {
    type: "website",
    siteName: COMPANY.name,
    title: `${COMPANY.name} | ${COMPANY.tagline}`,
    description: INTRO,
    images: ["/img/logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f9fc",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: COMPANY.name,
  url: COMPANY.url,
  logo: `${COMPANY.url}/img/logo.png`,
  email: COMPANY.email,
  foundingDate: String(COMPANY.founded),
  slogan: COMPANY.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Jai Mumbadevi Chal, Janu Pada, Vaibhav Nagar, Kandivali East",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400101",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-8840985052",
    contactType: "Customer Service",
    areaServed: "IN",
    availableLanguage: ["English", "Hindi", "Marathi"],
  },
  sameAs: [
    "https://www.linkedin.com/company/wellbecure",
    "https://www.instagram.com/wellbecure",
    "https://twitter.com/wellbecure",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-svh flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <a href="#main" className="sr-only z-[60] rounded-lg bg-white px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <SmoothScroll />
        <BackgroundScene />
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
