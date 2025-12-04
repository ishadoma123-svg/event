// src/store.js
import { configureStore } from "@reduxjs/toolkit";
import venueReducer from "./redux/venueSlice";
import addonsReducer from "./redux/addonsSlice";
import mealsReducer from "./redux/mealsSlice";

export const store = configureStore({
  reducer: {
    venue: venueReducer,
    addons: addonsReducer,
    meals: mealsReducer,
  },
});
