export const Currency = {
  USD: 1,
  GEL: 3,
} as const;
export type Currency = (typeof Currency)[keyof typeof Currency];

export const FuelType = {
  Petrol: 2,
  Diesel: 3,
  Hybrid: 6,
  Electric: 7,
  CNG: 8,
  LPG: 9,
  PlugInHybrid: 10,
} as const;
export type FuelType = (typeof FuelType)[keyof typeof FuelType];

export const GearType = {
  Manual: 1,
  Automatic: 2,
  Tiptronic: 3,
  Variator: 4,
} as const;
export type GearType = (typeof GearType)[keyof typeof GearType];
