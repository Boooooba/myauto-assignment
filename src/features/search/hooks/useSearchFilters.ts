import { useState, useEffect } from 'react';
import type {
  SearchParams,
  SelectedGroup,
  CarModel,
  Product,
  Manufacturer,
  Category,
} from '../types/search.types';
import { formatMansQuery } from '../utils/formatters';
import { searchService } from '../../../api/searchService';

export const useSearchFilters = () => {
  const [params, setParams] = useState<SearchParams>({
    ForRent: 0,
    Mans: '',
    Cats: '',
    Period: '',
    SortOrder: 1,
    Page: 1,
  });

  const [selections, setSelections] = useState<SelectedGroup[]>([]);
  const [availableModels, setAvailableModels] = useState<CarModel[]>([]);
  const [isLoadingModels, setIsLoadingModels] = useState(false);

  const [products, setProducts] = useState<Product[]>([]);
  const [isSearching, setIsSearching] = useState(false);

  const [manufacturers, setManufacturers] = useState<Manufacturer[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const mansString = formatMansQuery(selections);
    setParams((prev) => ({ ...prev, Mans: mansString, Page: 1 }));
  }, [selections]);

  useEffect(() => {
    const loadInitialData = async () => {
      try {
        const [mans, cats] = await Promise.all([
          searchService.getManufacturers(),
          searchService.getCategories(),
        ]);
        setManufacturers(mans);
        setCategories(cats);
      } catch (error) {
        console.error('Failed to load initial data', error);
      }
    };
    loadInitialData();
  }, []);

  useEffect(() => {
    const fetchAllModels = async () => {
      if (selections.length === 0) {
        setAvailableModels([]);
        return;
      }

      setIsLoadingModels(true);
      try {
        const promises = selections.map((s) =>
          searchService.getModels(s.manId)
        );
        const results = await Promise.all(promises);
        setAvailableModels(results.flat());
      } catch (error) {
        console.error('Failed to fetch models', error);
      } finally {
        setIsLoadingModels(false);
      }
    };

    fetchAllModels();
  }, [selections.map((s) => s.manId).join(',')]);

  useEffect(() => {
    handleSearch();
  }, [params.SortOrder, params.Period]);

  const toggleManufacturer = (manId: string, manName: string) => {
    setSelections((prev) => {
      const exists = prev.find((s) => s.manId === manId);
      if (exists) {
        return prev.filter((s) => s.manId !== manId);
      }
      return [...prev, { manId, manName, modelIds: [] }];
    });
  };

  const toggleModel = (manId: string, modelId: string) => {
    setSelections((prev) =>
      prev.map((group) => {
        if (group.manId === manId) {
          const isSelected = group.modelIds.includes(modelId);
          return {
            ...group,
            modelIds: isSelected
              ? group.modelIds.filter((id) => id !== modelId)
              : [...group.modelIds, modelId],
          };
        }
        return group;
      })
    );
  };

  const handleSearch = async () => {
    setIsSearching(true);
    try {
      const cleanParams = Object.entries(params).reduce(
        (acc, [key, value]) => {
          if (value !== undefined && value !== null && value !== '') {
            acc[key] = String(value);
          }
          return acc;
        },
        {} as Record<string, string>
      );

      const queryString = new URLSearchParams(cleanParams).toString();

      const data = await searchService.getProducts(queryString);
      setProducts(data.items || []);
    } catch (error) {
      console.error('Search failed', error);
    } finally {
      setIsSearching(false);
    }
  };

  const setFilter = (
    key: keyof SearchParams,
    value: SearchParams[keyof SearchParams]
  ) => {
    setParams((prev) => ({
      ...prev,
      [key]: value,
      Page: 1,
    }));
  };

  return {
    params,
    setFilter,
    setParams,
    selections,
    toggleManufacturer,
    toggleModel,
    availableModels,
    isLoadingModels,
    products,
    isSearching,
    handleSearch,
    manufacturers,
    categories,
  };
};
