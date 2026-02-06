import { FuelType, GearType } from '../types/enums';

export const fuelTypes: Record<number, string> = {
  [FuelType.Petrol]: 'ბენზინი',
  [FuelType.Diesel]: 'დიზელი',
  [FuelType.Hybrid]: 'ჰიბრიდი',
  [FuelType.Electric]: 'ელექტრო',
  [FuelType.CNG]: 'ბუნებრივი აირი',
  [FuelType.LPG]: 'თხევადი გაზი',
  [FuelType.PlugInHybrid]: 'დატენვადი ჰიბრიდი',
};

export const gearTypes: Record<number, string> = {
  [GearType.Manual]: 'მექანიკა',
  [GearType.Automatic]: 'ავტომატიკა',
  [GearType.Tiptronic]: 'ტიპტრონიკი',
  [GearType.Variator]: 'ვარიატორი',
};

export const formatEngine = (volume: number): string => {
  if (!volume) return '';
  return (volume / 1000).toFixed(1);
};
