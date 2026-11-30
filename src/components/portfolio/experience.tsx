import { roles } from "@/content/portfolio";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 border-t border-stone-200 px-5 py-20 sm:px-8 dark:border-stone-800">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          id="experience-title"
          index="01"
          eyebrow="Experience"
          title="Production first, then the prototype."
          lede="Qualtech Edge is the current seat: AI Lead of a team of five, and architect of IRIS in production for banks and NBFCs. TCS is where the production LLM, retrieval, and release work happened."
        />

        <ol className="mt-12 space-y-6">
          {roles.map((role) => (
            <li key={`${role.org}-${role.dates}`}>
              <article className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-[#14161a]">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-xl font-semibold tracking-tight text-stone-950 dark:text-stone-50">
                        {role.title}
                      </h3>
                      {role.current ? (
                        <Badge className="bg-amber-100 text-amber-950 hover:bg-amber-100 dark:bg-amber-300/15 dark:text-amber-100">
                          Current
                        </Badge>
                      ) : null}
                    </div>
                    <p className="mt-1 text-base text-stone-700 dark:text-stone-300">
                      {role.org}
                      {role.place ? ` · ${role.place}` : ""}
                    </p>
                  </div>
                  <p className="font-mono text-sm text-stone-500 dark:text-stone-400">{role.dates}</p>
                </div>
                <p className="mt-4 max-w-3xl text-stone-600 dark:text-stone-400">{role.summary}</p>
                <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-stone-800 dark:text-stone-200">
                  {role.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-700 dark:bg-amber-300" aria-hidden />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
