import type {
  Manufacturer,
  Product,
  CarModel,
  Category,
} from '../search/types/search.types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
  isLoading: boolean;
  manufacturers: Manufacturer[];
  availableModels: CarModel[];
  currencyId: number;
  categories: Category[];
}

export const ProductList = ({
  products,
  isLoading,
  manufacturers,
  availableModels,
  categories,
  currencyId,
}: ProductListProps) => {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white h-40 rounded-xl animate-pulse border border-gray-100"
          />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-xl p-10 text-center border border-gray-100">
        <p className="text-gray-500">განცხადებები არ მოიძებნა</p>
      </div>
    );
  }

  return (
    <div className="space-y-0 md:space-y-3">
      {products.map((product) => (
        <ProductCard
          key={product.car_id}
          product={product}
          manufacturers={manufacturers}
          availableModels={availableModels}
          categories={categories}
          currencyId={currencyId}
        />
      ))}
    </div>
  );
};
