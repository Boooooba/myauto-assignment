const API_BASE = 'https://api2.myauto.ge/ka';
const STATIC_BASE = 'https://static.my.ge/myauto/js';

export const searchService = {
  getManufacturers: async () => {
    const response = await fetch(`${STATIC_BASE}/mans.json`);
    return response.json();
  },

  getCategories: async () => {
    const response = await fetch(`${API_BASE}/cats/get`);
    const result = await response.json();
    return result.data;
  },

  getModels: async (manId: string) => {
    const response = await fetch(`${API_BASE}/getManModels?man_id=${manId}`);
    const result = await response.json();
    return result.data;
  },

  getProducts: async (queryString: string) => {
    const response = await fetch(`${API_BASE}/products?${queryString}`);
    const result = await response.json();
    return result.data;
  }
};