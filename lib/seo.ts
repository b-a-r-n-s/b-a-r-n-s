import type { Metadata } from "next";

export const siteUrl = "https://b-a-r-n-s.vercel.app";
export const siteName = "Barnabas Adejo";
export const fullName = "Adejo Barnabas Ojonugwa";
export const homeTitle = "Barnabas Adejo | Engineering, Software & AI";
export const homeDescription = "Portfolio of Adejo Barnabas Ojonugwa, an Electrical and Electronics Engineering undergraduate at FUTA, exploring software, machine learning and automation.";

const image = { url: "/social-preview", width: 1200, height: 630, alt: "Barnabas Adejo — Engineering, Software and AI" };

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const absoluteTitle = path === "/" ? homeTitle : title + " | " + siteName;
  const url = new URL(path, siteUrl).href;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website", siteName, locale: "en_NG",
      title: absoluteTitle, description, url,
      images: [image],
    },
    twitter: {
      card: "summary_large_image", title: absoluteTitle, description,
      images: [image.url],
    },
  };
}
