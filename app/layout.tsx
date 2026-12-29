import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import {
  siteUrl,
  siteName,
  fullName,
  homeTitle,
  homeDescription,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata(homeTitle, homeDescription, "/"),
  metadataBase: new URL(siteUrl),
  title: { default: homeTitle, template: "%s | " + siteName },
  applicationName: siteName,
  authors: [{ name: fullName, url: siteUrl }],
  creator: fullName,
  robots: { index: true, follow: true },
  verification: { google: "5A06bDt9UfbtQ5eAJ07r8fvnmqb2I_n2lp2bR6ss_Nk" },
  icons: { icon: "/icon.svg" },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": siteUrl + "/#person",
      name: fullName,
      alternateName: [siteName, "Barnas"],
      url: siteUrl,
      sameAs: [
        "https://github.com/b-a-r-n-s",
        "https://www.linkedin.com/in/adejo-barnzzz",
      ],
      description:
        "Electrical and Electronics Engineering undergraduate with interests in software, machine learning, automation and control.",
    },
    {
      "@type": "WebSite",
      "@id": siteUrl + "/#website",
      url: siteUrl,
      name: siteName,
      description: homeDescription,
      publisher: { "@id": siteUrl + "/#person" },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        <SiteHeader />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
