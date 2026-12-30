import type { Metadata } from "next";
import Link from "next/link";

import { ButtonLink } from "@/components/atoms";
import { TextSection } from "@/components/molecules";
import { PageTemplate } from "@/components/templates";
import { CONTACT_EMAIL } from "@/lib/contact";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Sobre",
  description: "O Guia Sim Racing reúne ficha técnica, compatibilidade, preços e reviews para ajudar você a escolher seu equipamento.",
  alternates: { canonical: routes.about },
};

export default function AboutPage() {
  return (
    <PageTemplate title="Sobre o Guia Sim Racing" summary="Somos apaixonados por sim racing e queremos deixar mais fácil a escolha do seu equipamento.">
      <TextSection title="Por que o site existe">
        <p>
          Quem começa no sim racing logo descobre que escolher o equipamento é difícil. São muitas marcas, bases, volantes, pedais e
          cockpits, e nem tudo funciona junto. As informações ficam espalhadas entre lojas, fabricantes, vídeos e fóruns.
        </p>
        <p>O Guia Sim Racing junta tudo num lugar só, de forma prática e direto ao ponto, para você comprar sabendo o que está levando.</p>
      </TextSection>

      <TextSection title="O que você encontra aqui">
        <ul>
          <li>
            <Link href={routes.products}>Produtos</Link>: a ficha técnica de cada equipamento e onde comprar.
          </li>
          <li>
            <Link href={routes.setups}>Setups prontos</Link>: conjuntos completos por orçamento e plataforma, com o total atualizado.
          </li>
          <li>
            <Link href={routes.compatibility}>Compatibilidade</Link>: o que funciona com o equipamento que você já tem.
          </li>
          <li>
            <Link href={routes.comparisons}>Comparações</Link>: produtos parecidos lado a lado, com as diferenças que importam.
          </li>
          <li>
            <Link href={routes.reviews}>Reviews</Link>: nossa opinião sobre os equipamentos, em texto e vídeo.
          </li>
        </ul>
      </TextSection>

      <TextSection title="Como cuidamos dos preços">
        <p>
          Mostramos o preço de cada loja e quando ele foi visto. Preços e estoque mudam a qualquer momento, então confira sempre o valor
          final na loja antes de comprar. Nós não vendemos os produtos: a compra, a entrega e a garantia são com a loja.
        </p>
      </TextSection>

      <TextSection title="Como o site se mantém">
        <p>
          Alguns links para as lojas são de afiliado. Se você comprar por eles, podemos receber uma comissão, sem custo extra para você. A
          comissão não muda a ordem dos preços: o menor preço atual aparece primeiro, com ou sem link de afiliado.
        </p>
      </TextSection>

      {CONTACT_EMAIL && (
        <TextSection title="Fale com a gente">
          <p>
            Achou uma informação errada ou quer sugerir um produto? Escreva para <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </TextSection>
      )}

      <div className="flex flex-wrap gap-3">
        <ButtonLink href={routes.products}>Ver os produtos</ButtonLink>
        <ButtonLink href={routes.compatibility} variant="secondary">
          Testar compatibilidade
        </ButtonLink>
      </div>
    </PageTemplate>
  );
}
