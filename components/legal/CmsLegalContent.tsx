"use client";

import React, { useMemo } from "react";
import { isBackendApiConfigured } from "@/store/services/baseApi";
import {
  CMS_APP_TYPE,
  useGetLatestPrivacyQuery,
  useGetLatestTermsQuery,
  type LegalDocumentRecord,
} from "@/store/services/cmsApi";
import { sanitizeHtml } from "@/lib/sanitizeHtml";

interface CmsLegalContentProps {
  kind: "terms" | "privacy";
  /** The page's original static text: shown when the request fails or nothing is Published. */
  children: React.ReactNode;
}

function formatDate(value?: string): string {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function hasText(html: string): boolean {
  return html.replace(/<[^>]*>/g, "").replace(/&nbsp;/g, " ").trim() !== "" || /<img\b/i.test(html);
}

function isUsable(doc: LegalDocumentRecord | null | undefined): doc is LegalDocumentRecord {
  return !!doc && doc.status === "Published" && typeof doc.content === "string" && hasText(doc.content);
}

function LegalSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="animate-pulse">
      <div className="mt-3 h-4 w-64 rounded bg-slate-200" />
      <div className="mt-10 space-y-10">
        {[0, 1, 2].map((i) => (
          <div key={i} className="space-y-3">
            <div className="h-5 w-56 rounded bg-slate-200" />
            <div className="h-3.5 w-full rounded bg-slate-200" />
            <div className="h-3.5 w-11/12 rounded bg-slate-200" />
            <div className="h-3.5 w-4/5 rounded bg-slate-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Typography for the CMS HTML, matching the static sections (h2 = text-lg bold slate-900, body slate-600).
const CMS_HTML_CLASSES = [
  "mt-10 text-sm leading-relaxed text-slate-600 break-words",
  "[&_h1]:text-xl [&_h1]:font-bold [&_h1]:text-slate-900 [&_h1]:mt-10 [&_h1]:mb-3",
  "[&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mt-10 [&_h2]:mb-3",
  "[&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-900 [&_h3]:mt-6 [&_h3]:mb-2",
  "[&_h4]:font-semibold [&_h4]:text-slate-900 [&_h4]:mt-4 [&_h4]:mb-2",
  "[&_p]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:my-3 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:my-3",
  "[&_li]:my-1.5 [&_strong]:text-slate-900 [&_b]:text-slate-900",
  "[&_a]:text-[#151B6B] [&_a]:underline [&_a]:underline-offset-2",
  "[&_blockquote]:border-l-4 [&_blockquote]:border-slate-200 [&_blockquote]:pl-4 [&_blockquote]:italic",
  "[&_table]:w-full [&_table]:my-4 [&_td]:border [&_td]:border-slate-200 [&_td]:p-2 [&_th]:border [&_th]:border-slate-200 [&_th]:p-2 [&_th]:text-left",
  "[&_img]:max-w-full [&_img]:h-auto [&_hr]:my-8 [&_hr]:border-slate-200",
  "[&>*:first-child]:mt-0",
].join(" ");

/**
 * Terms / Privacy body loaded from the admin CMS (same documents as the Admin Platform,
 * appType "Admin App"). Falls back to the page's static text (children).
 */
export default function CmsLegalContent({ kind, children }: CmsLegalContentProps) {
  const skip = !isBackendApiConfigured();
  const termsQuery = useGetLatestTermsQuery(CMS_APP_TYPE, { skip: skip || kind !== "terms" });
  const privacyQuery = useGetLatestPrivacyQuery(CMS_APP_TYPE, { skip: skip || kind !== "privacy" });
  const { data, isLoading, isError } = kind === "terms" ? termsQuery : privacyQuery;

  const doc = isUsable(data) ? data : null;
  // sanitizeHtml needs DOMParser; data only exists after the client-side fetch.
  const html = useMemo(() => (doc ? sanitizeHtml(doc.content) : ""), [doc]);

  if (skip) return <>{children}</>;
  if (isLoading) return <LegalSkeleton />;
  if (isError || !doc || !html) return <>{children}</>;

  const updated = formatDate(doc.effectiveDate || doc.updatedAt);
  const meta = [updated && `Last updated ${updated}`, doc.version && `Version ${doc.version}`]
    .filter(Boolean)
    .join(" • ");

  return (
    <>
      {meta && <p className="mt-2 text-sm text-slate-500">{meta}</p>}
      <div className={CMS_HTML_CLASSES} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
