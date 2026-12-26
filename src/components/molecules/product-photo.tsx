import Image from "next/image";

import { CategoryIcon } from "@/components/atoms";
import { isExternal } from "@/lib/images";
import { CATEGORY_LABELS } from "@/lib/labels";
import type { ProductPhotoData } from "@/types/home";

type ProductPhotoProps = ProductPhotoData & {
  /** Largura que a foto ocupa em cada tela, para o navegador baixar o tamanho certo. */
  sizes: string;
  className?: string;
  /** Esconde a foto dos leitores de tela quando o nome já está escrito ao lado. */
  decorative?: boolean;
  /** Carrega sem esperar a rolagem, para as fotos que já aparecem ao abrir a página. */
  eager?: boolean;
};

/** Foto inteira do produto sobre fundo claro, ou o ícone da categoria quando não há foto. */
export function ProductPhoto({ name, imageUrl, productType, sizes, className = "", decorative = false, eager = false }: ProductPhotoProps) {
  return (
    <div className={`@container-size relative grid place-items-center overflow-hidden bg-photo text-photo-muted ${className}`}>
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={decorative ? "" : name}
          fill
          sizes={sizes}
          loading={eager ? "eager" : "lazy"}
          unoptimized={isExternal(imageUrl)}
          // Margem pelo menor lado: em % ela segue a largura e encolhe a foto nos cards largos.
          // Multiplicar funde o fundo branco da foto com o fundo do card.
          className="object-contain p-[7cqmin] mix-blend-multiply"
        />
      ) : (
        <div className="grid justify-items-center gap-1.5 text-xs">
          <CategoryIcon type={productType} className="size-12" strokeWidth={1.2} />
          <span className="sr-only">Sem foto. </span>
          {CATEGORY_LABELS[productType]}
        </div>
      )}
    </div>
  );
}
