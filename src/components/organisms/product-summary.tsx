import type { ReactNode } from "react";

import { Heading, Tag } from "@/components/atoms";
import { SpecList } from "@/components/molecules";
import type { ProductDetail } from "@/types/product-detail";

/** Nome, preço e o essencial do produto, ao lado das fotos. */
export function ProductSummary({ product, children }: { product: ProductDetail; children: ReactNode }) {
  return (
    <div className="grid min-w-0 content-start gap-5">
      <div>
        <div className="flex flex-wrap items-center gap-2.5">
          <p className="font-semibold text-muted">{product.brand}</p>
          {product.isDiscontinued && <Tag>Fora de linha</Tag>}
        </div>
        <Heading level={1} className="mt-1 text-balance break-words !text-4xl max-md:!text-3xl">
          {product.name}
        </Heading>
        {product.overview && <p className="mt-3 whitespace-pre-line text-muted">{product.overview}</p>}
      </div>
      {children}
      {product.facts.length > 0 && <SpecList specs={product.facts} />}
    </div>
  );
}
