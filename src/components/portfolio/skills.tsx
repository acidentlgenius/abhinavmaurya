import { skillGroups } from "@/content/portfolio";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 border-t border-stone-200 px-5 py-20 sm:px-8 dark:border-stone-800">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="skills-title"
          index="03"
          eyebrow="Skills"
          title="Only what the work supports."
          lede="LLMs and agents, retrieval, document systems, and the deployment path around them."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-[#14161a]"
            >
              <h3 className="text-base font-semibold text-stone-950 dark:text-stone-50">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-stone-200 px-2.5 py-1 text-sm text-stone-700 dark:border-stone-700 dark:text-stone-200"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
