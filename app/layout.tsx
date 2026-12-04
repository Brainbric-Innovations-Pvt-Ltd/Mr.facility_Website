import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Providers from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Google Tag Manager container (Google Analytics is configured inside it). */
const GTM_ID = "GTM-NBRW87WH";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151B6B",
};

export const metadata: Metadata = {
  title: "MR Facility | Smart Facility & Workforce Management",
  // Owner, 4 Dec: description now also names the customer module and the two mobile apps
  // description:
  //   "MR Facility is an all-in-one facility management platform for employee management, attendance, payroll, CRM, inventory, site management and task management.",
  description:
    "MR Facility is an all-in-one facility management platform for employee management, attendance, payroll, CRM, customer management, inventory, site management and task management, with Android apps for clients (Mr Facility Client Portal) and employees (Mr Facility Employee Portal).",
  keywords: [
    "facility management software",
    "workforce management",
    "facial attendance",
    "geofence attendance",
    "payroll software",
    "facility operations",
    "MR Facility",
    "site management",
    "task management software",
    // Owner, 4 Dec: customer module + mobile apps
    "customer management",
    "booking and invoice management",
    "facility management app",
    "employee attendance app",
    "face check-in app",
    "Mr Facility Client Portal",
    "Mr Facility Employee Portal",
  ],
  authors: [{ name: "MR Facility" }],
  // Google Search Console ownership (HTML tag method)
  verification: {
    google: "57XAf263Dtyr3SCJP3IKpfB-HGhsuLTdLN4a72VPaNE",
  },
  icons: {
    icon: [
      { url: "/logo.png", type: "image/png" },
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico" },
    ],
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-slate-50 text-slate-900 selection:bg-[#00A651] selection:text-white flex flex-col">
        {/* Google Tag Manager */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`}
        />
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* Redux (RTK Query) + TanStack Query, same as the admin app */}
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
