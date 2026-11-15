import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

/** RTK Query `.unwrap()` rejects with a FetchBaseQueryError (has `status`) or a SerializedError. */
export function isFetchBaseQueryError(err: unknown): err is FetchBaseQueryError {
  return typeof err === "object" && err !== null && "status" in err;
}

function isSerializedError(err: unknown): err is SerializedError {
  return typeof err === "object" && err !== null && "message" in err && !("status" in err);
}

/** Text of the backend's NestJS error body `{ message: string | string[] }`. */
function messageFromBody(data: unknown): string {
  if (typeof data === "string") return data.trim();
  if (typeof data === "object" && data !== null && "message" in data) {
    const message = (data as { message: unknown }).message;
    if (typeof message === "string") return message.trim();
    if (Array.isArray(message)) {
      return message.filter((m): m is string => typeof m === "string").join(", ").trim();
    }
  }
  return "";
}

/**
 * True when the backend is reachable but the route is not deployed yet.
 * NestJS answers: 404 `{ message: "Cannot POST /api/public/demo-requests" }`.
 * A plain Express HTML 404 page ("<pre>Cannot POST …</pre>") cannot be parsed as JSON,
 * so it arrives as PARSING_ERROR with originalStatus 404 and is treated the same way.
 */
export function isRouteMissingError(err: unknown): boolean {
  if (!isFetchBaseQueryError(err)) return false;
  if (err.status === 404) return messageFromBody(err.data).startsWith("Cannot POST");
  if (err.status === "PARSING_ERROR") {
    return err.originalStatus === 404 && err.data.includes("Cannot POST");
  }
  return false;
}

/** The request never got a response: backend down, DNS / CORS failure, offline. */
export function isNetworkError(err: unknown): boolean {
  return isFetchBaseQueryError(err) && err.status === "FETCH_ERROR";
}

/** Readable message for the form's error box (400 / 429 / 500 …). */
export function getApiErrorMessage(
  err: unknown,
  fallback = "Failed to submit demo request. Please try again.",
): string {
  if (isFetchBaseQueryError(err)) {
    if (typeof err.status === "number") return messageFromBody(err.data) || fallback;
    return fallback; // PARSING_ERROR / TIMEOUT_ERROR / CUSTOM_ERROR: no usable backend message
  }
  if (isSerializedError(err)) return err.message || fallback;
  if (err instanceof Error) return err.message || fallback;
  return fallback;
}
