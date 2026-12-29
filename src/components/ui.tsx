import type { ReactNode } from "react";

export const linkClass = "inline-flex min-h-11 items-center font-semibold text-sea underline underline-offset-4 hover:text-ink";
export const buttonClass = "inline-flex min-h-11 items-center justify-center rounded bg-sea px-5 font-semibold text-white hover:bg-ink cursor-pointer disabled:cursor-not-allowed disabled:bg-mist disabled:text-soft";
export const fieldClass = "min-h-12 rounded border border-soft bg-white px-3 text-base";
export const choiceClass = (active: boolean) =>
  `min-h-12 rounded border px-4 text-left font-semibold cursor-pointer ${active ? "border-sea bg-sea text-white" : "border-line bg-white hover:border-soft"}`;

export function PageHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="pb-2">
      <h1 className="text-4xl font-bold leading-tight tracking-tight md:text-5xl">{title}</h1>
      {children && <div className="mt-4 max-w-2xl space-y-2 text-lg text-soft">{children}</div>}
    </header>
  );
}

export function Block({ id, title, intro, children }: { id?: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h2>
      {intro && <p className="mt-2 max-w-2xl text-lg text-soft">{intro}</p>}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function Table({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <table className="w-full max-w-4xl border-collapse text-left text-sm sm:text-base">
      <thead><tr className="border-b border-soft align-bottom">{head.map((h) => <th key={h} scope="col" className="py-3 pr-3 font-bold sm:pr-6">{h}</th>)}</tr></thead>
      <tbody>
        {rows.map(([first, ...rest]) => (
          <tr key={first} className="border-b border-line align-top">
            <th scope="row" className="py-3 pr-3 font-semibold sm:pr-6">{first}</th>
            {rest.map((cell, i) => <td key={i} className="py-3 pr-3 sm:pr-6">{cell}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Label on the left, facts on the right, one rule per row. */
export function Facts({ rows }: { rows: [label: string, value: ReactNode][] }) {
  return (
    <dl className="border-t border-line">
      {rows.map(([label, value]) => (
        <div key={label} className="grid gap-1 border-b border-line py-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
          <dt className="font-bold">{label}</dt>
          <dd className="max-w-2xl leading-relaxed">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
