import { configureStore } from '@reduxjs/toolkit'
import productsReducer from './slices/productsSlice'
import wishListReducer from './slices/wishListSlice'
import activeTabReducer from './slices/activeTabSlice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    wishList: wishListReducer,
    activeTab: activeTabReducer,
  },
});
