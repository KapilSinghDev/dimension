import { landingContent } from "@/lib/content";

export function WeekTimeline() {
  const { week } = landingContent;

  return (
    <section
      id={week.id}
      className="border-y border-black/10 bg-white px-6 py-16 sm:py-20"
    >
      <div className="mx-auto grid w-full max-w-5xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black/60">
            <span className="h-1.5 w-1.5 rounded-full bg-[#0073FF]" aria-hidden="true" />
            {week.eyebrow}
          </p>
          <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
            {week.title}
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-black/60">
            {week.description}
          </p>
        </div>
        <ol className="divide-y divide-black/10">
          {week.days.map((item, index) => (
            <li
              key={item.day}
              className="grid grid-cols-[3.5rem_1fr] gap-4 py-4 first:pt-0 last:pb-0 sm:grid-cols-[4.5rem_1fr]"
            >
              <span className="font-mono text-sm text-black/60">
                {item.day}
              </span>
              <span className="text-sm leading-relaxed">{item.action}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
