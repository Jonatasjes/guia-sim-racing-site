import { Armchair, Boxes, Cable, Car, CircleGauge, Footprints, Grip, Hand, LifeBuoy, Monitor, type LucideIcon, type LucideProps } from "lucide-react";

import type { ProductType } from "@/types/product";

const ICONS: Record<ProductType, LucideIcon> = {
  WheelBase: CircleGauge,
  SteeringWheel: LifeBuoy,
  Pedal: Footprints,
  Shifter: Grip,
  Handbrake: Hand,
  Cockpit: Car,
  Seat: Armchair,
  MonitorStand: Monitor,
  Kit: Boxes,
  Accessory: Cable,
};

/** Ícone da categoria do produto. */
export function CategoryIcon({ type, ...props }: LucideProps & { type: ProductType }) {
  const Icon = ICONS[type];
  return <Icon aria-hidden strokeWidth={1.6} {...props} />;
}
