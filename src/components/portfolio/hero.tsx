import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/portfolio";
import { Button } from "@/components/ui/button";

const proof = [
  { label: "Now", value: "AI Lead, team of 5" },
  { label: "Experience", value: "~4.5 years" },
  { label: "Research", value: "First author, Springer" },
  { label: "Availability", value: "Remote · India" },
] as const;

export function Hero() {
  return (
    <section id="hero" className="scroll-mt-24 px-5 pb-16 pt-16 sm:px-8 sm:pt-24">
      <div className="mx-auto max-w-6xl">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-full border border-amber-700/30 bg-amber-100 px-3 py-1 text-sm font-medium text-amber-950 hover:bg-amber-200/80 dark:border-amber-300/30 dark:bg-amber-300/10 dark:text-amber-100 dark:hover:bg-amber-300/20"
        >
          <span className="size-1.5 rounded-full bg-amber-700 dark:bg-amber-300" aria-hidden />
          Open to roles · Notice ends {site.noticeEnds}
        </a>

        <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
          {site.location}
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-stone-950 sm:text-6xl dark:text-stone-50">
          {site.name}
        </h1>
        <p className="mt-5 max-w-3xl text-2xl leading-snug font-medium tracking-tight text-stone-800 sm:text-4xl dark:text-stone-100">
          AI Lead building LLM agents and Document AI in production.
        </p>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
          I lead five AI engineers at Qualtech Edge. The work is agents, document intelligence,
          and machine learning that stays up after the demo. Before that, machine learning
          engineer at TCS from 2022 to 2026. About 4.5 years in the field. Based in India, open
          to remote.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button asChild size="lg" className="bg-stone-950 text-stone-50 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-950 dark:hover:bg-white">
            <a href={`mailto:${site.email}?subject=AI%20role`}>
              <Mail className="size-4" />
              Email {site.name.split(" ")[0]}
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-stone-300 bg-transparent dark:border-stone-700">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
          <Button asChild size="lg" variant="ghost" className="justify-start sm:justify-center">
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </div>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-4 dark:border-stone-800 dark:bg-stone-800">
          {proof.map((item) => (
            <div key={item.label} className="bg-[#f6f4ef] px-4 py-4 sm:px-5 sm:py-5 dark:bg-[#14161a]">
              <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
                {item.label}
              </dt>
              <dd className="mt-2 text-sm font-medium text-stone-950 sm:text-base dark:text-stone-50">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
