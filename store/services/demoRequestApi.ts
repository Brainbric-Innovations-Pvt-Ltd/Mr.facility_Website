import { baseApi } from "./baseApi";

/** Body of POST /public/demo-requests: exactly the website demo form's `formData` keys. */
export interface DemoRequestBody {
  name: string;
  email: string;
  phone: string;
  company: string;
  sitesCount: string; // label as shown, e.g. "1 - 5 Sites"
  workforceSize: string; // label as shown, e.g. "50 - 250 Employees"
}

/**
 * 201 = new request saved. 200 = the same e-mail already has a PENDING request
 * from the last 24 h, which is returned again (no new row).
 */
export interface DemoRequestResponse {
  success: true;
  requestId: string; // "REQ-2026-0007"
  emailSent: boolean; // a mail failure does not fail the request
  message: string;
}

// Errors: 400 (validation) / 429 (5 per IP per hour) with `{ message: string | string[] }`.
// See D:\TOT\BACKEND_PLATFORM_ONBOARDING.md section 2.
export const demoRequestApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    submitDemoRequest: build.mutation<DemoRequestResponse, DemoRequestBody>({
      query: (body) => ({
        url: "/public/demo-requests",
        method: "POST",
        body,
      }),
    }),
  }),
});

export const { useSubmitDemoRequestMutation } = demoRequestApi;
