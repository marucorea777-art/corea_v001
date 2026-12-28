import type { ReactNode } from "react";

/** Shared pieces of the station-sign look. */
export const linkClass = "inline-flex min-h-11 items-center font-bold underline decoration-2 underline-offset-4 hover:bg-signal";
export const buttonClass = "inline-flex min-h-11 items-center justify-center bg-ink px-5 font-bold text-white hover:bg-soft cursor-pointer disabled:cursor-not-allowed disabled:bg-mist disabled:text-soft";
export const fieldClass = "min-h-12 border-2 border-ink bg-white px-3 text-base";
export const choiceClass = (active: boolean) =>
  `min-h-12 border-2 border-ink px-4 text-left font-bold cursor-pointer ${active ? "bg-ink text-white" : "bg-white hover:bg-signal"}`;

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="border-b-4 border-ink pb-8">
      <h1 className="text-4xl font-black leading-tight md:text-6xl">{title}</h1>
      {children && <div className="mt-4 max-w-2xl space-y-2 text-lg text-soft">{children}</div>}
    </header>
  );
}

export function Block({ id, title, intro, children }: { id?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-black md:text-4xl">{title}</h2>
      {intro && <p className="mt-2 max-w-2xl text-lg text-soft">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

/** Label on the left, facts on the right, one rule per row. */
export function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="border-t-2 border-ink">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 border-b border-line py-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
          <dt className="font-bold">{label}</dt>
          <dd className="max-w-2xl leading-relaxed">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
