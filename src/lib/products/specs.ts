import { formatDecimal, formatList } from "@/lib/format";
import type { ApiComponentReference, ApiProductComponent, Spec } from "@/types/product-detail";

import {
  ACCESSORY_TYPE_LABELS,
  CONNECTION_TYPE_LABELS,
  COOLING_LABELS,
  DRIVE_TYPE_LABELS,
  GRIP_LABELS,
  ITEM_TYPE_LABELS,
  MECHANISM_LABELS,
  MOUNT_TYPE_LABELS,
  ORIENTATION_LABELS,
  PADDLE_SENSOR_LABELS,
  PEDAL_COMPOSITION_LABELS,
  SENSOR_LABELS,
  SHAPE_LABELS,
  SHIFTER_SENSOR_LABELS,
  SHIFTER_TYPE_LABELS,
} from "./spec-labels";

// Cada função devolve null quando o dado não foi informado.

const yesNo = (value: boolean | null | undefined) => (value == null ? null : value ? "Sim" : "Não");
const label = <T extends string>(value: T | null | undefined, labels: Record<T, string>) => (value ? labels[value] : null);

export const measure = (value: number | null | undefined, unit: string) => (value == null ? null : `${formatDecimal(value)} ${unit}`);
export const labelList = <T extends string>(values: T[] | null | undefined, labels: Record<T, string>) =>
  values?.length ? formatList(values.map((value) => labels[value])) : null;

type SpecRow = [label: string, value: string | null | undefined];

/** Fica só com o que foi informado: uma ficha cheia de "não informado" atrapalha mais do que ajuda. */
export const toSpecs = (items: SpecRow[]): Spec[] =>
  items.flatMap(([name, value]) => (value ? [{ label: name, value }] : []));

export const partName = (part: Pick<ApiComponentReference, "brand" | "model">) => [part.brand, part.model].filter(Boolean).join(" ");

/** Ficha técnica de uma peça, com o que não foi informado. Peças do mesmo tipo têm sempre as mesmas linhas. */
export function partSpecRows({ wheelBase: w, steeringWheel: s, pedal: p, shifter: sh, handbrake: h, accessory: a, ...part }: ApiProductComponent): SpecRow[] {
  return [
    ...(w
      ? ([
          ["Acionamento", label(w.driveType, DRIVE_TYPE_LABELS)],
          ["Torque de pico", measure(w.peakTorqueNm, "Nm")],
          ["Torque contínuo", measure(w.holdingTorqueNm, "Nm")],
          ["Rotação máxima", measure(w.maxRotationDeg, "graus")],
          ["Engate rápido", w.quickReleaseStandard],
          ["Volante integrado", yesNo(w.integratedSteeringWheel)],
          ["Fonte inclusa", yesNo(w.powerSupplyIncluded)],
          ["Refrigeração", label(w.cooling, COOLING_LABELS)],
          ["Fixação", labelList(w.mountTypes, MOUNT_TYPE_LABELS)],
          ["Tela", yesNo(w.hasDisplay)],
        ] as SpecRow[])
      : []),
    ...(s
      ? ([
          ["Item", label(s.itemType, ITEM_TYPE_LABELS)],
          ["Formato", label(s.shape, SHAPE_LABELS)],
          ["Empunhadura", label(s.gripMaterial, GRIP_LABELS)],
          ["Diâmetro", measure(s.diameterMm, "mm")],
          ["Botões", s.buttonCount?.toString()],
          ["Encoders", s.encoderCount?.toString()],
          ["Seletores multiposição", s.multiPositionSwitchCount?.toString()],
          ["Funky switch", yesNo(s.hasFunkySwitch)],
          ["Borboletas de câmbio", yesNo(s.hasShiftPaddles)],
          ["Sensor das borboletas", label(s.shiftPaddleSensor, PADDLE_SENSOR_LABELS)],
          ["Borboletas de embreagem", yesNo(s.hasClutchPaddles)],
          ["Tela", yesNo(s.hasDisplay)],
          ["Luzes de RPM", yesNo(s.hasRevLights)],
          ["Engate rápido", s.quickReleaseStandard],
        ] as SpecRow[])
      : []),
    ...(p
      ? ([
          ["Pedais", label(p.composition, PEDAL_COMPOSITION_LABELS)],
          ["Sensor do acelerador", label(p.throttleSensor, SENSOR_LABELS)],
          ["Sensor do freio", label(p.brakeSensor, SENSOR_LABELS)],
          ["Sensor da embreagem", label(p.clutchSensor, SENSOR_LABELS)],
          ["Força máxima do freio", measure(p.brakeMaxForceKg, "kg")],
          ["Célula de carga", measure(p.loadCellCapacityKg, "kg")],
          ["Curso ajustável", yesNo(p.adjustableTravel)],
          ["Rigidez ajustável", yesNo(p.adjustableStiffness)],
          ["Vibração", yesNo(p.hasVibration)],
          ["Pode ser invertido", yesNo(p.invertible)],
          ["Placa base", yesNo(p.hasBasePlate)],
        ] as SpecRow[])
      : []),
    ...(sh
      ? ([
          ["Tipo", label(sh.shifterType, SHIFTER_TYPE_LABELS)],
          ["Marchas (H)", sh.hPatternGears],
          ["Sensor", label(sh.sensorType, SHIFTER_SENSOR_LABELS)],
          ["Mecanismo", label(sh.mechanism, MECHANISM_LABELS)],
          ["Mesma unidade que", sh.combinedWith && partName(sh.combinedWith)],
        ] as SpecRow[])
      : []),
    ...(h
      ? ([
          ["Sensor", label(h.sensorType, SENSOR_LABELS)],
          ["Orientação", label(h.orientation, ORIENTATION_LABELS)],
          ["Força máxima", measure(h.maxForceKg, "kg")],
          ["Tensão ajustável", yesNo(h.adjustableTension)],
          ["Mesma unidade que", h.combinedWith && partName(h.combinedWith)],
        ] as SpecRow[])
      : []),
    ["Tipo de acessório", label(a?.accessoryType, ACCESSORY_TYPE_LABELS)],
    ["Conexão", labelList(part.connections, CONNECTION_TYPE_LABELS)],
    ["Peso", measure(part.weightKg, "kg")],
  ];
}

/** Ficha técnica de uma peça, só com o que foi informado. */
export const partSpecs = (part: ApiProductComponent): Spec[] => toSpecs(partSpecRows(part));
