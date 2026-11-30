import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/content/portfolio";
import { Button } from "@/components/ui/button";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24 border-t border-stone-200 px-5 py-20 sm:px-8 dark:border-stone-800">
      <div className="mx-auto max-w-6xl">
        <div className="rounded-3xl bg-stone-950 px-6 py-12 text-stone-50 sm:px-10 sm:py-16 dark:bg-stone-100 dark:text-stone-950">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-300 dark:text-amber-800">
            05 · Contact
          </p>
          <h2 id="contact-title" className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Open to roles. Notice ends {site.noticeEnds}.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-stone-300 sm:text-lg dark:text-stone-700">
            Actively looking. India-based, open to remote. The fit is production LLM agents,
            Document AI, and teams that already run models.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-stone-950 hover:bg-stone-200 dark:bg-stone-950 dark:text-stone-50 dark:hover:bg-stone-800">
              <a href={`mailto:${site.email}?subject=AI%20role`}>
                <Mail className="size-4" />
                {site.email}
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-stone-600 bg-transparent text-stone-50 hover:bg-white/10 hover:text-stone-50 dark:border-stone-400 dark:text-stone-950 dark:hover:bg-stone-950/5">
              <a href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a>
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-amber-400/70 underline-offset-4">
              LinkedIn
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 underline decoration-amber-400/70 underline-offset-4">
              GitHub
              <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
            <span className="text-stone-400 dark:text-stone-600">{site.location}</span>
          </div>
        </div>
        <p className="mt-8 text-sm text-stone-500 dark:text-stone-500">
          © {new Date().getFullYear()} {site.name}. AI Lead at Qualtech Edge.
        </p>
      </div>
    </section>
  );
}
