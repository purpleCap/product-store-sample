import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

interface ProductState {
  loading: boolean;
  list: Product[];
  error: string | null;
}

const initialState: ProductState = {
  loading: false,
  list: [],
  error: '',
};

export const fetchProductsData = createAsyncThunk<
  Product[],          
  void,              
  { rejectValue: string }
>(
  'product/fetchProductItems',
  async (_, { rejectWithValue }) => {
    console.log("Testing fetchProductsData thunk")
    try {
      const response = await fetch('https://fakestoreapi.com/products');
      if (!response.ok) {
        throw new Error('Server error');
      }

      const data = await response.json();
      console.log(data)
      return data as Product[];
    } catch (err) {
      return rejectWithValue(err instanceof Error ? err.message : 'Failed to fetch products');
    }
  }
);

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProductsData.pending, (state) => {
        state.loading = true;
        state.error = '';
      })
      .addCase(fetchProductsData.fulfilled, (state, action: PayloadAction<Product[]>) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchProductsData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Something went wrong';
      });
  }
});

interface RootState {
  products: ProductState;
}

export const getAllProducts = (state: RootState) => state.products.list;
export const getProductLoadingState = (state: RootState) => state.products.loading;
export const getProductError = (state: RootState) => state.products.error;

export default productSlice.reducer;