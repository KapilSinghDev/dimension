import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import DimensionLogo from "@/assets/Dimension.svg";
import { landingContent } from "@/lib/content";

function ProductPreview() {
  const { hero } = landingContent;

  return (
    <figure
      aria-label={hero.previewLabel}
      className="mt-14 overflow-hidden border border-black/10 bg-white"
    >
      <div className="flex min-h-80">
        <aside className="hidden w-44 shrink-0 border-r border-black/10 p-4 md:block">
          <p className="text-sm font-semibold">{landingContent.brandName}</p>
          <nav
            aria-label={landingContent.accessibility.workspaceNavigation}
            className="mt-8 flex flex-col gap-3"
          >
            {hero.sidebar.map((item, index) => (
              <p
                key={item}
                className={`text-sm ${index === 0 ? "text-black" : "text-black/60"}`}
              >
                {item}
              </p>
            ))}
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/10 px-4 py-3 text-sm">
            <p>
              <span className="text-black/60">{hero.projectLabel}</span>
              <span className="px-2 text-black/60">/</span>
              <span className="font-medium">{hero.projectName}</span>
            </p>
            <p className="text-black/60">{hero.dueLabel}</p>
          </div>
          <div className="border-b border-black/10 px-4 py-4">
            <p className="text-xs text-black/60">{hero.dueLabel}</p>
            <p className="mt-1 text-sm font-medium">{hero.milestoneName}</p>
          </div>
          <div className="px-4 pt-4">
            <p className="mb-2 text-xs font-medium text-black/60">
              {hero.issueListLabel}
            </p>
            <ul className="divide-y divide-black/10">
              {hero.issues.map((issue) => (
                <li
                  key={issue.title}
                  className="flex min-w-0 items-center gap-3 py-3 text-sm"
                >
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-[#0073FF]"
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1 truncate">{issue.title}</span>
                  <span className="hidden shrink-0 text-xs text-black/60 sm:block">
                    {issue.status}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </figure>
  );
}

export function Hero() {
  const { navigation, hero } = landingContent;

  return (
    <>
      <header className="h-14 border-b border-black/10 bg-white">
        <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-between px-6">
          <Link
            href="/"
            aria-label={landingContent.accessibility.homeLink}
            className="rounded-sm text-base font-semibold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073FF]"
          >
            <Image
              src={DimensionLogo}
              alt=""
              width={278}
              height={37}
              className="h-4 w-auto sm:h-5"
            />
          </Link>
          <nav
            aria-label={landingContent.accessibility.primaryNavigation}
            className="hidden items-center gap-6 md:flex"
          >
            {navigation.links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-black/60 transition-colors duration-150 hover:underline hover:decoration-[#0073FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073FF]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Link
              href="/welcome"
              className="rounded-sm text-sm text-black/60 transition-colors duration-150 hover:underline hover:decoration-[#0073FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073FF]"
            >
              {navigation.signIn}
            </Link>
            <Button
              asChild
              variant="ghost"
              className="h-9 bg-[#0073FF] px-3 text-sm text-black transition-colors duration-150 hover:bg-[#0073FF] hover:text-black active:not-aria-[haspopup]:translate-y-0 focus-visible:border-[#0073FF] focus-visible:ring-2 focus-visible:ring-[#0073FF] focus-visible:ring-offset-2"
            >
              <Link href="/welcome?tab=signup">{navigation.startWorkspace}</Link>
            </Button>
          </div>
        </div>
      </header>
      <section className="mx-auto w-full max-w-5xl px-6 pb-24 pt-20">
        <p className="font-mono text-xs uppercase tracking-wider text-black/60">
          {hero.eyebrow}
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
          {hero.title}
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-black/60">
          {hero.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Button
            asChild
            variant="ghost"
            className="h-10 bg-[#0073FF] px-5 text-sm text-black transition-colors duration-150 hover:bg-[#0073FF] hover:text-black active:not-aria-[haspopup]:translate-y-0 focus-visible:border-[#0073FF] focus-visible:ring-2 focus-visible:ring-[#0073FF] focus-visible:ring-offset-2"
          >
            <Link href="/welcome?tab=signup">{hero.primaryAction}</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-10 border-black/20 bg-white px-5 text-sm text-black transition-colors duration-150 hover:border-black hover:bg-white hover:text-black active:not-aria-[haspopup]:translate-y-0 focus-visible:border-[#0073FF] focus-visible:ring-2 focus-visible:ring-[#0073FF] focus-visible:ring-offset-2"
          >
            <Link href="#week">{hero.secondaryAction}</Link>
          </Button>
        </div>
        <ProductPreview />
      </section>
    </>
  );
}
