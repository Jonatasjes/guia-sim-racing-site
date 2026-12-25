"use client";

import { useState } from "react";

import { ProductPhoto } from "@/components/molecules";
import type { ProductType } from "@/types/product";

type ProductGalleryProps = { name: string; productType: ProductType; imageUrls: string[] };

/** Foto grande com as miniaturas embaixo. */
export function ProductGallery({ name, productType, imageUrls }: ProductGalleryProps) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="min-w-0">
      <ProductPhoto
        name={name}
        productType={productType}
        imageUrl={imageUrls[selected] ?? null}
        eager
        sizes="(min-width: 1024px) 720px, 100vw"
        className="aspect-[4/3] rounded-2xl border border-line max-sm:aspect-square"
      />
      {imageUrls.length > 1 && (
        <ul aria-label="Fotos" className="scroll-row mt-3 flex gap-2.5 p-0.5">
          {imageUrls.map((imageUrl, index) => (
            <li key={imageUrl} className="shrink-0 snap-start">
              <button
                type="button"
                aria-label={`Ver foto ${index + 1} de ${imageUrls.length}`}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="block cursor-pointer overflow-hidden rounded-lg border-2 border-line hover:border-strong aria-pressed:border-brand"
              >
                <ProductPhoto name={name} productType={productType} imageUrl={imageUrl} decorative sizes="80px" className="size-20 max-sm:size-16" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
