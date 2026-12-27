import assert from 'node:assert/strict';
import test from 'node:test';
import {
  MAX_DEVICES,
  MIN_DEVICES,
  calculateMultiDevicePricing,
  clampDeviceCount,
} from './multiDevicePricing';

test('clampDeviceCount restricts devices strictly between 1 and 4', () => {
  assert.equal(clampDeviceCount(0), MIN_DEVICES);
  assert.equal(clampDeviceCount(-3), MIN_DEVICES);
  assert.equal(clampDeviceCount(1), 1);
  assert.equal(clampDeviceCount(2), 2);
  assert.equal(clampDeviceCount(4), MAX_DEVICES);
  assert.equal(clampDeviceCount(7), MAX_DEVICES);
  assert.equal(clampDeviceCount(Number.NaN), MIN_DEVICES);
});

test('calculateMultiDevicePricing applies 20% off every included extra device on 12-Month £60 plan', () => {
  const one = calculateMultiDevicePricing(60, 1, 12);
  assert.equal(one.finalTotalGBP, 60);
  assert.equal(one.savingsGBP, 0);
  assert.equal(one.monthlyEquivalentGBP, 5);

  const two = calculateMultiDevicePricing(60, 2, 12);
  assert.equal(two.extraDevices, 1);
  assert.equal(two.extraDeviceUnitPriceGBP, 48);
  assert.equal(two.regularTotalGBP, 120);
  assert.equal(two.finalTotalGBP, 108);
  assert.equal(two.savingsGBP, 12);
  assert.equal(two.monthlyEquivalentGBP, 9);

  const three = calculateMultiDevicePricing(60, 3, 12);
  assert.equal(three.extraDevices, 2);
  assert.equal(three.regularTotalGBP, 180);
  assert.equal(three.finalTotalGBP, 156);
  assert.equal(three.savingsGBP, 24);

  const four = calculateMultiDevicePricing(60, 4, 12);
  assert.equal(four.extraDevices, 3);
  assert.equal(four.regularTotalGBP, 240);
  assert.equal(four.finalTotalGBP, 204);
  assert.equal(four.savingsGBP, 36);
});

test('calculateMultiDevicePricing applies 20% extra-device discount on 6-Month £40 and 24-Month £100 plans', () => {
  const sixFour = calculateMultiDevicePricing(40, 4, 6);
  assert.equal(sixFour.extraDeviceUnitPriceGBP, 32);
  assert.equal(sixFour.finalTotalGBP, 136);
  assert.equal(sixFour.savingsGBP, 24);

  const twoYearThree = calculateMultiDevicePricing(100, 3, 24);
  assert.equal(twoYearThree.extraDeviceUnitPriceGBP, 80);
  assert.equal(twoYearThree.finalTotalGBP, 260);
  assert.equal(twoYearThree.savingsGBP, 40);

  // Exceeding max 4 devices clamps safely to 4
  const clamped = calculateMultiDevicePricing(100, 10, 24);
  assert.equal(clamped.devices, 4);
  assert.equal(clamped.finalTotalGBP, 340);
  assert.equal(clamped.savingsGBP, 60);
});
