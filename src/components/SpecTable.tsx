import type { SpecGroup } from "./ProductDetail";

/**
 * Specification table that never scrolls sideways:
 * - phones / small tablets: multi-model tables become one card per model,
 *   two-column tables become a stacked label / value list;
 * - md and up: a regular table that wraps its text to fit the screen.
 */
export default function SpecTable({ spec }: { spec: SpecGroup }) {
  const { columns, rows } = spec;
  const multi = (columns?.length ?? 0) > 2;
  // Wider tables (5+ columns) only switch to the table layout on large screens.
  const wide = (columns?.length ?? 0) > 5;
  const cardsCls = wide ? "lg:hidden" : "md:hidden";
  const tableCls = wide ? "hidden lg:block" : "hidden md:block";

  return (
    <>
      <div className={`space-y-4 ${cardsCls}`}>
        {multi ? (
          columns!.slice(1).map((model, m) => (
            <div key={model + m} className="overflow-hidden rounded-2xl border border-navy-900/10 shadow-sm">
              <p className="bg-navy-900 px-4 py-3 font-display text-xl font-extrabold uppercase text-white">{model}</p>
              <List pairs={rows.map((r) => [r[0], r[m + 1]])} />
            </div>
          ))
        ) : (
          <div className="overflow-hidden rounded-2xl border border-navy-900/10 shadow-sm">
            <List pairs={rows.map((r) => [r[0], r.slice(1).join(" ")])} />
          </div>
        )}
      </div>

      <div className={`overflow-hidden rounded-2xl border border-navy-900/10 shadow-sm ${tableCls}`}>
        <table className="w-full text-left text-sm">
          {columns && (
            <thead className="bg-navy-900 text-xs uppercase tracking-wider text-white">
              <tr>
                {columns.map((c, i) => (
                  <th key={c + i} className="break-words px-3 py-3.5 lg:px-5">{c}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody className="divide-y divide-navy-900/5">
            {rows.map((r, ri) => (
              <tr key={ri} className="transition even:bg-sand/60 hover:bg-brand/10">
                {r.map((cell, ci) => (
                  <td key={ci} className={`break-words px-3 py-3 lg:px-5 ${ci === 0 ? "font-bold text-navy-900" : "text-slate-700"}`}>{cell || "—"}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function List({ pairs }: { pairs: string[][] }) {
  return (
    <dl className="divide-y divide-navy-900/5 text-sm">
      {pairs.map(([label, value], i) => (
        <div key={label + i} className="grid grid-cols-2 gap-3 px-4 py-3 even:bg-sand/60">
          <dt className="min-w-0 break-words font-bold text-navy-900">{label}</dt>
          <dd className="min-w-0 break-words text-slate-700">{value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}
