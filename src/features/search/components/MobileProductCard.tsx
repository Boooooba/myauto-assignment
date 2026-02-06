import type {
  Product,
  Manufacturer,
  CarModel,
  Category,
} from '../types/search.types';
import { Currency } from '../types/enums';
import { getCarImageUrl } from '../utils/imageUtils';
import { fuelTypes, gearTypes, formatEngine } from '../utils/dictionaries';
import { formatTimeAgo } from '../utils/formatters';

import note from '../../../assets/note.svg';
import compare from '../../../assets/compare.svg';
import favorite from '../../../assets/favorite.svg';

interface Props {
  product: Product;
  manufacturers: Manufacturer[];
  availableModels: CarModel[];
  categories: Category[];
  currencyId: number;
}

export const MobileProductCard = ({
  product,
  manufacturers,
  availableModels,
  categories,
  currencyId,
}: Props) => {
  const getTitle = () => {
    const manName =
      manufacturers.find((m) => m.man_id === product.man_id.toString())
        ?.man_name || '';
    const modelName =
      availableModels.find((m) => m.model_id === product.model_id)
        ?.model_name || '';
    return modelName
      ? `${manName} ${modelName} ${product.car_model}`
      : `${manName} ${product.car_model}`;
  };

  const getCategoryName = () => {
    return (
      categories.find((c) => c.category_id === product.category_id)?.title ||
      'სედანი'
    );
  };

  const displayPrice =
    currencyId === Currency.USD && product.price_usd
      ? Math.round(product.price_usd).toLocaleString()
      : product.price_value.toLocaleString();

  const currencySymbol = currencyId === Currency.USD ? '$' : '₾';

  return (
    <div className="bg-white p-4 border-b border-[#E2E5EB] flex flex-col gap-3">
      <div className="flex justify-start items-center gap-2">
        <h3 className="font-bold text-[#272A37] text-[14px] line-clamp-1">
          {getTitle()}
        </h3>
        <span className="text-[#8C929B] text-[14px] font-medium whitespace-nowrap">
          {product.prod_year} წ
        </span>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          <span className="font-bold text-[#272A37] text-[20px]">
            {displayPrice}
          </span>
          <span className="text-[14px] font-medium text-[#272A37]">
            {currencySymbol}
          </span>
        </div>
        <div>
          {product.customs_passed ? (
            <span className="text-[10px] text-green-500 uppercase">
              განბაჟებული
            </span>
          ) : (
            <span className="text-[10px] text-red-500 uppercase">
              განუბაჟებელი
            </span>
          )}
        </div>
      </div>

      <div className="relative w-full aspect-[4/3] bg-gray-100 rounded-[16px] overflow-hidden">
        <button className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-transform">
          <img src={favorite} alt="Favorite" className="w-4 h-4" />
        </button>
        <img
          src={getCarImageUrl(product.photo, product.car_id, product.photo_ver)}
          alt={product.car_model}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col gap-2 mt-1">
        <div className="grid grid-cols-2 text-[12px] text-[#454857] font-medium">
          <span>{product.car_run_km.toLocaleString()} კმ</span>
          <span>{getCategoryName()}</span>
        </div>
        <div className="grid grid-cols-2 text-[12px] text-[#454857] font-medium">
          <span>{gearTypes[product.gear_type_id]}</span>
          <span>{product.right_wheel ? 'მარჯვენა' : 'მარცხენა'}</span>
        </div>
        <div className="grid grid-cols-2 text-[12px] text-[#454857] font-medium">
          <span>
            {formatEngine(product.engine_volume)}{' '}
            {fuelTypes[product.fuel_type_id]}
          </span>
          <span>თბილისი</span>
        </div>
      </div>

      <div className="w-full h-[1px] bg-[#F2F3F6] mt-1" />

      <div className="flex justify-between items-center pt-1">
        <div className="flex items-center gap-2 text-[11px] text-[#8C929B]">
          <span>{product.views} ნახვა</span>
          <span className="w-1 h-1 rounded-full bg-[#8C929B] opacity-50"></span>
          <span>{formatTimeAgo(product.order_date)}</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="cursor-pointer hover:opacity-80">
            <img src={compare} alt="Compare" className="w-4 h-4" />
          </button>
          <button className="cursor-pointer hover:opacity-80">
            <img src={note} alt="Note" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
