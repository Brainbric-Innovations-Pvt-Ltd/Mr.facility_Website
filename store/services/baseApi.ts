import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

/**
 * Shared Mr Facility backend (the same NestJS API the admin app uses).
 * NEXT_PUBLIC_API_URL includes the `/api` prefix, e.g. http://localhost:5000/api.
 * It is inlined at build time (NEXT_PUBLIC_), so a change needs a rebuild.
 */
export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "" }),
  endpoints: () => ({}),
});

/** False when NEXT_PUBLIC_API_URL is empty / unset: the website then uses only its own routes. */
export const isBackendApiConfigured = (): boolean =>
  (process.env.NEXT_PUBLIC_API_URL ?? "").trim() !== "";
