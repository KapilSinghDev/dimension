import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { landingContent } from "@/lib/content";

function SectionCopy({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="max-w-md">
      <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-black/60">
        <span className="h-1.5 w-1.5 rounded-full bg-[#0073FF]" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">
        {title}
      </h2>
      <p className="mt-4 text-base leading-relaxed text-black/60">
        {description}
      </p>
    </div>
  );
}

function SpeedVisual() {
  const { speed } = landingContent.dimensions;
  return (
    <figure
      aria-label={speed.visualLabel}
      className="w-full border border-black/10 bg-white"
    >
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
        <p className="text-sm font-medium">{speed.paletteTitle}</p>
        <p className="flex items-center gap-1 font-mono text-xs text-black/60">
          <span>{speed.shortcutLabel}:</span>
          {speed.shortcut.map((key) => (
            <kbd
              key={key}
              className="border border-black/20 px-1.5 py-0.5 text-black"
            >
              {key}
            </kbd>
          ))}
        </p>
      </div>
      <div className="border-b border-black/10 p-4">
        <p className="border border-black/10 px-3 py-2 text-sm text-black/60">
          {speed.palettePlaceholder}
        </p>
        <div
          className="mt-2 flex items-center justify-between gap-3 border border-[#0073FF] px-3 py-2 text-sm"
          aria-label={speed.selectionLabel}
        >
          <span>{speed.paletteAction}</span>
          <span className="font-mono text-xs text-black/60">
            {speed.shortcut.join(" ")}
          </span>
        </div>
      </div>
      <div className="grid gap-3 p-4 text-sm sm:grid-cols-2">
        <div>
          <p className="text-xs text-black/60">{speed.projectLabel}</p>
          <p className="mt-1">{speed.projectValue}</p>
        </div>
        <div className="sm:col-span-2">
          <p className="text-xs text-black/60">{speed.issueLabel}</p>
          <p className="mt-1 border-b border-black/10 pb-2">{speed.issueValue}</p>
        </div>
        <p className="pt-1 sm:col-span-2">{speed.saveAction}</p>
      </div>
    </figure>
  );
}

function CostVisual() {
  const { cost } = landingContent.dimensions;
  return (
    <figure
      aria-label={cost.visualLabel}
      className="w-full border border-black/10 bg-white p-3 sm:p-5"
    >
      <Table className="min-w-[34rem]">
        <TableCaption className="caption-top mb-4 text-left text-sm text-black/60">
          {cost.tableCaption}
        </TableCaption>
        <TableHeader>
          <TableRow className="border-black/10 hover:bg-transparent">
            <TableHead className="w-1/3 px-2 text-black/60">
              {cost.itemLabel}
            </TableHead>
            <TableHead className="px-2 text-black">{cost.currentLabel}</TableHead>
            <TableHead className="px-2 text-black">{cost.dimensionLabel}</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {cost.rows.map((row) => (
            <TableRow
              key={row.label}
              className="border-black/10 hover:bg-transparent"
            >
              <TableHead scope="row" className="px-2 text-black">
                {row.label}
              </TableHead>
              <TableCell className="whitespace-normal px-2 text-black">
                {row.current}
              </TableCell>
              <TableCell className="whitespace-normal px-2 text-black">
                {row.dimension}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </figure>
  );
}

function CollaborationVisual() {
  const { collaboration } = landingContent.dimensions;
  return (
    <figure
      aria-label={collaboration.visualLabel}
      className="w-full border border-black/10 bg-white"
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-black/10 px-4 py-3">
        <div>
          <p className="font-mono text-xs text-black/60">{collaboration.issueId}</p>
          <p className="mt-1 text-sm font-medium">{collaboration.issueTitle}</p>
        </div>
        <span className="flex items-center gap-2 text-xs text-black/60">
          <span
            className="h-2 w-2 rounded-full bg-[#0073FF]"
            aria-hidden="true"
          />
          {collaboration.status}
        </span>
      </div>
      <ul className="divide-y divide-black/10 px-4">
        {collaboration.comments.map((comment) => (
          <li key={comment.role} className="flex gap-3 py-4">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-black/20 text-xs font-medium"
            >
              {comment.initials}
            </span>
            <div className="min-w-0">
              <p className="text-xs text-black/60">{comment.role}</p>
              <p className="mt-1 text-sm leading-relaxed">{comment.text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-black/10 px-4 py-3 text-sm">
        <div>
          <p className="text-xs text-black/60">{collaboration.resourceLabel}</p>
          <p className="mt-1 underline decoration-black/20 underline-offset-4">
            {collaboration.resourceName}
          </p>
        </div>
        <div>
          <p className="text-xs text-black/60">{collaboration.milestoneLabel}</p>
          <p className="mt-1">{collaboration.milestoneName}</p>
        </div>
      </div>
    </figure>
  );
}

export function SpeedSection() {
  const { speed } = landingContent.dimensions;
  return (
    <section className="grid items-center gap-10 border-t border-black/10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <SectionCopy {...speed} />
      <SpeedVisual />
    </section>
  );
}

export function CostSection() {
  const { cost } = landingContent.dimensions;
  return (
    <section className="grid items-center gap-10 border-t border-black/10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <div className="md:order-2">
        <SectionCopy {...cost} />
      </div>
      <div className="md:order-1">
        <CostVisual />
      </div>
    </section>
  );
}

export function CollaborationSection() {
  const { collaboration } = landingContent.dimensions;
  return (
    <section className="grid items-center gap-10 border-t border-black/10 py-16 md:grid-cols-2 md:gap-16 md:py-24">
      <SectionCopy {...collaboration} />
      <CollaborationVisual />
    </section>
  );
}
