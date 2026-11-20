import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

/**
 * Shared Mr Facility backend (the same NestJS API the admin app uses).
 * NEXT_PUBLIC_API_URL includes the `/api` prefix, e.g. http://localhost:5000/api.
 * It is inlined at build time (NEXT_PUBLIC_), so a change needs a rebuild.
 *
 * Owner, 20 Nov: the live site (Vercel) was built without NEXT_PUBLIC_API_URL, so demo requests
 * only went out by e-mail and never reached Super Admin › Application Requests, and Terms /
 * Privacy never loaded from the CMS. A production build now falls back to the live API;
 * NEXT_PUBLIC_API_URL still wins when it is set. Local `next dev` keeps the old behaviour.
 */
const LIVE_API_URL = "https://server.mrfacility.in/api";

/** The backend base URL ("" = no backend: the website uses only its own routes) */
export const API_BASE_URL: string =
  (process.env.NEXT_PUBLIC_API_URL ?? "").trim() ||
  (process.env.NODE_ENV === "production" ? LIVE_API_URL : "");

export const baseApi = createApi({
  reducerPath: "api",
  // baseQuery: fetchBaseQuery({ baseUrl: process.env.NEXT_PUBLIC_API_URL ?? "" }), — Owner, 20 Nov: see API_BASE_URL
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: () => ({}),
});

/** False when there is no backend URL: the website then uses only its own routes. */
// export const isBackendApiConfigured = (): boolean =>
//   (process.env.NEXT_PUBLIC_API_URL ?? "").trim() !== ""; — Owner, 20 Nov: see API_BASE_URL
export const isBackendApiConfigured = (): boolean => API_BASE_URL !== "";
