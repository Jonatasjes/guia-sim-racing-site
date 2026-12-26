"use client";

import Link from "next/link";
import { Fragment, useState } from "react";

import { Checkbox } from "@/components/atoms";
import { Section } from "@/components/molecules";
import { routes } from "@/lib/routes";
import type { ComparedProduct, ComparisonGroup } from "@/types/comparison";

/** Com mais produtos que isto, a tabela rola para o lado também em telas largas. */
const MAX_FITTING = 4;

type ComparisonTableProps = { id: string; products: ComparedProduct[]; groups: ComparisonGroup[] };

/** Características dos produtos lado a lado, com a opção de ver só o que muda entre eles. */
export function ComparisonTable({ id, products, groups }: ComparisonTableProps) {
  const [onlyDifferent, setOnlyDifferent] = useState(false);
  const rows = groups.flatMap((group) => group.rows);
  if (rows.length === 0) return null;

  const hasBoth = rows.some((row) => row.isDifferent) && rows.some((row) => !row.isDifferent);
  const visible = groups
    .map((group) => ({ ...group, rows: group.rows.filter((row) => !onlyDifferent || row.isDifferent) }))
    .filter((group) => group.rows.length > 0);
  const fits = products.length <= MAX_FITTING;

  return (
    <Section
      id={id}
      title="Ficha lado a lado"
      action={hasBoth && <Checkbox label="Só as diferenças" checked={onlyDifferent} onChange={() => setOnlyDifferent(!onlyDifferent)} className="shrink-0" />}
    >
      {/* O relative prende os textos de leitor de tela dentro da rolagem. Com overflow, o cabeçalho não gruda no topo da tela: só rola para o lado quando não cabe. */}
      <div className={`relative rounded-xl border border-line bg-surface ${fits ? "max-lg:overflow-x-auto" : "overflow-x-auto"}`}>
        <table className="w-full table-fixed border-separate border-spacing-0 text-left text-sm" style={{ minWidth: products.length > 2 ? `calc(6.5rem + ${products.length} * 8.5rem)` : undefined }}>
          <colgroup>
            <col className="w-26 sm:w-52" />
          </colgroup>
          <thead>
            <tr>
              <td className={`left-0 z-20 rounded-tl-xl border-b border-line bg-surface max-lg:sticky ${fits ? "lg:sticky lg:top-18" : "sticky"}`} />
              {products.map((product) => (
                <th
                  key={product.id}
                  scope="col"
                  className={`border-b border-line bg-surface p-3 align-bottom font-bold last:rounded-tr-xl sm:p-4 ${fits ? "lg:sticky lg:top-18 lg:z-10" : ""}`}
                >
                  <Link href={routes.product(product.slug)} className="hover:text-brand-text hover:underline">
                    {product.name}
                  </Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="[&>tr:last-child>*]:border-b-0 [&>tr:last-child>th]:rounded-bl-xl">
            {visible.map((group) => (
              <Fragment key={group.title}>
                {group.title && (
                  <tr>
                    <th scope="colgroup" colSpan={products.length + 1} className="border-b border-line bg-sub px-3 py-2.5 font-bold sm:px-4">
                      <span className="sticky left-3">{group.title}</span>
                    </th>
                  </tr>
                )}
                {group.rows.map((row) => (
                  <tr key={row.label} className="align-top">
                    <th scope="row" className="sticky left-0 z-10 border-b border-line bg-surface p-3 font-normal text-muted sm:px-4">
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={products[index].id} className="break-words border-b border-line p-3 font-medium sm:px-4">
                        {value ?? (
                          <>
                            <span aria-hidden className="text-muted">
                              –
                            </span>
                            <span className="sr-only">Não informado</span>
                          </>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
