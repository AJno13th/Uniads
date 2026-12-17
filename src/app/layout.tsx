import type { Metadata } from "next";
import { Outfit, Oswald } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  display: "swap",
});

const ogImage = {
  url: "/images/og-uniads.jpg",
  width: 1200,
  height: 630,
  alt: "UNIADS Educational Consulting — Study in the UK",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: {
    default:
      "Apply to University in the UK | UNIADS — Free Application & Student Finance Help",
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "UNIADS helps UK students apply to university, including mature students and applicants without A-Levels. Free course matching, applications, interviews, student finance and childcare grant support at uniads.co.uk.",
  keywords: [
    "UNIADS",
    "uniads",
    "uniads.co.uk",
    "Uniads Educational Consulting",
    "UNIADS Educational Consulting",
    "apply to university UK",
    "how to apply to university",
    "university application help",
    "UCAS application help",
    "study in the UK",
    "UK university application",
    "student finance application support",
    "Student Finance England help",
    "foundation year courses UK",
    "university without A-levels",
    "university without GCSEs",
    "mature student university UK",
    "education consultant UK",
    "education counsellor UK",
    "childcare grant application",
    "British Council certified counsellor",
  ],
  authors: [{ name: siteConfig.legalName, url: siteConfig.domain }],
  creator: siteConfig.name,
  publisher: siteConfig.legalName,
  applicationName: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteConfig.domain,
    siteName: "UNIADS",
    title: "Apply to University in the UK | UNIADS",
    description:
      "Free counselling for UK university applications, student finance, childcare grants and course matching. Book a call with UNIADS.",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "UNIADS | Educational Consulting",
    description:
      "Study in the UK with expert application, finance and course guidance from UNIADS.",
    images: [ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: siteConfig.domain,
  },
  category: "education",
  // HTML-tag verification for Google Search Console (public by design).
  // Override with GOOGLE_SITE_VERIFICATION in Vercel if the code changes.
  verification: {
    google:
      process.env.GOOGLE_SITE_VERIFICATION?.trim() ||
      "00V4YF2llmbRU5Eht6-OmVwkolgj2mxm5kjSHa_UefQ",
  },
};

const organizationLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  "@id": `${siteConfig.domain}/#organization`,
  name: "UNIADS",
  legalName: siteConfig.legalName,
  alternateName: [
    "UNIADS Educational Consulting",
    "Uniads Educational Consulting",
    "uniads",
    "uniads.co.uk",
  ],
  url: siteConfig.domain,
  logo: {
    "@type": "ImageObject",
    url: `${siteConfig.domain}/images/uniads-logo.svg`,
  },
  image: `${siteConfig.domain}/images/og-uniads.jpg`,
  email: siteConfig.email,
  telephone: `+${siteConfig.phone}`,
  sameAs: [
    siteConfig.social.facebook,
    siteConfig.social.instagram,
    siteConfig.social.tiktok,
  ],
  description:
    "UK educational consultancy offering free university application support, student finance guidance, childcare grant support and course matching for home students.",
  slogan: "Free university application and student finance help for UK students",
  areaServed: {
    "@type": "Country",
    name: "United Kingdom",
  },
  knowsAbout: [
    "University admissions",
    "UCAS applications",
    "Student finance",
    "Foundation year courses",
    "Undergraduate study",
    "Postgraduate study",
    "Mature student admissions",
    "University without A-Levels",
    "Childcare grant",
  ],
  knowsLanguage: [
    "en",
    "pl",
    "ro",
    "ur",
    "bn",
    "ar",
    "pt",
    "es",
    "so",
    "hi",
    "fr",
    "tr",
    "sq",
    "ps",
  ],
  founder: {
    "@type": "Person",
    name: siteConfig.credential.holder,
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: `+${siteConfig.phone}`,
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: [
        "English",
        "Polish",
        "Romanian",
        "Urdu",
        "Bengali",
        "Arabic",
        "Portuguese",
        "Spanish",
        "Somali",
        "Hindi",
        "French",
        "Turkish",
        "Albanian",
        "Pashto",
      ],
    },
  ],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.domain}/#website`,
  name: "UNIADS",
  alternateName: ["UNIADS Educational Consulting", "uniads.co.uk"],
  url: siteConfig.domain,
  publisher: { "@id": `${siteConfig.domain}/#organization` },
  inLanguage: "en-GB",
  potentialAction: {
    "@type": "SearchAction",
    target: `${siteConfig.domain}/help?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-GB" className={`${outfit.variable} ${oswald.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        {children}
      </body>
    </html>
  );
}
