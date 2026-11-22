import Image from "next/image";
import Link from "next/link";

import DimensionDarkLogo from "@/assets/Dimension dark version.svg";
import { landingContent } from "@/lib/content";

export function LandingFooter() {
  const { footer } = landingContent;

  return (
    <footer className="border-t border-white bg-black text-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-5 px-6 py-6 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="w-fit rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073FF]"
          aria-label={landingContent.accessibility.homeLink}
        >
          <Image
            src={DimensionDarkLogo}
            alt=""
            width={226}
            height={33}
            className="h-6 w-auto"
          />
        </Link>
        <nav
          aria-label={landingContent.accessibility.footerNavigation}
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {footer.links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white transition-colors duration-150 hover:underline hover:decoration-[#0073FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0073FF]"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <p className="text-sm text-white">
          &copy; {new Date().getFullYear()} {footer.copyright}
        </p>
      </div>
    </footer>
  );
}
