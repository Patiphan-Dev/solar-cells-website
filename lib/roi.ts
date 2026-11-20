import type { CustomerSegment, SystemType } from "@/types/business";

/** Market assumptions (late 2026) — sources in docs/DATA-NOTES.md. */
export const BAHT_PER_KWH = 4.2;
export const EXPORT_BAHT_PER_KWH = 2.2;
export const KWH_PER_KW_PER_DAY = 4;
const DAYS_PER_MONTH = 30;
const MAX_HOME_KW = 10;
const STANDARD_SIZES_KW = [3, 5, 10, 15, 20, 30, 40, 50, 75, 100, 150, 200];
const HYBRID_SELF_CONSUMPTION = 0.95;

interface SegmentProfile {
  label: string;
  /** Share of the monthly bill used during daylight hours. */
  daytimeShare: number;
  /** Share of solar output consumed on site (on-grid, no battery). */
  selfConsumption: number;
  /** Whether surplus can be sold back (household buy-back scheme only). */
  canExport: boolean;
}

export const SEGMENT_PROFILES: Record<CustomerSegment, SegmentProfile> = {
  home: { label: "บ้านพักอาศัย", daytimeShare: 0.4, selfConsumption: 0.75, canExport: true },
  business: { label: "ร้านค้า / ออฟฟิศ", daytimeShare: 0.65, selfConsumption: 0.85, canExport: false },
  factory: { label: "โรงงาน / คลังสินค้า", daytimeShare: 0.7, selfConsumption: 0.9, canExport: false },
};

/** Installed price per kW falls with system size (on-grid, incl. VAT). */
const COST_PER_KW_TIERS = [
  { maxKw: 3, perKw: 32_700 },
  { maxKw: 5, perKw: 27_800 },
  { maxKw: 10, perKw: 24_900 },
  { maxKw: 30, perKw: 23_000 },
  { maxKw: 100, perKw: 20_500 },
  { maxKw: Number.POSITIVE_INFINITY, perKw: 18_500 },
];

export interface RoiEstimate {
  recommendedKw: number;
  estimatedInstallCost: number;
  estimatedMonthlySavings: number;
  paybackYears: number;
}

export function monthlyProductionKwh(kw: number): number {
  return kw * KWH_PER_KW_PER_DAY * DAYS_PER_MONTH;
}

export function estimateMonthlySavings(
  kw: number,
  segment: CustomerSegment,
  systemType: SystemType = "on-grid"
): number {
  const profile = SEGMENT_PROFILES[segment];
  const produced = monthlyProductionKwh(kw);
  const selfRatio = systemType === "hybrid" ? HYBRID_SELF_CONSUMPTION : profile.selfConsumption;
  const selfUsedValue = produced * selfRatio * BAHT_PER_KWH;
  const exportValue = profile.canExport ? produced * (1 - selfRatio) * EXPORT_BAHT_PER_KWH : 0;
  return Math.round(selfUsedValue + exportValue);
}

export function estimateInstallCost(kw: number): number {
  const tier = COST_PER_KW_TIERS.find((item) => kw <= item.maxKw) ?? COST_PER_KW_TIERS[COST_PER_KW_TIERS.length - 1];
  return Math.round((kw * tier.perKw) / 1000) * 1000;
}

function snapToStandardSize(rawKw: number): number {
  const size = STANDARD_SIZES_KW.find((item) => item >= rawKw);
  return size ?? Math.ceil(rawKw / 50) * 50;
}

export function recommendSystemKw(monthlyBillBaht: number, segment: CustomerSegment): number {
  const daytimeKwh = (monthlyBillBaht * SEGMENT_PROFILES[segment].daytimeShare) / BAHT_PER_KWH;
  const kw = snapToStandardSize(daytimeKwh / monthlyProductionKwh(1));
  return segment === "home" ? Math.min(kw, MAX_HOME_KW) : kw;
}

export function estimateRoi(monthlyBillBaht: number, segment: CustomerSegment): RoiEstimate {
  const recommendedKw = recommendSystemKw(monthlyBillBaht, segment);
  const estimatedInstallCost = estimateInstallCost(recommendedKw);
  const estimatedMonthlySavings = estimateMonthlySavings(recommendedKw, segment);
  const paybackYears = Math.round((estimatedInstallCost / (estimatedMonthlySavings * 12)) * 10) / 10;
  return { recommendedKw, estimatedInstallCost, estimatedMonthlySavings, paybackYears };
}
