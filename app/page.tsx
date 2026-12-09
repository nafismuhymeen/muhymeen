import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { About } from "@/components/About";
import { Expertise } from "@/components/Expertise";
import { Experience } from "@/components/Experience";
import { Contact } from "@/components/Contact";
import { siteConfig, siteUrl } from "@/data/site";

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: siteConfig.name,
        jobTitle: siteConfig.role,
        url: siteUrl,
        image: `${siteUrl}/opengraph-image.png`,
        sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: siteConfig.country,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: siteConfig.title,
        url: siteUrl,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteUrl}/#person`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <SelectedWork />
      <About />
      <Expertise />
      <Experience />
      <Contact />
    </>
  );
}
