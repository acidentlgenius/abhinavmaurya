type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: string;
  lede?: string;
  id?: string;
};

export function SectionHeading({ index, eyebrow, title, lede, id }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber-800 dark:text-amber-300">
        {index} · {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 text-3xl font-semibold tracking-tight text-stone-950 sm:text-4xl dark:text-stone-50"
      >
        {title}
      </h2>
      {lede ? (
        <p className="mt-4 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
          {lede}
        </p>
      ) : null}
    </div>
  );
}
