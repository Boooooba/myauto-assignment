export interface SelectedGroup {
  manId: string;
  manName: string;
  modelIds: string[];
}

export interface Manufacturer {
  man_id: string;
  man_name: string;
  is_car: string;
}

export interface CarModel {
  model_id: number;
  man_id: number;
  model_name: string;
}

export type SortOrder = 1 | 2 | 3 | 4 | 5 | 6;

export interface SearchParams {
  ForRent: 0 | 1;
  Mans: string;
  Cats: string;
  PriceFrom?: string;
  PriceTo?: string;
  Period: string;
  SortOrder: SortOrder;
  Page: number;
  CurrencyID?: number;
}

export interface Category {
  category_id: number;
  category_type: number;
  has_icon: number;
  title: string;
  seo_title: string;
  vehicle_types: number[];
}

export interface Product {
  car_id: number;
  man_id: number;
  model_id: number;
  car_model: string;
  price_value: number;
  price_usd?: number;
  photo: string;
  photo_ver: number;
  prod_year: number;
  car_run_km: number;
  for_rent: boolean;
  car_desc?: string;
  customs_passed?: boolean;
  engine_volume: number;
  fuel_type_id: number;
  gear_type_id: number;
  right_wheel: boolean;
  views: number;
  order_date: string;
  paid_add: number;
  category_id: number;
}
