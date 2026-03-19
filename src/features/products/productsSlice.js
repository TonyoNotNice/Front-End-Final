import { createSlice } from '@reduxjs/toolkit';
import { plantsData } from '../../data/plantsData';

const initialState = {
  items: plantsData,
  filteredItems: plantsData,
  categories: ['All', ...new Set(plantsData.map(plant => plant.category))],
  selectedCategory: 'All',
  loading: false,
  error: null
};

export const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    filterByCategory: (state, action) => {
      const category = action.payload;
      state.selectedCategory = category;
      
      if (category === 'All') {
        state.filteredItems = state.items;
      } else {
        state.filteredItems = state.items.filter(
          item => item.category === category
        );
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    }
  },
});

export const { filterByCategory, setLoading, setError } = productsSlice.actions;

export const selectAllProducts = (state) => state.products.items;
export const selectFilteredProducts = (state) => state.products.filteredItems;
export const selectCategories = (state) => state.products.categories;
export const selectSelectedCategory = (state) => state.products.selectedCategory;

export default productsSlice.reducer;