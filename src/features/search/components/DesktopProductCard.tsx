import type { Product, Manufacturer, CarModel } from '../types/search.types';
import { Currency } from '../types/enums';
import { getCarImageUrl } from '../utils/imageUtils';
import { fuelTypes, gearTypes, formatEngine } from '../utils/dictionaries';
import { formatTimeAgo } from '../utils/formatters';

import note from '../../../assets/note.svg';
import compare from '../../../assets/compare.svg';
import favorite from '../../../assets/favorite.svg';
import geoFlag from '../../../assets/geoFlag.png';
import motor from '../../../assets/motor.svg';
import speed from '../../../assets/speed.svg';
import avtomatic from '../../../assets/avtomatic.svg';
import sache from '../../../assets/sache.svg';

interface Props {
  product: Product;
  manufacturers: Manufacturer[];
  availableModels: CarModel[];
  currencyId: number;
}

export const DesktopProductCard = ({
  product,
  manufacturers,
  availableModels,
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

  const displayPrice =
    currencyId === Currency.USD && product.price_usd
      ? Math.round(product.price_usd).toLocaleString()
      : product.price_value.toLocaleString();

  const currencySymbol = currencyId === Currency.USD ? '$' : '₾';

  return (
    <div className="bg-white rounded-[14px] p-[16px] border border-[#E2E5EB] flex flex-row gap-4 hover:shadow-md transition-shadow cursor-pointer h-[172px] w-full">
      <div className="relative w-[178px] h-[140px] flex-shrink-0 rounded-[12px] overflow-hidden bg-gray-100">
        <img
          src={getCarImageUrl(product.photo, product.car_id, product.photo_ver)}
          alt={product.car_model}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-2">
            <h3 className="font-medium text-[#272A37] text-[14px] line-clamp-1">
              {getTitle()}
            </h3>
            <span className="font-medium text-[#8C929B] text-[14px]">
              {product.prod_year} წ
            </span>
          </div>
          <div className="flex items-center gap-4">
            {product.customs_passed ? (
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-green-500">✓</span>
                <span className="text-[11px] text-green-500 uppercase">
                  განბაჟებული
                </span>
              </div>
            ) : (
              <span className="text-[11px] text-red-500 uppercase">
                განუბაჟებელი
              </span>
            )}
            <div className="flex items-center gap-1.5">
              <img src={geoFlag} alt="Geo" className="w-3 h-3 rounded-full" />
              <span className="text-[12px] text-[#272A37]">თბილისი</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-start mt-3">
          <div className="grid grid-cols-2 gap-x-12 gap-y-3 w-[60%]">
            <div className="flex items-center gap-3">
              <div className="min-w-[14px] flex justify-center">
                <img src={motor} alt="Engine" className="w-[14px] h-[14px]" />
              </div>
              <span className="text-[#454857] text-[12px] font-medium whitespace-nowrap">
                {formatEngine(product.engine_volume)}{' '}
                {fuelTypes[product.fuel_type_id]}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="min-w-[14px] flex justify-center">
                <img src={speed} alt="Speed" className="w-[14px] h-[14px]" />
              </div>
              <span className="text-[#454857] text-[12px] font-medium whitespace-nowrap">
                {product.car_run_km.toLocaleString()} კმ
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="min-w-[14px] flex justify-center">
                <img src={avtomatic} alt="Gear" className="w-[14px] h-[14px]" />
              </div>
              <span className="text-[#454857] text-[12px] font-medium whitespace-nowrap">
                {gearTypes[product.gear_type_id]}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="min-w-[14px] flex justify-center">
                <img src={sache} alt="Wheel" className="w-[14px] h-[14px]" />
              </div>
              <span className="text-[#454857] text-[12px] font-medium whitespace-nowrap">
                {product.right_wheel ? 'მარჯვენა' : 'მარცხენა'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-bold text-[#272A37] text-[20px]">
              {displayPrice}
            </span>
            <div className="w-[24px] h-[24px] rounded-full bg-[#F2F3F6] flex items-center justify-center">
              <span className="text-[12px] font-bold text-[#272A37]">
                {currencySymbol}
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-end mt-auto">
          <div className="flex items-center gap-2 text-[12px] text-[#8C929B]">
            {product.paid_add > 0 && (
              <span className="bg-[#FD4100] text-white px-2 py-0.5 rounded-[6px] text-[10px] font-bold mr-1">
                VIP
              </span>
            )}
            <span>{product.views} ნახვა</span>
            <span className="w-1 h-1 rounded-full bg-[#8C929B] opacity-50"></span>
            <span>{formatTimeAgo(product.order_date)}</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="cursor-pointer hover:opacity-80">
              <img src={note} alt="Edit" className="w-4 h-4" />
            </button>
            <button className="cursor-pointer hover:opacity-80">
              <img src={compare} alt="Compare" className="w-4 h-4" />
            </button>
            <button className="cursor-pointer hover:opacity-80">
              <img src={favorite} alt="Heart" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
