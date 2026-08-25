import React, { useEffect, useMemo, useRef, useState } from "react";
import { serviceDashboardStyles as sd } from "../assets/dummyStyles";
import {
  BadgeIndianRupee,
  Calendar,
  CalendarRange,
  CheckCircle,
  ClipboardList,
  Loader,
  LucideCloudBackup,
  RefreshCcwDotIcon,
  RefreshCwIcon,
  Search,
  XCircle,
} from "lucide-react";

// normalized the data which is coming from DB

function normalizeService(doc) {
  if (!doc) return null;
  const id = doc._id || doc.id || String(Math.random()).slice(2);
  const name = doc.name || doc.title || doc.serviceName || "Untitled Service";
  const price =
    Number(doc.price ?? doc.fee ?? doc.fees ?? doc.cost ?? doc.amount) || 0;
  const image =
    doc.imageUrl ||
    doc.image ||
    doc.avatar ||
    `https://i.pravatar.cc/150?u=${id}`;

  // various possible stat shapes
  const totalAppointments =
    doc.totalAppointments ??
    doc.appointments?.total ??
    doc.count ??
    doc.stats?.total ??
    doc.bookings ??
    0;
  const completed =
    doc.completed ??
    doc.appointments?.completed ??
    doc.stats?.completed ??
    doc.completedAppointments ??
    0;
  const canceled =
    doc.canceled ??
    doc.appointments?.canceled ??
    doc.stats?.canceled ??
    doc.canceledAppointments ??
    0;

  return {
    id,
    name,
    price,
    image,
    totalAppointments: Number(totalAppointments) || 0,
    completed: Number(completed) || 0,
    canceled: Number(canceled) || 0,
    raw: doc,
  };
}

const API_BASE = "https://medinova-backenddd-j54a.onrender.com";

export default function ServiceDashboardPage({
  services: servicesProp = null,
}) {
  const [services, setServices] = useState(
    Array.isArray(servicesProp) ? servicesProp.map(normalizeService) : [],
  );
  const [loading, setLoading] = useState(!Array.isArray(servicesProp));
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const mountedRef = useRef(true);
  const fetchingRef = useRef(false);
  const pollHandleRef = useRef(null);

  function buildFetchOptions() {
    const opts = {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    };
    const token = localStorage.getItem("authToken");
    if (token) opts.headers["Authorization"] = `Bearer ${token}`;
    return opts;
  }

  //  Fetch the service from service side

  async function fetchServices({ showLoading = true } = {}) {
    if (fetchingRef.current) return;
    fetchingRef.current = true;
    try {
      if (showLoading) {
        setLoading(true);
        setError(null);
      }

      const url = `${API_BASE}/api/service-appointments/stats/summary`;
      const res = await fetch(url, buildFetchOptions());
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          body?.message || `Failed to fetch services (${res.status})`,
        );
      }
      const body = await res.json();

      let list = [];
      if (Array.isArray(body)) list = body;
      else if (Array.isArray(body.services)) list = body.services;
      else if (Array.isArray(body.data)) list = body.data;
      else if (Array.isArray(body.items)) list = body.items;
      else {
        const maybeArray = Object.values(body).find((v) => Array.isArray(v));
        if (maybeArray) list = maybeArray;
      }

      const normalized = (list || []).map(normalizeService).filter(Boolean);
      if (mountedRef.current) {
        setServices(normalized);
        setError(null);
      }
    } catch (err) {
      console.error("Service fetch error:", err);
      if (mountedRef.current) {
        setError(err.message || "Failed to load services");
      }
    } finally {
      if (mountedRef.current && showLoading) setLoading(false);
      fetchingRef.current = false;
    }
  }

  useEffect(() => {
    window.refreshServices = () => fetchServices({ showLoading: true });
    return () => {
      try {
        delete window.refreshServices;
      } catch {}
    };
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    if (Array.isArray(servicesProp)) {
      setServices(servicesProp.map(normalizeService));
      setLoading(false);
      return () => {
        mountedRef.current = false;
      };
    }

    fetchServices({ showLoading: true });
    function startPolling() {
      if (pollHandleRef.current) return;
      pollHandleRef.current = setInterval(() => {
        if (document.visibilityState === "visible")
          fetchServices({ showLoading: false });
      }, 10000);
    }

    function stopPolling() {
      if (pollHandleRef.current) {
        clearInterval(pollHandleRef.current);
        pollHandleRef.current = null;
      }
    }

    startPolling();

    function onFocus() {
      fetchServices({ showLoading: false });
    }
    window.addEventListener("focus", onFocus);

    function onServicesUpdated() {
      fetchServices({ showLoading: false });
    }
    window.addEventListener("services:updated", onServicesUpdated);

    function onStorage(e) {
      if (e?.key === "service_bookings_updated") {
        fetchServices({ showLoading: false });
      }
    }
    window.addEventListener("storage", onStorage);

    function onVisibilityChange() {
      if (document.visibilityState === "visible") {
        fetchServices({ showLoading: false });
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      mountedRef.current = false;
      stopPolling();
      window.removeEventListener("focus", onFocus);
      window.removeEventListener("services:updated", onServicesUpdated);
      window.removeEventListener("storage", onStorage);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [servicesProp]);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return services;
    const qNum = Number(q);
    return services.filter((s) => {
      if (s.name.toLowerCase().includes(q)) return true;
      if (!Number.isNaN(qNum) && s.price <= qNum) return true;
      if (s.price.toString().includes(q)) return true;
      return false;
    });
  }, [services, searchQuery]);

  const INITIAL_COUNT = 8;
  const visibleServices = showAll
    ? filteredServices
    : filteredServices.slice(0, INITIAL_COUNT);

  const totals = useMemo(() => {
    return filteredServices.reduce(
      (acc, s) => {
        acc.totalServices += 1;
        acc.totalAppointments += s.totalAppointments;
        acc.totalCompleted += s.completed;
        acc.totalCanceled += s.canceled;
        acc.totalEarning += s.completed * s.price;
        return acc;
      },
      {
        totalServices: 0,
        totalAppointments: 0,
        totalCompleted: 0,
        totalCanceled: 0,
        totalEarning: 0,
      },
    );
  }, [filteredServices]);

  function formatCurrency(v) {
    return `₹${Number(v || 0).toLocaleString()}`;
  }

  return (
    <div className={sd.container}>
      <div className={sd.innerContainer}>
        {/* header */}
        <div className={sd.header.container}>
          <div>
            <h1 className={sd.header.title}>Service Dashboard</h1>
            <p className={sd.header.subtitle}>
              Overview of Services, appointments & earnings
            </p>
          </div>
          {/* Refresh */}
          <div className={sd.refresh.container}>
            <div className={sd.refresh.countText}>
              {loading ? (
                <Loader className="animate-spin" />
              ) : (
                `${filteredServices.length} services${
                  filteredServices.length !== 1 ? "s" : ""
                }`
              )}
            </div>
            <button
              onClick={() => {
                if (Array.isArray(servicesProp)) return;
                fetchServices({ setLoading: true });
              }}
              className={sd.refresh.button(Array.isArray(servicesProp))}
              title={
                Array.isArray(servicesProp)
                  ? "Services provided by parent component"
                  : "Refresh"
              }
            >
              <LucideCloudBackup size={19} />
            </button>
          </div>
        </div>

        <div className={sd.statGrid}>
          {/* Total Service card */}
          <div className=" bg-gradient-to-bl from-lime-400 to-olive-900 rounded-full shadow-lg shadow-blue-500/20">
            <StatCard
              className="!bg-transparent"
              icon={<ClipboardList className="w-6 h-6 text-olive-800" />}
              label="Total-Service"
              value={
                <span className="text-fuchsia-50">{totals.totalServices}</span>
              }
              // value={totals.totalDoctors}
            />
          </div>

          {/* Total Appoinments card */}
          <div className=" bg-gradient-to-bl from-cyan-400 to-blue-950 rounded-full shadow-lg shadow-blue-500/20">
            <StatCard
              className="!bg-transparent"
              icon={<CalendarRange className=" w-6 h-6 text-blue-800" />}
              label="Total Appointments"
              value={
                <span className="text-blue-50">{totals.totalAppointments}</span>
              }
            />
          </div>

          {/* Total Earnings card */}
          <div className=" bg-gradient-to-t from-orange-300 to-amber-950 rounded-full shadow-lg shadow-blue-500/20">
            <StatCard
              className="!bg-transparent"
              icon={<BadgeIndianRupee className=" w-6 h-6 text-orange-700" />}
              label="Total Earnings"
              value={
                <span className="text-orange-50">
                  {formatCurrency(totals.totalEarning)}
                </span>
              }
            />
          </div>

          {/* Total Complete Service Card */}

          <div className=" bg-gradient-to-tr from-emerald-400 to-lime-950 rounded-full shadow-lg shadow-blue-500/20">
            <StatCard
              className="!bg-transparent"
              icon={<CheckCircle className=" w-6 h-6  text-green-700" />}
              label="Completed"
              value={
                <span className="text-green-50">{totals.totalCompleted}</span>
              }
            />
          </div>

          {/* Canceled Service Card */}

          <div className=" bg-gradient-to-br from-rose-900 to-pink-400 rounded-full shadow-lg shadow-blue-500/20">
            <StatCard
              className="!bg-transparent"
              icon={<XCircle className=" w-6 h-6 text-rose-800" />}
              label="Canceled"
              value={
                <span className="text-rose-50">{totals.totalCanceled}</span>
              }
            />
          </div>
        </div>

        {/* search bar */}

        {/* <label className={ds.searchLabel}>Search Appointments</label> */}
        <div className={sd.search.container}>
          <div className={sd.search.inputContainer}>
            <Search size={16} className="text-fuchsia-800" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={sd.search.input}
              placeholder="Search Services"
            />

            {searchQuery.length > 0 && (
              <XCircle
                size={18}
                className="text-rose-500 cursor-pointer"
                onClick={() => setSearchQuery("")}
              />
            )}
          </div>
        </div>

        {/*  table Container */}

        <div className={sd.table.container}>
          <div className={sd.table.headerMd}>
            <div className={sd.table.headerText}>Service</div>
            <div className={sd.table.headerText}>Appointments</div>
            <div className={sd.table.headerText}>Completed</div>
            <div className={sd.table.headerText}>Canceled</div>
            <div className={sd.table.headerText}>Earning</div>
          </div>

          <div className={sd.table.headerLg}>
            <div className="col-span-5">Service</div>
            <div className="col-span-2">Price</div>
            <div className={sd.table.headerTextLg(1)}>Appointments</div>
            <div className={sd.table.headerTextLg(1)}>Completed</div>
            <div className={sd.table.headerTextLg(1)}>Canceled</div>
            <div className="col-span-2 text-right">Earning</div>
          </div>

          <div className={sd.table.body}>
            {loading ? (
              <div className={sd.states.loading}>
                <Loader size={22} className="animate-spin" />
              </div>
            ) : error ? (
              <div className={sd.states.error}>Error:{error}</div>
            ) : visibleServices.length == 0 ? (
              <div className={sd.states.empty}>no Service found</div>
            ) : (
              visibleServices.map((s) => {
                const earning = s.completed * s.price;
                return (
                  <div key={s.id} className={sd.table.row}>
                    {/* for tablet view */}

                    <div className={sd.table.tabletView}>
                      <div className="flex items-center gap-3">
                        <div className={sd.table.tabletImage}>
                          <img
                            src={s.image}
                            alt={s.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className={sd.table.tabletTextContainer}>
                          <div className={sd.table.tabletServiceName}>
                            {s.name}
                          </div>
                          <div className={sd.table.tabletPrice}>
                            {formatCurrency(s.price)}
                          </div>
                        </div>
                      </div>

                      <div className={sd.table.tabletCell}>
                        {s.totalAppointments}
                      </div>
                      <div className={`${sd.table.tabletCell} text-green-600`}>
                        {s.completed}
                      </div>
                      <div className={`${sd.table.tabletCell} text-rose-600`}>
                        {s.canceled}
                      </div>
                      <div className={`${sd.table.tabletCell} text-right`}>
                        {formatCurrency(earning)}
                      </div>
                    </div>

                    {/* destop view */}

                    <div
                      className={`${sd.table.desktopView} grid grid-cols-12 items-center`}
                    >
                      {/* Match header column size: changed from col-span-4 to col-span-5 */}
                      <div className="flex items-center gap-4 col-span-5">
                        <div className={sd.table.desktopImage}>
                          <img
                            src={s.image}
                            alt={s.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <h3 className={sd.table.desktopServiceName}>
                          {s.name}
                        </h3>
                      </div>

                      {/* Match header column size: col-span-2 */}
                      <div className={`${sd.table.desktopCell(2)} col-span-2`}>
                        {formatCurrency(s.price)}
                      </div>

                      {/* Match header column size: col-span-1 */}
                      <div
                        className={`${sd.table.desktopCenterCell(1)} col-span-1`}
                      >
                        {s.totalAppointments}
                        {/* Note: removed formatCurrency for raw integers */}
                      </div>

                      {/* Match header column size: col-span-1 */}
                      <div
                        className={`${sd.table.desktopCenterCell(1)} col-span-1 text-green-600`}
                      >
                        {s.completed}
                      </div>

                      {/* Match header column size: col-span-1 */}
                      <div
                        className={`${sd.table.desktopCenterCell(1)} col-span-1 text-rose-500`}
                      >
                        {s.canceled}
                      </div>

                      {/* Match header column size: col-span-2 */}
                      <div
                        className={`${sd.table.desktopCell(2)} col-span-2 text-right`}
                      >
                        {formatCurrency(earning)}
                      </div>
                    </div>

                    {/* Mobile View */}

                    <div className={sd.table.mobileView}>
                      <div className="flex items-start gap-3">
                        <div className={sd.table.mobileImage}>
                          <img
                            src={s.image}
                            alt={s.name}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className={sd.table.mobileServiceHeader}>
                            <h3 className={sd.table.mobileServiceName}>
                              {s.name}
                            </h3>
                            <div className="text-sm font-medium">
                              {formatCurrency(s.price)}
                            </div>
                          </div>

                          <div className={sd.table.mobileStatsContainer}>
                            <div className={sd.table.mobileStatItem("emerald")}>
                              <Calendar size={14} />
                              <span className="leading-none">
                                {s.totalAppointments} Appointments
                              </span>
                            </div>

                            <div className={sd.table.mobileStatItem("emerald")}>
                              <CheckCircle size={14} />
                              <span className="leading-none text-emerald-700">
                                {s.completed} Completed
                              </span>
                            </div>

                            <div className={sd.table.mobileStatItem("red")}>
                              <XCircle size={14} />
                              <span className="leading-none text-red-500">
                                {s.canceled} Canceled
                              </span>
                            </div>

                            <div className={sd.table.mobileStatItem("emerald")}>
                              <BadgeIndianRupee size={14} />
                              <span className="leading-none">
                                Total Earning : {formatCurrency(earning)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Show more button */}

        {filteredServices.length > INITIAL_COUNT && (
          <div className={sd.showMore.container}>
            <button
              onClick={() => setShowAll((s) => !s)}
              className={sd.showMore.button}
            >
              {showAll
                ? "ShowLess"
                : `ShowMore(${filteredServices.length - INITIAL_COUNT})`}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// statCard

function StatCard({ icon, label, value }) {
  return (
    <div className={sd.statCard.container}>
      <div className={sd.statCard.iconContainer}>{icon}</div>

      <div>
        <div className={sd.statCard.label}>{label}</div>
        <div className={sd.statCard.value}>{value}</div>
      </div>
    </div>
  );
}
