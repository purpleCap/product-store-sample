import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from './productsSlice';

type WishListState = Product;

const initialState: WishListState[] = [];

const wishListSlice = createSlice({
  name: 'wishList',
  initialState,
  reducers: {
    addWishListItem: (state, action: PayloadAction<Product>) => {
      const exists = state.find((item: Product) => item.id === action.payload.id);
      if (!exists) {
        state.push(action.payload);
      }
    },
    removeWishListItem: (state, action: PayloadAction<Product>) => {
        return state.filter((item) => item.id !== action.payload.id);
    },
  },
});

export const { addWishListItem, removeWishListItem } = wishListSlice.actions;

// Selector
export const getWishList = (state: { wishList: WishListState[] }) => state.wishList;

export default wishListSlice.reducer;