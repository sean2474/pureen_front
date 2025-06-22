import { Locale } from "@/i18n/languages";

export type DeviceType = keyof typeof DEVICES;

export interface DeviceInfo {
  bit: number;
  displayNames: Record<Locale, string>;
}

export const DEVICES: Record<string, DeviceInfo> = {
  "juvelook":          { bit: 1 << 0,  displayNames: { kr: "쥬베룩",           en: "Juvelook",            jp: "ジュヴェルルック",          cn: "Juvelook" } },
  "skin-botox":        { bit: 1 << 1,  displayNames: { kr: "스킨 보톡스",       en: "Skin Botox",          jp: "スキンボトックス",        cn: "皮肤肉毒杆菌注射" } },
  "skin-booster":      { bit: 1 << 2,  displayNames: { kr: "스킨 부스터",       en: "Skin Booster",        jp: "スキンブースター",      cn: "皮肤增强剂注射" } },
  "toning-laser-spot": { bit: 1 << 3,  displayNames: { kr: "토닝 레이저 (스팟 모드)", en: "Toning Laser (Spot Mode)", jp: "トーニングレーザー（スポットモード）", cn: "焕肤激光（点阵模式）" } },
  "hair-removal":      { bit: 1 << 4,  displayNames: { kr: "제모",              en: "Hair Removal",        jp: "脱毛",                 cn: "脱毛" } },
  "thermage":          { bit: 1 << 5,  displayNames: { kr: "써마지",            en: "Thermage",            jp: "サーマジ",             cn: "热玛吉" } },
  "ultherapy":         { bit: 1 << 6,  displayNames: { kr: "울쎄라",            en: "Ultherapy",           jp: "ウルセラ",             cn: "聚焦超声" } },
  "co2-laser":         { bit: 1 << 7,  displayNames: { kr: "CO2 레이저",        en: "CO2 Laser",           jp: "CO2レーザー",          cn: "CO2激光" } },
  "potenza":           { bit: 1 << 8,  displayNames: { kr: "포텐자",            en: "Potenza",             jp: "ポテンザ",             cn: "Potenza" } },
  "wrinkle-botox":     { bit: 1 << 9,  displayNames: { kr: "주름 보톡스",       en: "Wrinkle Botox",       jp: "シワボトックス",         cn: "除皱肉毒杆菌注射" } },
  "jaw-botox":         { bit: 1 << 10, displayNames: { kr: "턱 보톡스",         en: "Jaw Botox",           jp: "顎ボトックス",           cn: "下颌肉毒杆菌注射" } },
  "trapezius-botox":   { bit: 1 << 11, displayNames: { kr: "승모근 보톡스",     en: "Trapezius Botox",     jp: "僧帽筋ボトックス",         cn: "斜方肌肉毒杆菌注射" } },
  "hyperhidrosis-botox": { bit: 1 << 12, displayNames: { kr: "다한증 보톡스",     en: "Hyperhidrosis Botox", jp: "多汗症ボトックス",         cn: "多汗症肉毒杆菌注射" } },
};


// Helper functions to maintain backward compatibility
export const DEVICE_BITS: Record<string, number> = Object.fromEntries(
  Object.entries(DEVICES).map(([key, value]) => [key, value.bit])
);

// Helper function to get display names by locale
export const getDeviceNames = (locale: Locale = "kr"): Record<string, string> => {
  return Object.fromEntries(
    Object.entries(DEVICES).map(([key, value]) => [key, value.displayNames[locale]])
  );
};

// For backward compatibility
export const DEVICE_NAMES: Record<string, string> = getDeviceNames("en");

export const createBitmapFromDevices = (selectedDevices: string[]): string => {
  let bitmap = BigInt(0);
  
  Object.entries(DEVICES).forEach(([device, { bit }]) => {
    if (selectedDevices.includes(device)) {
      bitmap |= BigInt(bit);
    }
  });
  
  return bitmap.toString(36);
};

export const getDevicesFromBitmap = (bitmapString: string): string[] => {
  if (!bitmapString) return [];
  
  const bitmap = BigInt(parseInt(bitmapString, 36));
  const selectedDevices: string[] = [];
  
  Object.entries(DEVICES).forEach(([device, { bit }]) => {
    if ((bitmap & BigInt(bit)) !== BigInt(0)) {
      selectedDevices.push(device);
    }
  });
  
  return selectedDevices;
};
