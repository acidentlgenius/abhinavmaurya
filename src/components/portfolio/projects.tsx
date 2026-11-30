import { ArrowUpRight } from "lucide-react";
import { featuredProjects, otherProjects, type Project } from "@/content/portfolio";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/portfolio/section-heading";

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#14161a]">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
          {project.name}
        </h3>
        <Badge variant="outline" className="border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-300">
          {project.kind}
        </Badge>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">{project.summary}</p>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-stone-800 dark:text-stone-200">
        {project.points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="mt-2 size-1 shrink-0 rounded-full bg-stone-400" aria-hidden />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <li key={item}>
            <Badge variant="secondary" className="bg-stone-100 font-normal text-stone-700 dark:bg-stone-800 dark:text-stone-200">
              {item}
            </Badge>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-4 pt-6">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-sm font-medium text-stone-950 underline decoration-amber-700/60 underline-offset-4 hover:decoration-amber-700 dark:text-stone-50"
          >
            {link.label}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </a>
        ))}
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 border-t border-stone-200 bg-white px-5 py-20 sm:px-8 dark:border-stone-800 dark:bg-[#101114]">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="projects-title"
          index="02"
          eyebrow="Projects"
          title="Shipped work you can open."
          lede="ultimateSD is live. LoanAgent and Prompt Architect are public agent systems. Traffic Vision is a prototype of a retraining loop, labeled as such."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>

        <h3 className="mt-16 text-lg font-semibold tracking-tight text-stone-950 dark:text-stone-50">
          Also public
        </h3>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          {otherProjects.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
