import { siteConfig } from "@/lib/siteConfig";

export default function PersonJsonLd() {
  const portrait = {
    "@type": "ImageObject",
    url: `${siteConfig.url}/my_image.webp`,
    contentUrl: `${siteConfig.url}/my_image.webp`,
    width: 1080,
    height: 1440,
    caption: `${siteConfig.name}, ${siteConfig.jobTitle} based in ${siteConfig.city}`,
  };

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.name,
        alternateName: siteConfig.alternateName,
        jobTitle: siteConfig.jobTitle,
        url: siteConfig.url,
        image: portrait,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressRegion: siteConfig.region,
          addressCountry: siteConfig.countryCode,
        },
        sameAs: siteConfig.sameAs,
      },
      {
        "@type": "WebPage",
        url: siteConfig.url,
        name: `${siteConfig.name} | ${siteConfig.jobTitle} in ${siteConfig.city}`,
        primaryImageOfPage: portrait,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}