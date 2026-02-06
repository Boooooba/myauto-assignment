import type {
  CarModel,
  Manufacturer,
  Product,
  Category,
} from './types/search.types';
import { MobileProductCard } from './components/MobileProductCard';
import { DesktopProductCard } from './components/DesktopProductCard';
import { Currency } from './types/enums';

interface ProductCardProps {
  product: Product;
  manufacturers: Manufacturer[];
  availableModels: CarModel[];
  categories?: Category[];
  currencyId?: number;
}

export const ProductCard = ({
  product,
  manufacturers,
  availableModels,
  categories = [],
  currencyId = Currency.GEL,
}: ProductCardProps) => {
  return (
    <>
      <div className="block md:hidden">
        <MobileProductCard
          product={product}
          manufacturers={manufacturers}
          availableModels={availableModels}
          categories={categories}
          currencyId={currencyId}
        />
      </div>
      <div className="hidden md:block">
        <DesktopProductCard
          product={product}
          manufacturers={manufacturers}
          availableModels={availableModels}
          currencyId={currencyId}
        />
      </div>
    </>
  );
};
