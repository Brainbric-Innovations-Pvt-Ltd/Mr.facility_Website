"use client";

import React from "react";
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  ClipboardList,
  Contact,
  Factory,
  FileSpreadsheet,
  House,
  Inbox,
  LayoutDashboard,
  Receipt,
  Star,
  Wrench,
  Package,
  ScanFace,
  Users,
  UsersRound,
  WalletCards,
} from "lucide-react";

interface SolutionsProps {
  onOpenDemo?: () => void;
}

export default function Solutions({ onOpenDemo }: SolutionsProps) {
  const handleExploreDemo = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onOpenDemo) {
      onOpenDemo();
    } else {
      const ctaSection = document.getElementById("cta");
      if (ctaSection) {
        ctaSection.scrollIntoView({ behavior: "smooth" });
      } else {
        window.location.href = "#cta";
      }
    }
  };

  const solutions = [
    {
      id: 1,
      title: "Employee Management",
      desc: "Manage white-collar and blue-collar employees from one centralized platform.",
      icon: Users,
      href: "#employee-management",
    },
    {
      id: 2,
      title: "Attendance Management",
      desc: "Track attendance with facial recognition and location-based verification.",
      icon: ScanFace,
      href: "#attendance-management",
    },
    {
      id: 3,
      title: "Payroll Management",
      desc: "Simplify salary processing and manage payroll information efficiently.",
      icon: WalletCards,
      href: "#payroll-management",
    },
    {
      id: 4,
      title: "CRM",
      desc: "Manage clients, relationships and service information in one place.",
      icon: UsersRound,
      href: "#cta",
    },
    {
      id: 5,
      title: "Inventory Management",
      desc: "Track inventory, stock levels and resources across your operations.",
      icon: Package,
      href: "#cta",
    },
    {
      id: 6,
      title: "Site Management",
      desc: "Manage sites, workforce assignments and day-to-day site operations.",
      icon: Building2,
      href: "#site-management",
    },
    {
      id: 7,
      title: "Task Management",
      desc: "Create, assign and monitor tasks to keep your teams on track.",
      icon: ClipboardList,
      href: "#site-management",
    },
    // Owner, 4 Dec: Customer module of the admin (Customer page: Dashboard, Enquiry, Customers, Bookings,
    // Services, Invoice, Reviews tabs) — details in the panel under the cards
    {
      id: 8,
      title: "Customer Management",
      desc: "Handle enquiries, customers, bookings, services and customer invoices in one module.",
      icon: Contact,
      href: "#customer-management",
    },
  ];

  // Owner, 4 Dec: what the Customer module of the admin really has (TOT_Hygiene_Admin › Customer)
  const customerModule = [
    {
      icon: LayoutDashboard,
      title: "Customer Dashboard",
      desc: "Revenue, bookings trend, upcoming services, payment status and latest activity.",
    },
    {
      icon: Inbox,
      title: "Enquiries",
      desc: "Board or table view with priority, follow-ups, callbacks and won / lost tracking.",
    },
    {
      icon: Contact,
      title: "Customers",
      desc: "Customer profiles with booking history, last booking and total spent.",
    },
    {
      icon: CalendarCheck,
      title: "Bookings",
      desc: "Schedule multi-service bookings and follow each one from new to completed.",
    },
    {
      icon: Wrench,
      title: "Services & Teams",
      desc: "Service status, assigned service teams and shareable service-update links.",
    },
    {
      icon: Receipt,
      title: "Customer Invoices",
      desc: "GST invoices and receipts as PDF, with paid / unpaid status.",
    },
    {
      icon: Star,
      title: "Reviews",
      desc: "Request reviews after a service and track customer ratings.",
    },
    {
      icon: FileSpreadsheet,
      title: "Reports",
      desc: "Service and invoice reports with filters and export.",
    },
  ];

  const propertyTypes = [
    { label: "Residential", icon: House },
    { label: "Commercial", icon: Building2 },
    { label: "Industrial", icon: Factory },
  ];

  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-white py-12 sm:py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="reveal-section mb-8 sm:mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#00A651]">
              Our Solutions
            </span>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#151B6B] sm:text-4xl lg:text-5xl">
              One Platform.
              <br />
              <span className="text-slate-900">
                Complete Control.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-slate-600 sm:text-base md:text-right">
            Powerful tools designed to simplify workforce management,
            facility operations and client relationships.
          </p>

        </div>

        {/* Modernized Cards */}
        <div className="grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                key={item.id}
                href={item.href}
                style={{ transitionDelay: `${(index % 4) * 90}ms` }}
                className="reveal-card shimmer-on-reveal group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white/90 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#151B6B]/30 hover:shadow-[0_24px_50px_rgba(21,27,107,0.1)] cursor-pointer"
              >
                {/* Top */}
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-full bg-slate-100/80 px-2.5 py-0.5 text-[11px] font-mono font-bold text-slate-400 border border-slate-200/60 transition-colors group-hover:border-emerald-200 group-hover:bg-emerald-50 group-hover:text-[#00A651]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-50 border border-slate-200/70 text-[#151B6B] shadow-2xs transition-all duration-300 group-hover:scale-105 group-hover:border-[#151B6B] group-hover:bg-[#151B6B] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                </div>

                {/* Main Content */}
                <div className="mt-8 mb-6">
                  <h3 className="text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-[#151B6B]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-500">
                    {item.desc}
                  </p>
                </div>

                {/* Explore Footer - Navigates to Demo */}
                <div
                  onClick={handleExploreDemo}
                  role="button"
                  tabIndex={0}
                  aria-label={`Explore demo for ${item.title}`}
                  className="mt-auto flex items-center justify-between pt-5 border-t border-slate-100 cursor-pointer group/btn"
                >
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400 transition-colors group-hover:text-[#00A651] group-hover/btn:text-[#00A651]">
                    Explore
                  </span>

                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-[#00A651] group-hover:text-white group-hover/btn:bg-[#00A651] group-hover/btn:text-white shadow-2xs">
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 group-hover/btn:translate-x-1" />
                  </div>
                </div>

                {/* Accent Line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#00A651] transition-all duration-300 group-hover:w-full" />
              </a>
            );
          })}
        </div>

        {/* Owner, 4 Dec: Customer module details (same card language as above) */}
        <div
          id="customer-management"
          className="reveal-card relative mt-5 overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 sm:mt-6 sm:p-8 lg:p-10 shadow-[0_24px_50px_rgba(21,27,107,0.06)]"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#00A651]/8 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Intro */}
            <div className="lg:col-span-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#151B6B] text-white shadow-2xs">
                  <Contact className="h-5 w-5" />
                </div>
                <span className="inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#00A651]">
                  Customer Module
                </span>
              </div>

              <h3 className="mt-5 text-2xl font-bold tracking-tight text-[#151B6B] sm:text-3xl">
                From first enquiry
                <br />
                <span className="text-slate-900">to paid invoice.</span>
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                Manage your service customers end to end inside the admin: capture enquiries, convert them to
                bookings, deliver the service with your teams, bill it and collect reviews.
              </p>

              <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">
                Property types
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {propertyTypes.map((p) => {
                  const PIcon = p.icon;
                  return (
                    <span
                      key={p.label}
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700"
                    >
                      <PIcon className="h-3.5 w-3.5 text-[#151B6B]" />
                      {p.label}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Feature grid */}
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {customerModule.map((f) => {
                const FIcon = f.icon;
                return (
                  <li
                    key={f.title}
                    className="group flex gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 p-4 transition-all duration-300 hover:border-[#151B6B]/20 hover:bg-white hover:shadow-[0_14px_30px_rgba(21,27,107,0.08)]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white text-[#151B6B] transition-colors duration-300 group-hover:border-[#151B6B] group-hover:bg-[#151B6B] group-hover:text-white">
                      <FIcon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-sm font-bold text-slate-900">{f.title}</h4>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-500">{f.desc}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

      </div>
    </section>
  );
}
