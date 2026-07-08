import { configureStore } from "@reduxjs/toolkit";
import employeeReducer from "./employeeSlice";
import loggerMiddleware from "./loggerMiddleware";

export const store = configureStore({
  reducer: {
    employee: employeeReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});