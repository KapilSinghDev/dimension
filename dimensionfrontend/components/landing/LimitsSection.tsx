import { landingContent } from "@/lib/content";

export function LimitsSection() {
  const { limits } = landingContent;

  return (
    <section className="mx-auto grid w-full max-w-5xl gap-8 px-6 py-16 sm:py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
      <div>
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black/60">
          <span className="h-1.5 w-1.5 rounded-full bg-[#0073FF]" aria-hidden="true" />
          {limits.eyebrow}
        </p>
        <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
          {limits.title}
        </h2>
      </div>
      <ul className="divide-y divide-black/10 border-y border-black/10">
        {limits.items.map((item) => (
          <li key={item} className="py-4 text-base leading-relaxed">
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}
