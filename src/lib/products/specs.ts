import { formatDecimal, formatList } from "@/lib/format";
import type { ApiComponentReference, ApiProductComponent, Spec } from "@/types/product-detail";

import {
  ACCESSORY_TYPE_LABELS,
  COCKPIT_TYPE_LABELS,
  CONNECTION_TYPE_LABELS,
  COOLING_LABELS,
  DRIVE_TYPE_LABELS,
  FRAME_MATERIAL_LABELS,
  GRIP_LABELS,
  ITEM_TYPE_LABELS,
  MECHANISM_LABELS,
  MONITOR_MOUNT_STYLE_LABELS,
  MOUNT_TYPE_LABELS,
  ORIENTATION_LABELS,
  PADDLE_SENSOR_LABELS,
  PEDAL_COMPOSITION_LABELS,
  SEAT_TYPE_LABELS,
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
/** Comprimento x largura x altura em cm; sem as três medidas, não aparece. */
const dimensions = (length?: number | null, width?: number | null, height?: number | null) =>
  length != null && width != null && height != null
    ? `${formatDecimal(length)} x ${formatDecimal(width)} x ${formatDecimal(height)} cm`
    : null;

export function partSpecRows({
  wheelBase: w,
  steeringWheel: s,
  pedal: p,
  shifter: sh,
  handbrake: h,
  accessory: a,
  cockpit: c,
  seat: st,
  monitorStand: m,
  ...part
}: ApiProductComponent): SpecRow[] {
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
    ...(c
      ? ([
          ["Tipo", label(c.cockpitType, COCKPIT_TYPE_LABELS)],
          ["Dobrável", yesNo(c.foldable)],
          ["Material da estrutura", label(c.frameMaterial, FRAME_MATERIAL_LABELS)],
          ["Perfil de alumínio", c.profileSize],
          ["Torque máximo da base", measure(c.maxTorqueNm, "Nm")],
          ["Fixação da base", labelList(c.wheelBaseMounts, MOUNT_TYPE_LABELS)],
          ["Banco incluso", yesNo(c.seatIncluded)],
          ["Tipo de banco", label(c.seatType, SEAT_TYPE_LABELS)],
          ["Suporte de câmbio", yesNo(c.includesShifterMount)],
          ["Suporte de monitor", yesNo(c.includesMonitorMount)],
          ["Peso máximo do piloto", measure(c.maxUserWeightKg, "kg")],
          ["Dimensões (C x L x A)", dimensions(c.lengthCm, c.widthCm, c.heightCm)],
        ] as SpecRow[])
      : []),
    ...(st
      ? ([
          ["Tipo", label(st.seatType, SEAT_TYPE_LABELS)],
          ["Revestimento", st.coverMaterial],
          ["Concha", st.shellMaterial],
          ["Fixação", labelList(st.mountTypes, MOUNT_TYPE_LABELS)],
          ["Trilhos inclusos", yesNo(st.slidersIncluded)],
          ["Largura do assento", measure(st.seatWidthCm, "cm")],
          ["Peso máximo do piloto", measure(st.maxUserWeightKg, "kg")],
        ] as SpecRow[])
      : []),
    ...(m
      ? ([
          ["Montagem", label(m.mountStyle, MONITOR_MOUNT_STYLE_LABELS)],
          ["Monitores", m.monitorCount?.toString()],
          ["Tela máxima", measure(m.maxScreenSizeInch, "polegadas")],
          ["Carga por monitor", measure(m.maxLoadPerMonitorKg, "kg")],
          ["Padrão VESA", m.vesaPatterns],
          ["Altura ajustável", yesNo(m.adjustableHeight)],
        ] as SpecRow[])
      : []),
    ["Tipo de acessório", label(a?.accessoryType, ACCESSORY_TYPE_LABELS)],
    // Cockpits, bancos e suportes de monitor não têm ligação elétrica.
    ["Conexão", c || st || m ? null : labelList(part.connections, CONNECTION_TYPE_LABELS)],
    ["Peso", measure(part.weightKg, "kg")],
  ];
}

/** Ficha técnica de uma peça, só com o que foi informado. */
export const partSpecs = (part: ApiProductComponent): Spec[] => toSpecs(partSpecRows(part));
