"use client";

import { TriangleAlert } from "lucide-react";
import AudioButton from "./AudioButton";
import { StudyHeading } from "./StudyBlocks";
import { cn } from "@/lib/cn";
import type { GrammarPoint, LanguageConfig } from "@/lib/types";

/**
 * One grammar point: explanation, tables, the trap, then examples you can hear.
 *
 * Rows carrying a `note` are the ones that catch people out, so they get a
 * peach band rather than being buried in an otherwise uniform table.
 */
export default function GrammarView({
  language,
  point,
}: {
  language: LanguageConfig;
  point: GrammarPoint;
}) {
  const { locale } = language;

  return (
    <>
      <div className="mt-10 max-w-[62ch] space-y-4">
        {point.explanation.map((paragraph, index) => (
          <p key={index} className="text-[16px] leading-[1.7] text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>

      {point.tables?.map((table, tableIndex) => (
        <section key={tableIndex} className="mt-10">
          {table.caption && <StudyHeading>{table.caption}</StudyHeading>}
          <div className="overflow-x-auto rounded-[20px] bg-soft p-1.5">
            <table className="w-full border-separate border-spacing-0 text-[15px]">
              <thead>
                <tr>
                  {table.headers.map((header) => (
                    <th
                      key={header}
                      scope="col"
                      className="px-3.5 pt-2.5 pb-3 text-left text-[13px] font-semibold text-muted"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIndex) => (
                  <tr key={rowIndex}>
                    {row.cells.map((cell, cellIndex) => (
                      <td
                        key={cellIndex}
                        lang={cellIndex === 0 ? locale : undefined}
                        className={cn(
                          "px-3.5 py-3 align-top first:rounded-l-[14px] last:rounded-r-[14px]",
                          rowIndex > 0 && !row.note && !table.rows[rowIndex - 1].note && "border-t border-white",
                          row.note ? "bg-peach-100" : "",
                          cellIndex === 0
                            ? "font-display font-bold tracking-[-0.02em] text-ink"
                            : "text-ink-soft"
                        )}
                      >
                        {cell}
                        {row.note && cellIndex === row.cells.length - 1 && (
                          <span className="mt-1 block text-[13px] leading-snug font-medium text-peach-600">
                            {row.note}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}

      {point.trap && (
        <aside className="mt-10 flex gap-3.5 rounded-[24px] bg-peach-100 p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-white text-peach-600">
            <TriangleAlert className="size-[18px]" strokeWidth={2} />
          </span>
          <div className="min-w-0">
            <p className="text-[15px] font-bold text-peach-600">Common trap</p>
            <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{point.trap}</p>
          </div>
        </aside>
      )}

      {point.examples && point.examples.length > 0 && (
        <section aria-labelledby="examples-h" className="mt-12">
          <StudyHeading id="examples-h">Examples</StudyHeading>
          <ul className="space-y-2.5">
            {point.examples.map((example) => (
              <li
                key={example.target}
                className="flex items-center gap-3 rounded-[20px] bg-cream px-5 py-4"
              >
                <span className="min-w-0 flex-1">
                  <span
                    lang={locale}
                    className="block font-display text-[17px] font-bold tracking-[-0.02em]"
                  >
                    {example.target}
                  </span>
                  <span className="mt-0.5 block text-[13px] text-muted">{example.en}</span>
                </span>
                <AudioButton text={example.target} locale={locale} size="sm" tone="white" withSlow />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
