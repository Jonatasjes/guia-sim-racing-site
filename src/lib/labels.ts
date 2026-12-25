import type { Platform, ProductType, TargetLevel } from "@/types/product";

// Rótulos em português dos enums da API.

/** Nome das categorias, na ordem em que aparecem no site. */
export const CATEGORY_LABELS: Record<ProductType, string> = {
  WheelBase: "Bases",
  SteeringWheel: "Volantes",
  Pedal: "Pedais",
  Shifter: "Câmbios",
  Handbrake: "Freios de mão",
  Kit: "Kits",
  Accessory: "Acessórios",
};

export const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS) as ProductType[];

/** O visitante só precisa saber se é PC, PlayStation ou Xbox; as gerações ficam na página do produto. */
export const PLATFORM_FAMILY: Record<Platform, string> = {
  Pc: "PC",
  Ps3: "PlayStation",
  Ps4: "PlayStation",
  Ps5: "PlayStation",
  XboxOne: "Xbox",
  XboxSeries: "Xbox",
};

export const LEVELS: Record<TargetLevel, { label: string; description: string }> = {
  Beginner: { label: "Iniciante", description: "Para o primeiro contato com o sim racing." },
  EntryIntermediate: { label: "Intermediário de entrada", description: "Para quem já corre e quer dar o próximo passo." },
  Intermediate: { label: "Intermediário", description: "Para quem treina com frequência e busca consistência." },
  Advanced: { label: "Avançado", description: "Para quem quer mais precisão e ajustes finos." },
  Professional: { label: "Profissional", description: "Para quem não abre mão do máximo de desempenho." },
};
