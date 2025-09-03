import { configureStore } from "@reduxjs/toolkit";
import { postsApi } from "./services/posts";

export const store = configureStore({
  reducer: {
    // Add your reducers here
    [postsApi.reducerPath]: postsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(postsApi.middleware),
});
