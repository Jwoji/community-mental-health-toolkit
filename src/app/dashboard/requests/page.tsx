"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Activity,
  Bell,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Clock3,
  FileCheck2,
  FileText,
  FolderOpen,
  Handshake,
  LayoutDashboard,
  Menu,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";

type RequestStatus =
  | "Submitted"
  | "Under community review"
  | "Needs clarification"
  | "Approved with conditions"
  | "Declined";

type DataRequest = {
  id: string;
  title: string;
  organisation: string;
  purpose: string;
  categories: string;
  aiUse: string;
  recipients: string;
  retention: string;
  safeguards: string;
  sharing: string;
  status: RequestStatus;
  submitted: string;
};

const initialRequests: DataRequest[] = [];

const navigation = [
  { label: "Overview", icon: LayoutDashboard, href: "/" },
  { label: "Data-use requests", icon: FileText, href: "/dashboard/requests" },
  { label: "Consent & permissions", icon: FileCheck2 },
  { label: "Community governance", icon: Handshake },
  { label: "Access reviews", icon: ClipboardCheck },
  { label: "Activity & audit", icon: Activity },
  { label: "Transparency reports", icon: FolderOpen },
  { label: "Learning resources", icon: BookOpen },
];

const statuses: RequestStatus[] = [
  "Submitted",
  "Under community review",
  "Needs clarification",
  "Approved with conditions",
  "Declined",
];

const statusStyles: Record<RequestStatus, string> = {
  Submitted: "bg-blue-50 text-blue-700",
  "Under community review": "bg-amber-50 text-amber-800",
  "Needs clarification": "bg-orange-50 text-orange-800",
  "Approved with conditions": "bg-emerald-50 text-emerald-800",
  Declined: "bg-rose-50 text-rose-700",
};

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
          <Link href="/" className="flex items-center gap-3" onClick={onClose}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#175B52] text-white">
              <ShieldCheck size={22} />
            </div>
            <div>
              <p className="text-[14px] font-bold tracking-tight text-slate-900">
                Community Data
              </p>
              <p className="text-[11px] font-medium text-slate-500">
                Governance Toolkit
              </p>
            </div>
          </Link>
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
              const active = item.href === "/dashboard/requests";

              return item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={onClose}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#EAF3EF] text-[#175B52]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.8} />
                  <span className="flex-1">{item.label}</span>
                  {active && <span className="h-1.5 w-1.5 rounded-full bg-[#175B52]" />}
                </Link>
              ) : (
                <div
                  key={item.label}
                  className="flex w-full cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-slate-400"
                  title="Planned for a future development stage"
                >
                  <Icon size={17} strokeWidth={1.8} />
                  <span className="flex-1">{item.label}</span>
                  <span className="text-[9px]">Soon</span>
                </div>
              );
            })}
          </nav>
        </div>

        <div className="mt-auto border-t border-slate-100 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DCEAE4] text-xs font-bold text-[#175B52]">
              CD
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-800">
                Demo coordinator
              </p>
              <p className="text-[11px] text-slate-500">Workspace admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function StatusBadge({ status }: { status: RequestStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[status]}`}
    >
      {status}
    </span>
  );
}

function RequestModal({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (request: Omit<DataRequest, "id" | "submitted" | "status">) => void;
}) {
  const [form, setForm] = useState({
    title: "",
    organisation: "",
    purpose: "",
    categories: "",
    aiUse: "No AI involvement",
    recipients: "",
    retention: "",
    safeguards: "",
    sharing: "",
  });

  function update(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSubmit(form);
  }

  const inputClass =
    "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-[13px] text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-[#39856D] focus:ring-2 focus:ring-[#175B52]/10";

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-3 sm:p-6">
      <div className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#175B52]">
              Proposal submission
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">
              New data-use request
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Describe how the requested data would be used.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close form"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto px-5 py-5 sm:px-7">
          <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3">
            <p className="text-xs font-semibold text-amber-900">
              Demonstration environment only
            </p>
            <p className="mt-1 text-[11px] leading-5 text-amber-800">
              Use fictional examples. Do not enter personal, participant or
              identifiable mental-health information.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">
              Request title *
              <input
                required
                value={form.title}
                onChange={(e) => update("title", e.target.value)}
                placeholder="e.g. Community health research"
                className={inputClass}
              />
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Requesting organisation *
              <input
                required
                value={form.organisation}
                onChange={(e) => update("organisation", e.target.value)}
                placeholder="Organisation or research group"
                className={inputClass}
              />
            </label>
          </div>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Purpose of the request *
            <textarea
              required
              rows={3}
              value={form.purpose}
              onChange={(e) => update("purpose", e.target.value)}
              placeholder="Explain the proposed activity and why the data is needed."
              className={inputClass}
            />
          </label>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Categories of data requested *
            <textarea
              required
              rows={2}
              value={form.categories}
              onChange={(e) => update("categories", e.target.value)}
              placeholder="Describe categories only, not actual participant information."
              className={inputClass}
            />
          </label>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">
              Will AI be involved? *
              <select
                value={form.aiUse}
                onChange={(e) => update("aiUse", e.target.value)}
                className={inputClass}
              >
                <option>No AI involvement</option>
                <option>AI model training</option>
                <option>AI model evaluation</option>
                <option>AI-assisted analysis</option>
                <option>Other AI use</option>
                <option>Not yet determined</option>
              </select>
            </label>
            <label className="text-xs font-semibold text-slate-700">
              Intended users or recipients *
              <input
                required
                value={form.recipients}
                onChange={(e) => update("recipients", e.target.value)}
                placeholder="Who will access or use the data?"
                className={inputClass}
              />
            </label>
          </div>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Proposed data retention period *
            <input
              required
              value={form.retention}
              onChange={(e) => update("retention", e.target.value)}
              placeholder="e.g. 12 months"
              className={inputClass}
            />
          </label>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Privacy and security safeguards *
            <textarea
              required
              rows={3}
              value={form.safeguards}
              onChange={(e) => update("safeguards", e.target.value)}
              placeholder="Describe access controls, de-identification, storage and other safeguards."
              className={inputClass}
            />
          </label>

          <label className="mt-4 block text-xs font-semibold text-slate-700">
            Will data be shared with anyone else? *
            <textarea
              required
              rows={2}
              value={form.sharing}
              onChange={(e) => update("sharing", e.target.value)}
              placeholder="Describe any onward sharing or state that none is proposed."
              className={inputClass}
            />
          </label>

          <div className="mt-5 flex flex-col-reverse gap-2 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#175B52] px-5 py-3 text-xs font-semibold text-white hover:bg-[#124A43]"
            >
              <Plus size={15} />
              Submit demonstration request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function DetailsModal({
  request,
  onClose,
}: {
  request: DataRequest;
  onClose: () => void;
}) {
  const details = [
    ["Requesting organisation", request.organisation],
    ["Purpose", request.purpose],
    ["Data categories", request.categories],
    ["AI involvement", request.aiUse],
    ["Intended users / recipients", request.recipients],
    ["Retention period", request.retention],
    ["Safeguards", request.safeguards],
    ["Data sharing", request.sharing],
  ];

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/50 p-3 sm:p-6">
      <div className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#175B52]">
              {request.id}
            </p>
            <h2 className="mt-1 pr-4 text-lg font-semibold text-slate-900">
              {request.title}
            </h2>
            <div className="mt-3">
              <StatusBadge status={request.status} />
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close details"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={19} />
          </button>
        </div>

        <div className="divide-y divide-slate-100 px-5 sm:px-7">
          {details.map(([label, value]) => (
            <div key={label} className="py-4">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {label}
              </p>
              <p className="mt-1.5 text-[13px] leading-6 text-slate-700">
                {value}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 px-5 py-4 sm:px-7">
          <p className="text-[11px] text-slate-500">
            Submitted {request.submitted}. This is a fictional demonstration
            record; no formal governance decision has been made by this page.
          </p>
          <button
            onClick={onClose}
            className="mt-4 w-full rounded-xl bg-[#175B52] py-3 text-xs font-semibold text-white hover:bg-[#124A43]"
          >
            Close details
          </button>
        </div>
      </div>
    </div>
  );
}

export default function RequestsPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [requests, setRequests] = useState<DataRequest[]>(initialRequests);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All requests");
  const [showForm, setShowForm] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<DataRequest | null>(
    null
  );

  const filteredRequests = useMemo(() => {
    return requests.filter((request) => {
      const matchesSearch = [
        request.id,
        request.title,
        request.organisation,
        request.purpose,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        filter === "All requests" || request.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [requests, search, filter]);

  function addRequest(
    details: Omit<DataRequest, "id" | "submitted" | "status">
  ) {
    const newRequest: DataRequest = {
      ...details,
      id: `REQ-${String(requests.length + 1).padStart(3, "0")}`,
      submitted: new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: "Submitted",
    };

    setRequests((current) => [newRequest, ...current]);
    setShowForm(false);
    setFilter("All requests");
    setSearch("");
  }

  const countFor = (status: RequestStatus) =>
    requests.filter((request) => request.status === status).length;

  return (
    <div className="min-h-screen bg-[#F5F7F6] text-slate-900">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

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
              <p className="text-[11px] text-slate-400">
                Workspace / Governance / Requests
              </p>
              <h1 className="mt-0.5 text-[16px] font-semibold tracking-tight text-slate-900">
                Data-use requests
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
              <Search size={15} className="text-slate-400" />
              <span className="text-[11px] text-slate-400">
                Search requests below
              </span>
            </div>
            <button
              aria-label="Notifications"
              className="relative rounded-lg p-2 text-slate-500"
              title="Notifications are not connected in this prototype"
            >
              <Bell size={19} />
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
                GOVERNANCE WORKSPACE
              </div>
              <h2 className="text-[25px] font-semibold tracking-tight text-slate-900 sm:text-[29px]">
                Data-use requests
              </h2>
              <p className="mt-2 max-w-2xl text-[13px] leading-6 text-slate-500">
                Review proposals for collecting, accessing, sharing or using
                community data. Understand each request before a decision is
                made.
              </p>
            </div>

            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#175B52] px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#124A43]"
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
                This page is a frontend demonstration. Do not enter real
                participant information, personal details or mental-health
                data. New submissions are held temporarily in browser memory
                and are not saved to a database.
              </p>
            </div>
          </div>

          <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-slate-500">
                  Total requests
                </p>
                <FileText size={18} className="text-[#175B52]" />
              </div>
              <p className="mt-3 text-[28px] font-semibold text-slate-900">
                {requests.length.toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Demonstration records
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-slate-500">
                  Awaiting review
                </p>
                <Clock3 size={18} className="text-amber-600" />
              </div>
              <p className="mt-3 text-[28px] font-semibold text-slate-900">
                {(countFor("Submitted") + countFor("Under community review"))
                  .toString()
                  .padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Submitted or under review
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-slate-500">
                  Need clarification
                </p>
                <ClipboardCheck size={18} className="text-orange-600" />
              </div>
              <p className="mt-3 text-[28px] font-semibold text-slate-900">
                {countFor("Needs clarification").toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                More information requested
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
              <div className="flex items-center justify-between">
                <p className="text-[12px] font-medium text-slate-500">
                  Approved with conditions
                </p>
                <CheckCircle2 size={18} className="text-emerald-600" />
              </div>
              <p className="mt-3 text-[28px] font-semibold text-slate-900">
                {countFor("Approved with conditions").toString().padStart(2, "0")}
              </p>
              <p className="mt-1 text-[10px] text-slate-400">
                Illustrative approvals
              </p>
            </div>
          </div>

          <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_2px_8px_rgba(15,23,42,0.025)]">
            <div className="border-b border-slate-100 p-5 sm:p-6">
              <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                <div>
                  <h3 className="text-[15px] font-semibold text-slate-900">
                    Request register
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Browse and inspect submitted data-use proposals.
                  </p>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 sm:w-[240px]">
                    <Search size={15} className="shrink-0 text-slate-400" />
                    <input
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search requests..."
                      className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
                    />
                    {search && (
                      <button
                        onClick={() => setSearch("")}
                        aria-label="Clear search"
                        className="text-slate-400 hover:text-slate-700"
                      >
                        <X size={14} />
                      </button>
                    )}
                  </div>

                  <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
                    <SlidersHorizontal size={14} className="text-slate-400" />
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="min-w-0 bg-transparent text-xs text-slate-600 outline-none"
                    >
                      <option>All requests</option>
                      {statuses.map((status) => (
                        <option key={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-[760px] text-left">
                <thead className="bg-slate-50/80">
                  <tr className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    <th className="px-6 py-3.5">Request</th>
                    <th className="px-5 py-3.5">Organisation</th>
                    <th className="px-5 py-3.5">Submitted</th>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRequests.map((request) => (
                    <tr
                      key={request.id}
                      className="transition hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4">
                        <p className="text-[10px] font-semibold text-[#175B52]">
                          {request.id}
                        </p>
                        <p className="mt-1 max-w-[260px] text-xs font-semibold text-slate-800">
                          {request.title}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <p className="max-w-[190px] text-xs text-slate-600">
                          {request.organisation}
                        </p>
                      </td>
                      <td className="px-5 py-4">
                        <span className="flex items-center gap-1.5 text-[11px] text-slate-500">
                          <CalendarDays size={13} />
                          {request.submitted}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={request.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          onClick={() => setSelectedRequest(request)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-2 text-[10px] font-semibold text-slate-600 transition hover:border-[#175B52] hover:text-[#175B52]"
                        >
                          View <ChevronRight size={13} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-slate-100 md:hidden">
              {filteredRequests.map((request) => (
                <button
                  key={request.id}
                  onClick={() => setSelectedRequest(request)}
                  className="block w-full p-4 text-left transition hover:bg-slate-50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-[#175B52]">
                        {request.id}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-slate-800">
                        {request.title}
                      </p>
                      <p className="mt-1 text-[11px] text-slate-500">
                        {request.organisation}
                      </p>
                    </div>
                    <ChevronRight size={16} className="mt-1 shrink-0 text-slate-400" />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <StatusBadge status={request.status} />
                    <span className="text-[10px] text-slate-400">
                      {request.submitted}
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {filteredRequests.length === 0 && (
              <div className="px-5 py-14 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                  <FileText size={21} />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-800">
                  No data-use requests yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  New requests will appear here when submitted.
                </p>
                <button
                  onClick={() => {
                    setSearch("");
                    setFilter("All requests");
                  }}
                  className="mt-4 text-xs font-semibold text-[#175B52] hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-[10px] text-slate-400 sm:flex-row sm:items-center sm:px-6">
              <p>
                Showing {filteredRequests.length} of {requests.length} requests
              </p>
              <p>Fictional demonstration records</p>
            </div>
          </section>

          <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-slate-200/80 py-5 text-[10px] text-slate-400 sm:flex-row">
            <p>Community-Controlled Mental Health Data Toolkit</p>
            <p>Open-source governance prototype · Demonstration data only</p>
          </footer>
        </main>
      </div>

      {showForm && (
        <RequestModal
          onClose={() => setShowForm(false)}
          onSubmit={addRequest}
        />
      )}

      {selectedRequest && (
        <DetailsModal
          request={selectedRequest}
          onClose={() => setSelectedRequest(null)}
        />
      )}
    </div>
  );
}
