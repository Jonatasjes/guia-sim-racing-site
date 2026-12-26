import type { Platform, PlatformFamily, ProductType, TargetLevel } from "@/types/product";

// Rótulos em português dos enums da API.

/** Nome das categorias, na ordem em que aparecem no site. */
export const CATEGORY_LABELS: Record<ProductType, string> = {
  WheelBase: "Bases",
  SteeringWheel: "Volantes",
  Pedal: "Pedais",
  Shifter: "Câmbios",
  Handbrake: "Freios de mão",
  Cockpit: "Cockpits",
  Seat: "Bancos",
  MonitorStand: "Suportes de monitor",
  Kit: "Kits",
  Accessory: "Acessórios",
};

/** Nome de um produto da categoria. */
export const CATEGORY_SINGULAR: Record<ProductType, string> = {
  WheelBase: "Base",
  SteeringWheel: "Volante",
  Pedal: "Pedal",
  Shifter: "Câmbio",
  Handbrake: "Freio de mão",
  Cockpit: "Cockpit",
  Seat: "Banco",
  MonitorStand: "Suporte de monitor",
  Kit: "Kit",
  Accessory: "Acessório",
};

/** Como cada categoria aparece na URL (ex.: `/produtos?tipo=freios-de-mao`). */
export const CATEGORY_SLUGS: Record<ProductType, string> = {
  WheelBase: "bases",
  SteeringWheel: "volantes",
  Pedal: "pedais",
  Shifter: "cambios",
  Handbrake: "freios-de-mao",
  Cockpit: "cockpits",
  Seat: "bancos",
  MonitorStand: "suportes-de-monitor",
  Kit: "kits",
  Accessory: "acessorios",
};

export const CATEGORY_ORDER = Object.keys(CATEGORY_LABELS) as ProductType[];

/** O visitante só precisa saber se é PC, PlayStation ou Xbox; as gerações ficam na página do produto. */
export const PLATFORM_FAMILY: Record<Platform, PlatformFamily> = {
  Pc: "pc",
  Ps3: "playstation",
  Ps4: "playstation",
  Ps5: "playstation",
  XboxOne: "xbox",
  XboxSeries: "xbox",
};

export const PLATFORM_FAMILY_LABELS: Record<PlatformFamily, string> = { pc: "PC", playstation: "PlayStation", xbox: "Xbox" };

export const LEVELS: Record<TargetLevel, { slug: string; label: string; description: string }> = {
  Beginner: { slug: "iniciante", label: "Iniciante", description: "Para o primeiro contato com o sim racing." },
  EntryIntermediate: { slug: "intermediario-de-entrada", label: "Intermediário de entrada", description: "Para quem já corre e quer dar o próximo passo." },
  Intermediate: { slug: "intermediario", label: "Intermediário", description: "Para quem treina com frequência e busca consistência." },
  Advanced: { slug: "avancado", label: "Avançado", description: "Para quem quer mais precisão e ajustes finos." },
  Professional: { slug: "profissional", label: "Profissional", description: "Para quem não abre mão do máximo de desempenho." },
};
