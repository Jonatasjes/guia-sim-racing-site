import type { ReactNode } from "react";

type HeadingProps = {
  /** 1 para o título da página, 2 para o de uma seção, 3 para o de um card. */
  level: 1 | 2 | 3;
  id?: string;
  className?: string;
  children: ReactNode;
};

const STYLES = {
  1: "text-5xl font-extrabold leading-[1.06] tracking-[-0.045em] max-md:text-4xl",
  2: "text-3xl font-bold leading-tight tracking-[-0.035em] max-sm:text-2xl",
  3: "text-lg font-bold leading-snug tracking-[-0.02em] max-sm:text-base",
};

export function Heading({ level, id, className = "", children }: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag id={id} className={`${STYLES[level]} ${className}`}>
      {children}
    </Tag>
  );
}
