import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ProductState {
  list: any[];
  categories: string[];
}

const initialState: ProductState = {
  list: [],
  categories: [],
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts(state, action: PayloadAction<any[]>) {
      state.list = action.payload;
    },
    setCategories(state, action: PayloadAction<string[]>) {
      state.categories = action.payload;
    },
  },
});

export const { setProducts, setCategories } = productSlice.actions;
export default productSlice.reducer;