"use client";

// Owner, 4 Dec: "Mobile Apps" section — the Client app and the Employee app, with a toggle between the
// two, phone mockups of real screens and a Google Play button for each. Play links: lib/appLinks.ts.

import React, { useState } from "react";
import Image from "next/image";
import {
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CircleCheck,
  ClipboardList,
  FileSpreadsheet,
  HardHat,
  LayoutDashboard,
  LifeBuoy,
  ListChecks,
  MapPinned,
  Package,
  Receipt,
  ScanFace,
  Smartphone,
  UserRound,
  Users,
  UsersRound,
  Wallet,
} from "lucide-react";
import { APP_NAMES, PLAY_STORE_LINKS } from "@/lib/appLinks";

type AppId = "client" | "employee";

interface AppScreen {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** true = raw phone screen, drawn inside a CSS phone frame; false = ready-made store image */
  framed: boolean;
}

interface AppFeature {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
}

interface AppInfo {
  id: AppId;
  tab: string;
  name: string;
  audience: string;
  summary: string;
  roles?: { label: string; icon: React.ComponentType<{ className?: string }> }[];
  features: AppFeature[];
  screens: AppScreen[];
  playLink: string;
  badgeTitle: string;
  badgeText: string;
}

const APPS: AppInfo[] = [
  {
    id: "client",
    tab: "Client App",
    name: APP_NAMES.client,
    audience: "For facility owners & site managers",
    summary:
      "Follow your site from anywhere: today's work, the people on duty, stock, support tickets and billing — all live from the same Mr Facility platform your service team uses.",
    features: [
      {
        icon: LayoutDashboard,
        title: "Live Site Dashboard",
        desc: "Today's tasks, staff attendance, inventory, tickets and billing at a glance.",
      },
      {
        icon: Users,
        title: "Manpower & Roster",
        desc: "Shift roster, who is present or absent, and replacements.",
      },
      {
        icon: ClipboardList,
        title: "Tasks & Training",
        desc: "Cleaning and maintenance tasks plus trainings held for your site staff.",
      },
      {
        icon: LifeBuoy,
        title: "Support Tickets",
        desc: "Raise Manpower, Quality and Report requests and follow every ticket.",
      },
      {
        icon: Receipt,
        title: "Invoices",
        desc: "Read, download and share your invoices as PDF.",
      },
      {
        icon: FileSpreadsheet,
        title: "Reports",
        desc: "Task, Manpower and Inventory reports as PDF or Excel.",
      },
      {
        icon: Package,
        title: "Site Inventory",
        desc: "Check stock, request products or a restock and confirm deliveries.",
      },
      {
        icon: Bell,
        title: "Instant Notifications",
        desc: "Push alerts for task, ticket and stock updates.",
      },
    ],
    screens: [
      {
        src: "/apps/client-ticket.png",
        alt: "Mr Facility Client Portal app: ticket details with priority, staff needed, shift and status",
        caption: "Every request in detail",
        width: 900,
        height: 1600,
        framed: false,
      },
      {
        src: "/apps/client-manpower.png",
        alt: "Mr Facility Client Portal app: manpower roster of the site",
        caption: "Manpower & roster",
        width: 900,
        height: 1600,
        framed: false,
      },
      {
        src: "/apps/client-invoices.png",
        alt: "Mr Facility Client Portal app: invoices list",
        caption: "Invoices",
        width: 900,
        height: 1600,
        framed: false,
      },
      {
        src: "/apps/client-sign-in.png",
        alt: "Mr Facility Client Portal app: secure sign-in screen",
        caption: "Secure sign-in",
        width: 900,
        height: 1600,
        framed: false,
      },
      {
        src: "/apps/client-splash.jpg",
        alt: "Mr Facility Client Portal app: launch screen",
        caption: "Client Portal",
        width: 720,
        height: 1600,
        framed: true,
      },
    ],
    playLink: PLAY_STORE_LINKS.client,
    badgeTitle: "One Site, Live",
    badgeText: "Tasks • Staff • Stock • Billing",
  },
  {
    id: "employee",
    tab: "Employee App",
    name: APP_NAMES.employee,
    audience: "For employees, executives & supervisors",
    summary:
      "Attendance and day-to-day site work in one app. Every role sees just what it needs, and everything syncs straight to the admin platform for payroll and reports.",
    roles: [
      { label: "Employee", icon: UserRound },
      { label: "Executive", icon: BriefcaseBusiness },
      { label: "Supervisor", icon: HardHat },
    ],
    features: [
      {
        icon: ScanFace,
        title: "Face Check-in / Check-out",
        desc: "Office, Field or Site attendance verified with a geofence check.",
      },
      {
        icon: CalendarDays,
        title: "Attendance Calendar",
        desc: "Monthly present, absent, leave and half-day summary.",
      },
      {
        icon: ListChecks,
        title: "Leave",
        desc: "Apply for leave and track its status.",
      },
      {
        icon: Wallet,
        title: "Payslips",
        desc: "View, download and share payslips.",
      },
      {
        icon: ClipboardList,
        title: "Today's Site Tasks",
        desc: "Supervisors update site tasks and record stock use.",
      },
      {
        icon: UsersRound,
        title: "Team Attendance",
        desc: "Supervisors mark team attendance; executives mark team manpower.",
      },
      {
        icon: MapPinned,
        title: "Site Visits & Trainings",
        desc: "Executives log site visits and record staff trainings.",
      },
      {
        icon: LifeBuoy,
        title: "Support",
        desc: "Help centre and support tickets.",
      },
    ],
    screens: [
      {
        src: "/apps/employee-attendance.jpg",
        alt: "Mr Facility Employee Portal app: My Attendance with face check-in and monthly summary",
        caption: "My Attendance",
        width: 800,
        height: 1600,
        framed: true,
      },
      {
        src: "/apps/employee-more.jpg",
        alt: "Mr Facility Employee Portal app: More menu with leave, payslip, tasks and support",
        caption: "Leave, payslips, tasks & support",
        width: 800,
        height: 1600,
        framed: true,
      },
      {
        src: "/apps/employee-splash.jpg",
        alt: "Mr Facility Employee Portal app: launch screen",
        caption: "Employee Portal",
        width: 800,
        height: 1600,
        framed: true,
      },
    ],
    playLink: PLAY_STORE_LINKS.employee,
    badgeTitle: "Face + Geofence",
    badgeText: "Attendance synced to payroll",
  },
];

/** Google Play mark (four-colour triangle) */
function PlayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path fill="#00D7FE" d="M3.6 1.8 13.4 12 3.6 22.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2z" />
      <path fill="#FFCE00" d="m16.8 8.6 3.6 2.1c.9.5.9 2.1 0 2.6l-3.6 2.1L13.4 12z" />
      <path fill="#00F076" d="M3.6 1.8c.3-.2.8-.2 1.2 0l12 6.8-3.4 3.4z" />
      <path fill="#FF3A44" d="m13.4 12 3.4 3.4-12 6.8c-.4.2-.9.2-1.2 0z" />
    </svg>
  );
}

export function GooglePlayButton({ href, appName }: { href: string; appName: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Get ${appName} on Google Play`}
      className="group inline-flex items-center gap-3 rounded-2xl border border-white/20 bg-black px-5 py-3 text-white shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00A651] hover:shadow-[0_14px_30px_rgba(0,166,81,0.25)]"
    >
      <PlayMark className="h-7 w-7 shrink-0" />
      <span className="flex flex-col leading-none text-left">
        <span className="text-[10px] font-medium uppercase tracking-[0.12em] text-white/75">Get it on</span>
        <span className="mt-1 text-lg font-semibold tracking-tight">Google Play</span>
      </span>
    </a>
  );
}

/** One screen: a store image as a rounded card, or a raw screen inside a CSS phone frame */
function ScreenShot({ screen, priority = false }: { screen: AppScreen; priority?: boolean }) {
  const img = (
    <Image
      src={screen.src}
      alt={screen.alt}
      width={screen.width}
      height={screen.height}
      priority={priority}
      sizes="(max-width: 640px) 220px, 280px"
      className="block h-auto w-full"
    />
  );

  if (!screen.framed) {
    return (
      <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-white/15 shadow-[0_30px_60px_rgba(5,8,40,0.55)]">
        {img}
      </div>
    );
  }

  return (
    <div className="relative rounded-[2.1rem] bg-[#0B0F2E] p-[7px] ring-1 ring-white/20 shadow-[0_30px_60px_rgba(5,8,40,0.55)]">
      {/* side buttons */}
      <span className="absolute -right-[3px] top-24 h-12 w-[3px] rounded-r bg-[#0B0F2E]" />
      <span className="absolute -left-[3px] top-20 h-8 w-[3px] rounded-l bg-[#0B0F2E]" />
      <div className="relative overflow-hidden rounded-[1.7rem] bg-white">
        {/* camera notch */}
        <span className="absolute left-1/2 top-2 z-10 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#0B0F2E]" />
        {img}
      </div>
    </div>
  );
}

export default function MobileApps() {
  const [activeId, setActiveId] = useState<AppId>("client");
  const [screenIndex, setScreenIndex] = useState(0);

  const app = APPS.find((a) => a.id === activeId) ?? APPS[0];
  const current = app.screens[screenIndex] ?? app.screens[0];
  const behind = app.screens[(screenIndex + 1) % app.screens.length];

  const selectApp = (id: AppId) => {
    setActiveId(id);
    setScreenIndex(0);
  };

  return (
    <section id="mobile-apps" className="relative overflow-hidden bg-white py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - same pattern as the other sections */}
        <div className="reveal-section mb-8 sm:mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#00A651]">Mobile Apps</span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#151B6B] sm:text-4xl lg:text-5xl">
              Run the Site.
              <br />
              <span className="text-slate-900">Right From Your Phone.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600 sm:text-base md:text-right">
            Two Android apps connected live to the Mr Facility platform: one for your clients, one for your
            workforce.
          </p>
        </div>

        {/* Navy stage */}
        <div className="reveal-card relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#151B6B] via-[#1A2180] to-[#0E1248] px-4 py-8 sm:rounded-[2rem] sm:px-10 sm:py-12 lg:px-14 lg:py-14">
          {/* ambient glows + dotted grid */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#00A651]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-[#2A3290]/60 blur-3xl" />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
              backgroundSize: "22px 22px",
            }}
          />

          {/* App toggle */}
          <div className="relative z-10 flex justify-center lg:justify-start">
            <div
              role="tablist"
              aria-label="Choose an app"
              className="inline-flex w-full max-w-sm rounded-2xl border border-white/15 bg-white/10 p-1.5 backdrop-blur-sm sm:w-auto"
            >
              {APPS.map((a) => {
                const selected = a.id === activeId;
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="tab"
                    id={`mobile-app-tab-${a.id}`}
                    aria-selected={selected}
                    aria-controls="mobile-app-panel"
                    onClick={() => selectApp(a.id)}
                    className={`flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-all duration-200 cursor-pointer sm:flex-none sm:gap-2 sm:px-6 sm:text-sm ${
                      selected
                        ? "bg-white text-[#151B6B] shadow-md"
                        : "text-white/75 hover:bg-white/10 hover:!text-white"
                    }`}
                  >
                    <Smartphone className="h-4 w-4" />
                    {a.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div
            id="mobile-app-panel"
            role="tabpanel"
            aria-labelledby={`mobile-app-tab-${app.id}`}
            className="relative z-10 mt-8 grid items-center gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-12"
          >
            {/* Phones */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto w-[210px] sm:w-[250px] lg:w-[270px]">
                {/* screen behind, tilted */}
                {behind && behind.src !== current.src && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-6 origin-bottom-left translate-x-[30%] rotate-[7deg] scale-[0.86] opacity-45 sm:translate-x-[42%]"
                  >
                    <div key={`behind-${behind.src}`} className="app-screen-in">
                      <ScreenShot screen={behind} />
                    </div>
                  </div>
                )}

                <div key={current.src} className="app-screen-in relative z-10">
                  <ScreenShot screen={current} />
                </div>

                {/* floating badge, like the hero card */}
                <div className="absolute -bottom-5 -left-4 z-20 flex items-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-black/20 backdrop-blur-md sm:-left-12">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#00A651]/10 text-[#00A651]">
                    <CircleCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">{app.badgeTitle}</p>
                    <p className="text-[10px] text-slate-500">{app.badgeText}</p>
                  </div>
                </div>
              </div>

              {/* screen picker */}
              <div className="mt-10 flex flex-col items-center gap-3">
                <p className="text-xs font-semibold text-white/80" aria-live="polite">
                  {current.caption}
                </p>
                <div className="flex flex-wrap justify-center gap-2">
                  {app.screens.map((s, i) => {
                    const selected = i === screenIndex;
                    return (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setScreenIndex(i)}
                        aria-label={`Show screen: ${s.caption}`}
                        aria-pressed={selected}
                        className={`relative h-14 w-8 overflow-hidden rounded-lg transition-all duration-200 cursor-pointer ${
                          selected
                            ? "ring-2 ring-[#00A651] ring-offset-2 ring-offset-[#151B6B]"
                            : "opacity-60 ring-1 ring-white/25 hover:opacity-100"
                        }`}
                      >
                        <Image src={s.src} alt="" fill sizes="32px" className="object-cover object-top" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white p-2 shadow-md">
                  <Image src="/logo.png" alt="" width={40} height={40} className="h-auto w-full" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{app.name}</h3>
                  <p className="text-xs font-medium text-emerald-300 sm:text-sm">{app.audience}</p>
                </div>
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">{app.summary}</p>

              {app.roles && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {app.roles.map((r) => {
                    const RoleIcon = r.icon;
                    return (
                      <span
                        key={r.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-white"
                      >
                        <RoleIcon className="h-3.5 w-3.5 text-emerald-300" />
                        {r.label}
                      </span>
                    );
                  })}
                </div>
              )}

              <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {app.features.map((f) => {
                  const Icon = f.icon;
                  return (
                    <li
                      key={f.title}
                      className="flex gap-3 rounded-2xl border border-white/10 bg-white/[0.06] p-3.5 transition-colors duration-200 hover:border-[#00A651]/50 hover:bg-white/[0.09]"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#00A651]/15 text-emerald-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm font-semibold text-white">{f.title}</h4>
                        <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{f.desc}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-7 flex flex-col items-center gap-3 sm:flex-row sm:gap-5 lg:items-center">
                <GooglePlayButton href={app.playLink} appName={app.name} />
                <p className="text-center text-xs leading-relaxed text-slate-400 sm:text-left">
                  Free on Android.
                  <br className="hidden sm:block" /> Sign in with the account shared by your administrator.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
