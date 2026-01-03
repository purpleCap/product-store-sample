import { createSlice } from "@reduxjs/toolkit";

const activeTab = createSlice({
    name:'activeTab',
    initialState:{
        currentTab:'all',
     },
    reducers: {
        setActiveTab : (state,action) => {state.currentTab = action.payload},
    }
})

interface RootState {
    activeTab: {
        currentTab: string;
    };
  }

export const getCurrentTab = (state: RootState) => state.activeTab.currentTab;
export const setCurrentTab  = activeTab.actions.setActiveTab;


export default activeTab.reducer;