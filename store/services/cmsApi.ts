import { baseApi } from "./baseApi";

/**
 * Same public CMS routes the admin app reads in My Profile
 * (TOT_Hygiene_Admin/store/services/cmsApi.ts → useGetLatestTermsQuery("Admin App")).
 * Backend: Mr.facility_Backend/src/cms/cms.controller.ts, both routes are @Public() (no token).
 * They return the newest row with status "Published" for the appType, or an empty body
 * (→ null) when nothing is published.
 */
export const CMS_APP_TYPE = "Admin App";

export interface LegalDocumentRecord {
  id: number;
  termsId?: string;
  privacyId?: string;
  appType: string;
  title: string;
  content: string; // rich-text HTML from the admin CMS editor — sanitize before rendering
  version: string;
  effectiveDate: string;
  status: "Draft" | "Published" | string;
  updatedAt: string;
}

export const cmsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    // GET /cms/terms/latest?appType=Admin%20App
    getLatestTerms: build.query<LegalDocumentRecord | null, string>({
      query: (appType) => `/cms/terms/latest?appType=${encodeURIComponent(appType)}`,
      keepUnusedDataFor: 300,
    }),
    // GET /cms/privacy/latest?appType=Admin%20App
    getLatestPrivacy: build.query<LegalDocumentRecord | null, string>({
      query: (appType) => `/cms/privacy/latest?appType=${encodeURIComponent(appType)}`,
      keepUnusedDataFor: 300,
    }),
  }),
});

export const { useGetLatestTermsQuery, useGetLatestPrivacyQuery } = cmsApi;
