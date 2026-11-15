import { configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@/store/services/baseApi";

// Same data layer as the admin app (TOT_Hygiene_Admin/store/store.ts).
// Endpoints are added to baseApi with injectEndpoints (store/services/*Api.ts).
export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
