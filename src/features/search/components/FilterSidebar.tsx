import styled from 'styled-components';
import { useState } from 'react';
import type {
  Manufacturer,
  SelectedGroup,
  SearchParams,
  CarModel,
  Category,
} from '../types/search.types';
import arrowDown from '../../../assets/arrowDown.svg';
import car from '../../../assets/car.svg';
import tractor from '../../../assets/tractor.svg';
import motorcycle from '../../../assets/motorcycle.svg';

const SidebarCard = styled.div.attrs({
  className: 'bg-white border-[#E2E5EB] flex flex-col w-[250px]',
})`
  border-radius: 12px 12px 0 0;
  border-width: 1px;
  box-shadow: 0px 4px 16px 0px rgba(164, 174, 193, 0.1);
  overflow: hidden;
`;

const sidebarSelectClass = `
  w-full h-[40px] px-[12px] 
  bg-white border border-[#C2C9D8] rounded-[8px] 
  text-[13px] font-medium text-[#454857] outline-none 
  focus:border-myauto-orange 
  cursor-pointer
  appearance-none
  bg-no-repeat
  bg-[length:10px_10px]
  bg-[right_8px_center]
`;

const sidebarInputClass = `
  w-full h-[40px] px-[12px] 
  bg-white border border-[#C2C9D8] rounded-[8px] 
  text-[13px] font-medium text-[#454857] outline-none 
  focus:border-myauto-orange
  [appearance:textfield] 
  [&::-webkit-outer-spin-button]:appearance-none 
  [&::-webkit-inner-spin-button]:appearance-none
`;

interface FilterSidebarProps {
  selections: SelectedGroup[];
  params: SearchParams;
  availableModels: CarModel[];
  isLoadingModels: boolean;
  isSearching: boolean;
  manufacturers: Manufacturer[];
  categories: Category[];
  toggleManufacturer: (manId: string, manName: string) => void;
  toggleModel: (manId: string, modelId: string) => void;
  handleSearch: () => void;
  setFilter: (
    key: keyof SearchParams,
    value: SearchParams[keyof SearchParams]
  ) => void;
}

export const FilterSidebar = ({
  selections,
  params,
  availableModels,
  isLoadingModels,
  isSearching,
  toggleManufacturer,
  toggleModel,
  handleSearch,
  setFilter,
  manufacturers,
  categories,
}: FilterSidebarProps) => {
  const activeManValue = selections.length === 1 ? selections[0].manId : '';
  const [activeVehicleType, setActiveVehicleType] = useState(0);

  const currentCurrency = params.CurrencyID || 3;
  const isGEL = currentCurrency === 3;

  const getManDefaultText = () => {
    if (selections.length > 1)
      return `${selections.length} manufacturers selected`;
    return 'ყველა მწარმოებელი';
  };

  const allSelectedModelIds = selections.flatMap((s) => s.modelIds);
  const activeModelValue =
    allSelectedModelIds.length === 1 ? allSelectedModelIds[0] : '';

  const getModelDefaultText = () => {
    if (isLoadingModels) return 'Loading...';
    if (allSelectedModelIds.length > 1)
      return `${allSelectedModelIds.length} models selected`;
    return 'All Models';
  };

  return (
    <SidebarCard>
      <div className="flex w-full h-[48px] border-b border-[#E2E5EB]">
        <button
          onClick={() => setActiveVehicleType(0)}
          className={`flex-1 flex items-center justify-center border-r border-[#E2E5EB] relative transition-all cursor-pointer ${
            activeVehicleType === 0 ? 'bg-white' : 'bg-gray-50'
          }`}
        >
          <img
            src={car}
            alt="Car"
            className={`w-6 h-6 transition-opacity ${activeVehicleType === 0 ? 'opacity-100' : 'opacity-40 grayscale'}`}
          />
          {activeVehicleType === 0 && (
            <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#FD4100]" />
          )}
        </button>

        <button
          onClick={() => setActiveVehicleType(1)}
          className={`flex-1 flex items-center justify-center border-r border-[#E2E5EB] relative transition-all cursor-pointer ${
            activeVehicleType === 1 ? 'bg-white' : 'bg-gray-50'
          }`}
        >
          <img
            src={tractor}
            alt="Tractor"
            className={`w-6 h-6 transition-opacity ${activeVehicleType === 1 ? 'opacity-100' : 'opacity-40 grayscale'}`}
          />
          {activeVehicleType === 1 && (
            <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#FD4100]" />
          )}
        </button>

        <button
          onClick={() => setActiveVehicleType(2)}
          className={`flex-1 flex items-center justify-center relative transition-all cursor-pointer ${
            activeVehicleType === 2 ? 'bg-white' : 'bg-gray-50'
          }`}
        >
          <img
            src={motorcycle}
            alt="Moto"
            className={`w-6 h-6 transition-opacity ${activeVehicleType === 2 ? 'opacity-100' : 'opacity-40 grayscale'}`}
          />
          {activeVehicleType === 2 && (
            <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-[#FD4100]" />
          )}
        </button>
      </div>

      <div className="flex-1 p-6 overflow-y-auto no-scrollbar space-y-4">
        <div>
          <label className="block text-xs font-medium text-[#272A37] mb-2 uppercase">
            გარიგების ტიპი
          </label>
          <div className="relative">
            <select
              className={sidebarSelectClass}
              style={{
                backgroundImage: `url("${arrowDown}")`,
                backgroundRepeat: 'no-repeat',
              }}
              value={params.ForRent}
              onChange={(e) => setFilter('ForRent', Number(e.target.value))}
            >
              <option value={0}>იყიდება</option>
              <option value={1}>ქირავდება</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#272A37] mb-2 uppercase">
            მწარმოებელი
          </label>
          <div className="relative">
            <select
              className={sidebarSelectClass}
              style={{
                backgroundImage: `url("${arrowDown}")`,
                backgroundRepeat: 'no-repeat',
              }}
              onChange={(e) => {
                const man = manufacturers.find(
                  (m) => m.man_id === e.target.value
                );
                if (man) toggleManufacturer(man.man_id, man.man_name);
              }}
              value={activeManValue}
            >
              <option value="" className="text-gray-500">
                {getManDefaultText()}
              </option>
              {manufacturers.map((m) => (
                <option key={m.man_id} value={m.man_id}>
                  {m.man_name}
                </option>
              ))}
            </select>
          </div>

          {selections.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-2">
              {selections.map((s) => (
                <div
                  key={s.manId}
                  className="flex items-center bg-gray-100 px-3 py-1 rounded-full border border-gray-200"
                >
                  <span className="text-[10px] font-medium">{s.manName}</span>
                  <button
                    onClick={() => toggleManufacturer(s.manId, s.manName)}
                    className="ml-2 text-gray-400 hover:text-black"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-[#272A37] mb-2 uppercase">
            მოდელი
          </label>
          <div className="relative">
            <select
              className={`${sidebarSelectClass} disabled:bg-gray-50 disabled:text-gray-400`}
              style={{
                backgroundImage: `url("${arrowDown}")`,
                backgroundRepeat: 'no-repeat',
              }}
              disabled={selections.length === 0}
              onChange={(e) => {
                const modelId = e.target.value;
                if (!modelId) return;
                const model = availableModels.find(
                  (m) => m.model_id.toString() === modelId
                );
                if (model)
                  toggleModel(
                    model.man_id.toString(),
                    model.model_id.toString()
                  );
              }}
              value={activeModelValue}
            >
              <option value="" className="text-gray-500">
                {getModelDefaultText()}
              </option>
              {selections.map((group) => {
                const groupModels = availableModels.filter(
                  (m) => m.man_id.toString() === group.manId
                );
                if (groupModels.length === 0) return null;
                return (
                  <optgroup key={group.manId} label={group.manName}>
                    {groupModels.map((model) => (
                      <option key={model.model_id} value={model.model_id}>
                        {model.model_name}
                      </option>
                    ))}
                  </optgroup>
                );
              })}
            </select>
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {selections.map((s) => (
              <div key={s.manId} className="contents">
                {s.modelIds.map((modId) => {
                  const modName =
                    availableModels.find((m) => m.model_id.toString() === modId)
                      ?.model_name || modId;
                  return (
                    <div
                      key={modId}
                      className="flex items-center bg-gray-100 px-3 py-1 rounded-full border border-gray-200"
                    >
                      <span className="text-[10px] font-medium">{modName}</span>
                      <button
                        onClick={() => toggleModel(s.manId, modId)}
                        className="ml-2 text-gray-400 hover:text-black"
                      >
                        ×
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#272A37] mb-2 uppercase">
            კატეგორია
          </label>
          <div className="relative">
            <select
              className={sidebarSelectClass}
              style={{
                backgroundImage: `url("${arrowDown}")`,
                backgroundRepeat: 'no-repeat',
              }}
              value={params.Cats || ''}
              onChange={(e) => setFilter('Cats', e.target.value)}
            >
              <option value="">ყველა კატეგორია</option>
              {categories.map((cat) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="border-t border-[#E9E9F0] -mx-6" />
        <div className="pt-4">
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-medium text-[#272A37] uppercase">
              ფასი
            </label>

            <div className="flex bg-white border border-gray-200 rounded-full p-[2px] w-[46px] h-[24px] items-center">
              <button
                type="button"
                onClick={() => setFilter('CurrencyID', 3)}
                className={`w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] font-bold transition-all cursor-pointer ${
                  isGEL
                    ? 'bg-[#272A37] text-white shadow-sm'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                ₾
              </button>
              <button
                type="button"
                onClick={() => setFilter('CurrencyID', 1)}
                className={`w-[20px] h-[20px] rounded-full flex items-center justify-center text-[10px] font-bold transition-all cursor-pointer ${
                  !isGEL
                    ? 'bg-[#272A37] text-white shadow-sm'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                $
              </button>
            </div>
          </div>

          <div className="flex gap-2">
            <div className="relative w-1/2">
              <input
                type="number"
                placeholder="დან"
                className={sidebarInputClass}
                value={params.PriceFrom || ''}
                onChange={(e) => setFilter('PriceFrom', e.target.value)}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-400 font-medium">
                {isGEL ? '₾' : '$'}
              </span>
            </div>
            <div className="relative w-1/2">
              <input
                type="number"
                placeholder="მდე"
                className={sidebarInputClass}
                value={params.PriceTo || ''}
                onChange={(e) => setFilter('PriceTo', e.target.value)}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-gray-400 font-medium">
                {isGEL ? '₾' : '$'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 pt-6 bg-white border-t border-[#E9E9F0]">
        <button
          className="flex items-center justify-center cursor-pointer h-8 w-full bg-[#FD4100] text-white font-bold text-[14px] rounded-xl hover:bg-orange-600 transition-colors disabled:opacity-50"
          onClick={handleSearch}
          disabled={isSearching}
        >
          {isSearching ? 'იძებნება...' : 'ძებნა'}
        </button>
      </div>
    </SidebarCard>
  );
};
