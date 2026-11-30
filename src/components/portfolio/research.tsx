import { ArrowUpRight } from "lucide-react";
import { earlierNotes, education, publication, site } from "@/content/portfolio";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function Research() {
  return (
    <section id="research" aria-labelledby="research-title" className="scroll-mt-24 border-t border-stone-200 bg-white px-5 py-20 sm:px-8 dark:border-stone-800 dark:bg-[#101114]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="research-title"
          index="04"
          eyebrow="Research and education"
          title="A first-author Springer paper, then the degree behind it."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-5">
          <article className="rounded-2xl border border-stone-200 bg-[#f6f4ef] p-6 sm:p-8 lg:col-span-3 dark:border-stone-800 dark:bg-[#14161a]">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-amber-800 dark:text-amber-300">
              Publication · 2023
            </p>
            <h3 className="mt-3 text-2xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              {publication.title}
            </h3>
            <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">{publication.authors}</p>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
              {publication.venue}. {publication.details}
            </p>
            <p className="mt-5 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
              {publication.summary}
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
              <a
                href={publication.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone-950 underline decoration-amber-700/60 underline-offset-4 dark:text-stone-50"
              >
                DOI {publication.doi}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
              <a
                href={site.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone-950 underline decoration-stone-400 underline-offset-4 dark:text-stone-50"
              >
                ORCID
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </div>
          </article>

          <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-2 dark:border-stone-800 dark:bg-[#14161a]">
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">
              Education
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
              {education.degree}
            </h3>
            <p className="mt-2 text-stone-700 dark:text-stone-300">{education.school}</p>
            <p className="mt-1 text-sm text-stone-500 dark:text-stone-400">
              {education.dates} · {education.place}
            </p>
            <p className="mt-6 font-mono text-sm text-stone-950 dark:text-stone-50">CGPA {education.cgpa}</p>
            <div className="mt-8 border-t border-stone-200 pt-6 dark:border-stone-800">
              <p className="text-sm font-medium text-stone-950 dark:text-stone-50">Earlier</p>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {earlierNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
