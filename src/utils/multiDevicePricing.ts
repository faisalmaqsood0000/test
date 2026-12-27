export const MIN_DEVICES = 1;
export const MAX_DEVICES = 4;
export const EXTRA_DEVICE_DISCOUNT_RATE = 0.2; // 20% off every included extra device

export interface MultiDevicePricingBreakdown {
  devices: number;
  extraDevices: number;
  basePriceGBP: number;
  extraDeviceUnitPriceGBP: number;
  regularTotalGBP: number;
  finalTotalGBP: number;
  savingsGBP: number;
  monthlyEquivalentGBP: number;
  extraDeviceDiscountPercent: number;
}

export function clampDeviceCount(count: number): number {
  if (!Number.isFinite(count)) return MIN_DEVICES;
  const rounded = Math.round(count);
  return Math.min(MAX_DEVICES, Math.max(MIN_DEVICES, rounded));
}

function roundMoney(amount: number): number {
  return Math.round(amount * 100) / 100;
}

/**
 * Calculates multi-device subscription pricing (1 to 4 devices max).
 * Device 1 is full base price; every additional device (2nd, 3rd, 4th) receives 20% off.
 */
export function calculateMultiDevicePricing(
  basePriceGBP: number,
  devicesInput: number,
  durationMonths: number
): MultiDevicePricingBreakdown {
  const devices = clampDeviceCount(devicesInput);
  const extraDevices = devices - 1;
  const safeMonths = durationMonths > 0 ? durationMonths : 12;

  const extraDeviceUnitPriceGBP = roundMoney(basePriceGBP * (1 - EXTRA_DEVICE_DISCOUNT_RATE));
  const regularTotalGBP = roundMoney(basePriceGBP * devices);
  const finalTotalGBP = roundMoney(basePriceGBP + extraDevices * extraDeviceUnitPriceGBP);
  const savingsGBP = roundMoney(Math.max(0, regularTotalGBP - finalTotalGBP));
  const monthlyEquivalentGBP = roundMoney(finalTotalGBP / safeMonths);

  return {
    devices,
    extraDevices,
    basePriceGBP: roundMoney(basePriceGBP),
    extraDeviceUnitPriceGBP,
    regularTotalGBP,
    finalTotalGBP,
    savingsGBP,
    monthlyEquivalentGBP,
    extraDeviceDiscountPercent: Math.round(EXTRA_DEVICE_DISCOUNT_RATE * 100),
  };
}

export type PlanDurationKey = '6-months' | '12-months' | '24-months';

/**
 * Maps plan IDs (e.g. 'royal-6m', 'royal-12m', 'royal-24m' or legacy '6-months')
 * and durationMonths reliably to the localized planDurations lookup key.
 */
export function resolvePlanDurationKey(
  planId: string,
  durationMonths?: number
): PlanDurationKey {
  if (planId === '6-months' || planId === 'royal-6m' || durationMonths === 6) {
    return '6-months';
  }
  if (planId === '24-months' || planId === 'royal-24m' || durationMonths === 24) {
    return '24-months';
  }
  return '12-months';
}
