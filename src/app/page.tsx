import { Contact } from "@/components/portfolio/contact";
import { Experience } from "@/components/portfolio/experience";
import { Header } from "@/components/portfolio/header";
import { Hero } from "@/components/portfolio/hero";
import { Projects } from "@/components/portfolio/projects";
import { Research } from "@/components/portfolio/research";
import { Skills } from "@/components/portfolio/skills";
import { site } from "@/content/portfolio";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: "AI Lead",
  url: site.url,
  email: site.email,
  telephone: site.phoneTel,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Noida",
    addressCountry: "IN",
  },
  sameAs: [site.linkedin, site.github, site.orcid],
  worksFor: {
    "@type": "Organization",
    name: "Qualtech Edge",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Rajkiya Engineering College Sonbhadra",
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f6f4ef] text-stone-900 dark:bg-[#0e0f12] dark:text-stone-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-stone-950"
      >
        Skip to content
      </a>
      <Header />
      <main id="content">
        <Hero />
        <Experience />
        <Projects />
        <Skills />
        <Research />
        <Contact />
      </main>
    </div>
  );
}
