import { Boxes, Cable, CircleGauge, Footprints, Grip, Hand, LifeBuoy, type LucideIcon, type LucideProps } from "lucide-react";

import type { ProductType } from "@/types/product";

const ICONS: Record<ProductType, LucideIcon> = {
  WheelBase: CircleGauge,
  SteeringWheel: LifeBuoy,
  Pedal: Footprints,
  Shifter: Grip,
  Handbrake: Hand,
  Kit: Boxes,
  Accessory: Cable,
};

/** Ícone da categoria do produto. */
export function CategoryIcon({ type, ...props }: LucideProps & { type: ProductType }) {
  const Icon = ICONS[type];
  return <Icon aria-hidden strokeWidth={1.6} {...props} />;
}
