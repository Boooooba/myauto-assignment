import { useSearchFilters } from './hooks/useSearchFilters';
import { FilterSidebar } from './components/FilterSidebar';
import { ProductList } from './ProductList';
import type { SortOrder } from './types/search.types';
import arrowDown from '../../assets/arrowDown.svg';

const headerSelectClass = `
  w-auto h-[40px] pl-[12px] pr-[32px]
  bg-white border border-[#E9E9F0] rounded-[8px] 
  text-[12px] font-medium text-[#454857] outline-none 
  cursor-pointer
  appearance-none
  bg-no-repeat
  bg-[length:10px_10px]
  bg-[right_8px_center]
`;

export const SearchPage = () => {
  const {
    products,
    isSearching,
    selections,
    params,
    availableModels,
    isLoadingModels,
    toggleManufacturer,
    toggleModel,
    handleSearch,
    setFilter,
    manufacturers,
    categories,
  } = useSearchFilters();

  return (
    <div className="max-w-[1200px] mx-auto px-4 py-8">
      <nav className="hidden md:flex items-center gap-2 text-[12px] text-gray-400 mb-6 font-medium">
        <span className="hover:text-gray-900 cursor-pointer transition-colors">
          მთავარი
        </span>
        <span className="text-[10px] opacity-50">{'>'}</span>
        <span className="hover:text-gray-900 cursor-pointer transition-colors">
          ძიება
        </span>
        <span className="text-[10px] opacity-50">{'>'}</span>
        <span className="text-[#FD4100]">
          {params.ForRent === 0 ? 'იყიდება' : 'ქირავდება'}
        </span>
      </nav>
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        <aside className="hidden md:block md:col-span-4 lg:col-span-3">
          <div className="sticky top-[100px]">
            <FilterSidebar
              selections={selections}
              params={params}
              availableModels={availableModels}
              isLoadingModels={isLoadingModels}
              isSearching={isSearching}
              toggleManufacturer={toggleManufacturer}
              toggleModel={toggleModel}
              handleSearch={handleSearch}
              setFilter={setFilter}
              manufacturers={manufacturers}
              categories={categories}
            />
          </div>
        </aside>
        <main className="md:col-span-8 lg:col-span-9">
          <div className=" rounded-2xl mb-4">
            <div className="hidden md:flex  mb-4 justify-between items-center">
              <p className="text-[16px] text-[#272A37] font-normal">
                {products.length > 0
                  ? `${products.length} განცხადება`
                  : 'შედეგები...'}
              </p>

              <div className="flex items-center gap-4">
                <select
                  className={headerSelectClass}
                  style={{
                    backgroundImage: `url("${arrowDown}")`,
                    backgroundRepeat: 'no-repeat',
                  }}
                  value={params.Period || ''}
                  onChange={(e) => setFilter('Period', e.target.value)}
                >
                  <option value="">პერიოდი</option>
                  <option value="1h">1 საათი</option>
                  <option value="2h">2 საათი</option>
                  <option value="3h">3 საათი</option>
                  <option value="1d">1 დღე</option>
                  <option value="2d">2 დღე</option>
                  <option value="3d">3 დღე</option>
                  <option value="1w">1 კვირა</option>
                  <option value="2w">2 კვირა</option>
                  <option value="3w">3 კვირა</option>
                  <option value="1m">ბოლო 1 თვე</option>
                </select>
                <select
                  className={headerSelectClass}
                  style={{
                    backgroundImage: `url("${arrowDown}")`,
                    backgroundRepeat: 'no-repeat',
                  }}
                  value={params.SortOrder}
                  onChange={(e) =>
                    setFilter('SortOrder', Number(e.target.value) as SortOrder)
                  }
                >
                  <option value="1">თარიღი კლებადი</option>
                  <option value="2">თარიღი ზრდადი</option>
                  <option value="3">ფასი კლებადი</option>
                  <option value="4">ფასი ზრდადი</option>
                  <option value="5">გარბენი კლებადი</option>
                  <option value="6">გარბენი ზრდადი</option>
                </select>
              </div>
            </div>
            <div>
              <div className="md:hidden flex overflow-x-auto gap-2 pb-2 no-scrollbar">
                {selections.map((s) => (
                  <div key={s.manId} className="flex gap-2">
                    <div className="inline-flex items-center h-7 px-3 bg-white border border-gray-200 rounded-full shadow-sm text-xs whitespace-nowrap flex-shrink-0">
                      <span className="font-medium text-gray-900">
                        {s.manName}
                      </span>
                      <button
                        onClick={() => toggleManufacturer(s.manId, s.manName)}
                        className="ml-2 w-4 h-4 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-500 transition-colors"
                      >
                        <span className="text-[10px] font-bold leading-none mb-[1px]">
                          ×
                        </span>
                      </button>
                    </div>
                    {s.modelIds.map((modId) => {
                      const modName =
                        availableModels.find(
                          (m) => m.model_id.toString() === modId
                        )?.model_name || modId;
                      return (
                        <div
                          key={modId}
                          className="inline-flex items-center h-7 px-3 bg-white border border-gray-200 rounded-full shadow-sm text-xs whitespace-nowrap flex-shrink-0"
                        >
                          <span className="text-gray-600">{modName}</span>
                          <button
                            onClick={() => toggleModel(s.manId, modId)}
                            className="ml-2 w-4 h-4 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-red-100 hover:text-red-500 transition-colors"
                          >
                            <span className="text-[10px] font-bold leading-none mb-[1px]">
                              ×
                            </span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4 -mx-4 md:mx-0">
            <ProductList
              products={products}
              isLoading={isSearching}
              manufacturers={manufacturers}
              availableModels={availableModels}
              categories={categories}
              currencyId={params.CurrencyID || 3}
            />
          </div>
        </main>
      </div>
    </div>
  );
};
