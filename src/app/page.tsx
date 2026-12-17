
"use client";

import { useState } from "react";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  FileCheck2,
  FileText,
  FolderOpen,
  Handshake,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Users,
  X,
} from "lucide-react";

const navigation = [
  { label: "Overview", icon: LayoutDashboard, active: true },
  { label: "Data-use requests", icon: FileText },
  { label: "Consent & permissions", icon: FileCheck2 },
  { label: "Community governance", icon: Handshake },
  { label: "Access reviews", icon: ClipboardCheck },
  { label: "Activity & audit", icon: Activity },
  { label: "Transparency reports", icon: FolderOpen },
  { label: "Learning resources", icon: BookOpen },
];

const activity = [
  {
    title: "New data-use proposal submitted",
    detail: "Community mental health research · Demo record",
    time: "Today, 10:42 AM",
    icon: FileText,
    color: "bg-blue-50 text-blue-700",
  },
  {
    title: "Community review completed",
    detail: "Data access review · Demo record",
    time: "Today, 9:15 AM",
    icon: Users,
    color: "bg-emerald-50 text-emerald-700",
  },
  {
    title: "Consent withdrawal request recorded",
    detail: "Permission record · Demo record",
    time: "Yesterday, 3:30 PM",
    icon: ShieldCheck,
    color: "bg-amber-50 text-amber-700",
  },
  {
    title: "Governance decision documented",
    detail: "Community review panel · Demo record",
    time: "Yesterday, 11:08 AM",
    icon: Check,
    color: "bg-violet-50 text-violet-700",
  },
];

const attentionItems = [
  {
    title: "Data-use proposal awaiting review",
    description: "A proposal needs community consideration.",
    tag: "Needs review",
    color: "bg-amber-50 text-amber-800",
  },
  {
    title: "Access request awaiting decision",
    description: "An access request is pending approval.",
    tag: "Pending",
    color: "bg-blue-50 text-blue-800",
  },
  {
    title: "Governance record needs completion",
    description: "A demonstration record has missing details.",
    tag: "Incomplete",
    color: "bg-rose-50 text-rose-800",
  },
];

const chartData = [
  { day: "Mon", requests: 3, reviews: 2 },
  { day: "Tue", requests: 5, reviews: 3 },
  { day: "Wed", requests: 4, reviews: 3 },
  { day: "Thu", requests: 7, reviews: 4 },
  { day: "Fri", requests: 5, reviews: 4 },
  { day: "Sat", requests: 8, reviews: 5 },
  { day: "Sun", requests: 6, reviews: 4 },
];

function Sidebar({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <>
      {open && (
        <button
          aria-label="Close navigation"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#175B52] text-white">
              <ShieldCheck size={22} strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-[14px] font-bold tracking-tight text-slate-900">
                Community Data
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Governance Toolkit
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
          >
            <X size={19} />
          </button>
        </div>

        <div className="px-4 pt-6">
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
            Workspace
          </p>
          <div className="mb-5 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E4F0EB] text-[#175B52]">
              <Users size={18} />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-semibold text-slate-800">
                Community workspace
              </p>
              <p className="text-[11px] text-slate-500">Demo environment</p>
            </div>
            <ChevronDown size={15} className="text-slate-400" />
          </div>

          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.13em] text-slate-400">
            Governance
          </p>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  disabled={!item.active}
                  onClick={onClose}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                    item.active
                      ? "bg-[#EAF3EF] text-[#175B52]"
                      : "cursor-not-allowed text-slate-500"
                  }`}
                  title={item.active ? "Current page" : "Planned for a future stage"}
                >
                  <Icon size={17} strokeWidth={1.8} />
                  <span className="flex-1">{item.label}</span>
                  {!item.active && (
                    <span className="text-[9px] font-medium text-slate-400">
                      Soon
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <button
            disabled
            className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-500"
          >
            <Settings size={17} />
            Settings
          </button>
          <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCEAE4] text-xs font-bold text-[#175B52]">
              CD
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-800">
                Demo coordinator
              </p>
              <p className="text-[11px] text-slate-500">Workspace admin</p>
            </div>
            <MoreHorizontal size={18} className="text-slate-400" />
          </div>
        </div>
      </aside>
    </>
  );
}

function MetricCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor,
  trend,
}: {
  title: string;
  value: string;
  description: string;
  icon: React.ElementType;
  iconColor: string;
  trend?: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
      <div className="flex items-start justify-between">
        <p className="text-[13px] font-medium text-slate-500">{title}</p>
        <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${iconColor}`}>
          <Icon size={18} />
        </div>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <p className="text-[30px] font-semibold tracking-tight text-slate-900">
          {value}
        </p>
        {trend && (
          <span className="mb-1 flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
            <ArrowUpRight size={14} />
            {trend}
          </span>
        )}
      </div>
      <p className="mt-1 text-[11px] text-slate-500">{description}</p>
    </div>
  );
}

function ActivityChart() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[15px] font-semibold text-slate-900">
            Governance activity
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Illustrative requests and reviews over the past seven days
          </p>
        </div>
        <button
          disabled
          className="flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-medium text-slate-600"
        >
          Last 7 days <ChevronDown size={14} />
        </button>
      </div>

      <div className="mt-7 flex items-center gap-5 text-[11px] text-slate-500">
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#175B52]" />
          Requests
        </span>
        <span className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#B8D5C8]" />
          Reviews
        </span>
      </div>

      <div className="mt-5 flex h-[190px] items-end justify-between gap-2 border-b border-slate-100 pb-0">
        {chartData.map((item) => (
          <div key={item.day} className="flex h-full flex-1 flex-col items-center justify-end">
            <div className="flex h-[155px] w-full items-end justify-center gap-1.5">
              <div
                className="w-full max-w-[22px] rounded-t-md bg-[#175B52] transition-all"
                style={{ height: `${(item.requests / 10) * 100}%` }}
                title={`${item.requests} illustrative requests`}
              />
              <div
                className="w-full max-w-[22px] rounded-t-md bg-[#B8D5C8] transition-all"
                style={{ height: `${(item.reviews / 10) * 100}%` }}
                title={`${item.reviews} illustrative reviews`}
              />
            </div>
            <span className="mt-3 text-[10px] text-slate-400">{item.day}</span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-[10px] text-slate-400">
        All chart values are fictional demonstration data.
      </p>
    </div>
  );
}

export default function Home() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F7F6] text-slate-900">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="min-h-screen lg:pl-[260px]">
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 backdrop-blur sm:px-7 lg:px-9">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation"
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            >
              <Menu size={21} />
            </button>
            <div>
              <p className="text-[11px] text-slate-400">Workspace / Overview</p>
              <h1 className="mt-0.5 text-[16px] font-semibold tracking-tight text-slate-900">
                Overview
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Search size={15} className="text-slate-400" />
              <span className="text-[11px] text-slate-400">Search workspace</span>
              <span className="ml-5 rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[9px] text-slate-400">
                /
              </span>
            </div>
            <button
              aria-label="Notifications"
              disabled
              className="relative cursor-not-allowed rounded-lg p-2 text-slate-500"
            >
              <Bell size={19} />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full border-2 border-white bg-amber-500" />
            </button>
            <div className="hidden h-8 w-px bg-slate-200 sm:block" />
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E2EEE8] text-xs font-bold text-[#175B52]">
              CD
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-[1500px] px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#D6E7DE] bg-[#EDF5F0] px-3 py-1 text-[10px] font-semibold tracking-wide text-[#175B52]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#39856D]" />
                DEMONSTRATION WORKSPACE
              </div>
              <h2 className="text-[25px] font-semibold tracking-tight text-slate-900 sm:text-[29px]">
                Welcome to your governance workspace
              </h2>
              <p className="mt-2 max-w-2xl text-[13px] leading-6 text-slate-500">
                Understand, review and document how community data is
                requested, accessed and governed.
              </p>
            </div>
            <button
              disabled
              title="Creating requests will be introduced in a later development stage"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-[#175B52] px-4 py-2.5 text-xs font-semibold text-white opacity-70 shadow-sm"
            >
              <Plus size={16} />
              New data-use request
            </button>
          </div>

          <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3.5">
            <ShieldCheck size={18} className="mt-0.5 shrink-0 text-amber-700" />
            <div>
              <p className="text-xs font-semibold text-amber-900">
                Prototype using fictional data only
              </p>
              <p className="mt-1 text-[11px] leading-5 text-amber-800/90">
                This is a demonstration environment. Do not enter real
                participant information, personal details or mental-health
                data. Privacy and governance safeguards must be established
                before any real-world use.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Requests awaiting review"
              value="08"
              description="Fictional requests in the demo workspace"
              icon={FileText}
              iconColor="bg-blue-50 text-blue-700"
            />
            <MetricCard
              title="Community decisions"
              value="24"
              description="Illustrative decisions documented"
              icon={Handshake}
              iconColor="bg-emerald-50 text-emerald-700"
              trend="+3"
            />
            <MetricCard
              title="Consent records"
              value="156"
              description="Synthetic permission records"
              icon={FileCheck2}
              iconColor="bg-violet-50 text-violet-700"
            />
            <MetricCard
              title="Access reviews pending"
              value="05"
              description="Illustrative reviews requiring attention"
              icon={ClipboardCheck}
              iconColor="bg-amber-50 text-amber-700"
            />
          </div>

          <div className="mt-6 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
            <ActivityChart />

            <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-[15px] font-semibold text-slate-900">
                    Needs attention
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Illustrative items requiring action
                  </p>
                </div>
                <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-semibold text-amber-800">
                  3 items
                </span>
              </div>

              <div className="mt-5 space-y-4">
                {attentionItems.map((item) => (
                  <div key={item.title} className="border-b border-slate-100 pb-4 last:border-0 last:pb-0">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-5 text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-1 text-[11px] leading-5 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2 py-1 text-[9px] font-semibold ${item.color}`}>
                        {item.tag}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <button
                disabled
                className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 text-[11px] font-semibold text-slate-500"
              >
                View all pending items <ChevronRight size={14} />
              </button>
            </section>
          </div>

          <section className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)] sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[15px] font-semibold text-slate-900">
                  Recent governance activity
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  A record of activity within this demonstration workspace
                </p>
              </div>
              <button
                disabled
                className="flex cursor-not-allowed items-center gap-1 text-[11px] font-semibold text-[#175B52] opacity-60"
              >
                View activity log <ArrowDownRight size={14} />
              </button>
            </div>

            <div className="mt-5 divide-y divide-slate-100">
              {activity.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-center gap-3 py-4 first:pt-0 last:pb-0">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-slate-800">
                        {item.title}
                      </p>
                      <p className="mt-1 truncate text-[11px] text-slate-500">
                        {item.detail}
                      </p>
                    </div>
                    <p className="hidden shrink-0 text-[10px] text-slate-400 sm:block">
                      {item.time}
                    </p>
                    <ChevronRight size={15} className="shrink-0 text-slate-300" />
                  </div>
                );
              })}
            </div>
          </section>

          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 py-5 text-[10px] text-slate-400 sm:flex-row">
            <p>Community-Controlled Mental Health Data Toolkit</p>
            <p>Open-source governance prototype · Demonstration data only</p>
          </footer>
        </main>
      </div>
    </div>
  );
}
