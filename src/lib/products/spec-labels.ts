import type { components } from "@/lib/api/schema";
import type { Platform } from "@/types/product";

type S = components["schemas"];

// Rótulos da ficha técnica, em português.

export const PLATFORM_LABELS: Record<Platform, string> = {
  Pc: "PC",
  Ps3: "PS3",
  Ps4: "PS4",
  Ps5: "PS5",
  XboxOne: "Xbox One",
  XboxSeries: "Xbox Series",
};

/** Nome de uma peça, no singular. */
export const PART_LABELS: Record<S["ComponentType"], string> = {
  WheelBase: "Base",
  SteeringWheel: "Volante",
  Pedal: "Pedais",
  Shifter: "Câmbio",
  Handbrake: "Freio de mão",
  Accessory: "Acessório",
  Cockpit: "Cockpit",
  Seat: "Banco",
  MonitorStand: "Suporte de monitor",
};

/** Na página de um kit, com qual peça dele o produto funciona (ex.: "Para o volante do kit"). */
export const FOR_PART_LABELS: Record<S["ComponentType"], string> = {
  WheelBase: "Para a base",
  SteeringWheel: "Para o volante",
  Pedal: "Para os pedais",
  Shifter: "Para o câmbio",
  Handbrake: "Para o freio de mão",
  Accessory: "Para o acessório",
  Cockpit: "Para o cockpit",
  Seat: "Para o banco",
  MonitorStand: "Para o suporte de monitor",
};

export const CONNECTION_TYPE_LABELS: Record<S["ConnectionType"], string> = {
  Usb: "USB",
  ViaWheelBase: "Via base",
  Wireless: "Sem fio",
  Bluetooth: "Bluetooth",
  ViaPedalSet: "Via pedaleira",
};

export const CONNECTION_MODE_LABELS: Record<S["ConnectionMode"], string> = {
  Direct: "Encaixe direto",
  ViaBase: "Ligado na base",
  Adapter: "Com adaptador",
  Usb: "USB",
};

export const DRIVE_TYPE_LABELS: Record<S["WheelBaseDriveType"], string> = {
  Gear: "Engrenagem",
  Belt: "Correia",
  DirectDrive: "Direct Drive",
  Hybrid: "Híbrido",
};

export const COOLING_LABELS: Record<S["CoolingType"], string> = { Passive: "Passiva", Active: "Ativa" };

export const MOUNT_TYPE_LABELS: Record<S["MountType"], string> = {
  DeskClamp: "Grampo de mesa",
  Bottom: "Inferior",
  Front: "Frontal",
  Side: "Lateral",
};

export const ITEM_TYPE_LABELS: Record<S["SteeringWheelItemType"], string> = {
  Complete: "Volante completo",
  RimOnly: "Somente aro",
  HubOnly: "Somente hub",
};

export const SHAPE_LABELS: Record<S["SteeringWheelShape"], string> = {
  Round: "Redondo",
  DShape: "Formato D",
  Formula: "Fórmula",
  Butterfly: "Borboleta",
};

export const GRIP_LABELS: Record<S["GripMaterial"], string> = {
  Leather: "Couro",
  SyntheticLeather: "Couro sintético",
  Suede: "Camurça",
  Silicone: "Silicone",
  Rubber: "Borracha",
};

export const PADDLE_SENSOR_LABELS: Record<S["PaddleSensor"], string> = {
  Microswitch: "Microswitch",
  Hall: "Hall",
  Magnetic: "Magnético",
};

export const PEDAL_COMPOSITION_LABELS: Record<S["PedalComposition"], string> = {
  ThrottleBrakeClutch: "Acelerador, freio e embreagem",
  ThrottleBrake: "Acelerador e freio",
  Throttle: "Acelerador",
  Brake: "Freio",
  Clutch: "Embreagem",
};

/** Sensores de pedais e freios de mão. */
export const SENSOR_LABELS: Record<S["PedalSensor"], string> = {
  Potentiometer: "Potenciômetro",
  Hall: "Hall",
  LoadCell: "Célula de carga",
};

export const SHIFTER_TYPE_LABELS: Record<S["ShifterType"], string> = {
  HPattern: "Câmbio H",
  Sequential: "Sequencial",
  HPatternAndSequential: "Câmbio H e sequencial",
};

export const SHIFTER_SENSOR_LABELS: Record<S["ShifterSensor"], string> = {
  Potentiometer: "Potenciômetro",
  Hall: "Hall",
  Magnetic: "Magnético",
};

export const MECHANISM_LABELS: Record<S["ShifterMechanism"], string> = {
  Spring: "Mola",
  PlanetaryGear: "Engrenagem planetária",
};

export const ORIENTATION_LABELS: Record<S["HandbrakeOrientation"], string> = {
  Vertical: "Vertical",
  Horizontal: "Horizontal",
  VerticalAndHorizontal: "Vertical e horizontal",
};

export const ACCESSORY_TYPE_LABELS: Record<S["AccessoryType"], string> = {
  Adapter: "Adaptador",
  ButtonBox: "Button box",
  EmergencyStop: "Botão de emergência",
  PedalPlate: "Placa de pedais",
  Dashboard: "Painel",
  ShifterMount: "Suporte de câmbio",
  KeyboardMount: "Suporte de teclado",
  HandbrakeMount: "Suporte de freio de mão",
  SeatMount: "Suporte de banco",
  PcConsoleTray: "Bandeja de PC/console",
  ScreenExpansion: "Expansão de telas",
  HeadsetWheelHolder: "Suporte de fone e volante",
  CupPhoneHolder: "Porta-copo e celular",
  CableOrganizer: "Porta-fios",
  Deck: "Tablado",
  Floor: "Assoalho",
  PedalUpgrade: "Upgrade de pedal",
  WheelBaseMount: "Suporte de base",
  PhoneMount: "Suporte de celular",
  ChairLock: "Trava de cadeira",
  PedalBase: "Base de pedais",
};

export const COCKPIT_TYPE_LABELS: Record<S["CockpitType"], string> = {
  WheelStand: "Suporte de volante",
  Tubular: "Tubular",
  AluminumProfile: "Perfil de alumínio",
  SteelSheet: "Chapa de aço",
};

export const FRAME_MATERIAL_LABELS: Record<S["FrameMaterial"], string> = {
  Steel: "Aço",
  Aluminum: "Alumínio",
  Iron: "Ferro",
};

export const SEAT_TYPE_LABELS: Record<S["SeatType"], string> = {
  Reclining: "Reclinável",
  Fixed: "Fixo",
};

export const MONITOR_MOUNT_STYLE_LABELS: Record<S["MonitorMountStyle"], string> = {
  OnCockpit: "Preso ao cockpit",
  FloorStanding: "De chão",
};
