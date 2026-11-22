import Link from "next/link";

import { Button } from "@/components/ui/button";
import { landingContent } from "@/lib/content";

export function FinalCta() {
  const { cta } = landingContent;

  return (
    <section className="bg-[#0073FF] px-6 py-14 text-black sm:py-16">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <p className="max-w-2xl text-xl font-medium leading-relaxed">
          {cta.sentence}
        </p>
        <Button
          asChild
          variant="ghost"
          className="h-10 shrink-0 bg-white px-5 text-sm text-black transition-colors duration-150 hover:border-black hover:bg-white hover:text-black active:not-aria-[haspopup]:translate-y-0 focus-visible:border-white focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0073FF]"
        >
          <Link href="/welcome?tab=signup">{cta.action}</Link>
        </Button>
      </div>
    </section>
  );
}
