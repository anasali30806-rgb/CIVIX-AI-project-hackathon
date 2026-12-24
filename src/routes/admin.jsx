import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  Bell,
  CarFront,
  ChevronRight,
  CircleHelp,
  Droplets,
  Gauge,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Map,
  MapPin,
  Recycle,
  Settings2,
  ShieldCheck,
  UsersRound,
  Zap,
} from "lucide-react";
import { BrandIcon, BrandLogo } from "../components/brand-logo";
import {
  bootstrapAdminAccess,
  canBootstrapAdmin,
  firebaseErrorMessage,
  hasAdminClaim,
  signOutCitizen,
  useFirebaseSession,
  watchAdminComplaints,
} from "../lib/firebase";
export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "City dashboard — CIVIX AI" },
      {
        name: "description",
        content: "Secure CIVIX AI administration dashboard for Karachi reports.",
      },
      { property: "og:title", content: "City dashboard — CIVIX AI" },
      { property: "og:description", content: "A clear city view, built around civic action." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AdminPage,
});
function AdminPage() {
  const { user, loading: authLoading, error: authError } = useFirebaseSession();
  const [isAdmin, setIsAdmin] = useState(false);
  const [claimLoading, setClaimLoading] = useState(true);
  const [claimVersion, setClaimVersion] = useState(0);
  const [reports, setReports] = useState([]);
  const [reportsLoading, setReportsLoading] = useState(true);
  const [error, setError] = useState("");
  const [bootstrapLoading, setBootstrapLoading] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe;

    if (authLoading)
      return () => {
        active = false;
      };
    if (!user) {
      setIsAdmin(false);
      setReports([]);
      setClaimLoading(false);
      setReportsLoading(false);
      return () => {
        active = false;
      };
    }

    setClaimLoading(true);
    setReportsLoading(true);
    hasAdminClaim(user)
      .then((hasAccess) => {
        if (!active) return;
        setIsAdmin(hasAccess);
        if (hasAccess) {
          unsubscribe = watchAdminComplaints(
            (items) => {
              if (!active) return;
              setReports(items);
              setReportsLoading(false);
            },
            (watchError) => {
              if (!active) return;
              setError(firebaseErrorMessage(watchError));
              setReportsLoading(false);
            },
          );
        } else {
          setReportsLoading(false);
        }
      })
      .catch((claimError) => {
        if (!active) return;
        setError(firebaseErrorMessage(claimError));
        setReportsLoading(false);
      })
      .finally(() => {
        if (active) setClaimLoading(false);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [authLoading, claimVersion, user]);

  if (authLoading || claimLoading) {
    return (
      <AdminAccessCard
        title="Checking secure admin access…"
        message="Loading the verified Firebase session."
      />
    );
  }
  if (!user || !isAdmin) {
    return (
      <AdminAccessCard
        title={user ? "Administrator access required" : "Sign in to the city dashboard"}
        message={
          user
            ? `Signed in as ${user.email}. This account cannot view citizen reports unless it has the admin claim.`
            : "Only authorized administrators can view reports and citizen-submitted data."
        }
        error={error || authError}
        user={user}
        canBootstrap={canBootstrapAdmin(user)}
        busy={bootstrapLoading}
        onBootstrap={async () => {
          setBootstrapLoading(true);
          setError("");
          try {
            await bootstrapAdminAccess(user);
            setClaimVersion((version) => version + 1);
          } catch (bootstrapError) {
            setError(firebaseErrorMessage(bootstrapError));
          } finally {
            setBootstrapLoading(false);
          }
        }}
        onSignOut={async () => {
          try {
            await signOutCitizen();
          } catch (signOutError) {
            setError(firebaseErrorMessage(signOutError));
          }
        }}
      />
    );
  }

  return _jsxs("main", {
    className: "admin-app",
    children: [
      _jsxs("aside", {
        className: "admin-sidebar",
        "aria-label": "Admin navigation",
        children: [
          _jsx(Link, {
            to: "/",
            className: "sidebar-mark",
            "aria-label": "CIVIX AI public home",
            children: _jsx(BrandIcon, {}),
          }),
          _jsx("span", { className: "sidebar-caption", children: "CITY SYSTEM" }),
          _jsxs("nav", {
            className: "sidebar-nav",
            children: [
              _jsxs(Link, {
                to: "/admin",
                className: "sidebar-link sidebar-link--active",
                "aria-current": "page",
                children: [
                  _jsx(LayoutDashboard, { size: 18 }),
                  _jsx("span", { children: "Overview" }),
                  _jsx("span", { className: "sidebar-link__indicator" }),
                ],
              }),
              _jsxs(Link, {
                to: "/",
                className: "sidebar-link",
                children: [_jsx(Map, { size: 18 }), _jsx("span", { children: "Public site" })],
              }),
              _jsxs(Link, {
                to: "/login",
                className: "sidebar-link",
                children: [_jsx(UsersRound, { size: 18 }), _jsx("span", { children: "Account" })],
              }),
            ],
          }),
          _jsxs("div", {
            className: "sidebar-bottom",
            children: [
              _jsxs("div", {
                className: "sidebar-city",
                children: [
                  _jsx("span", {
                    className: "sidebar-city__pin",
                    children: _jsx(MapPin, { size: 15 }),
                  }),
                  _jsxs("span", {
                    children: [
                      _jsx("strong", { children: "Karachi" }),
                      _jsx("small", { children: "City workspace" }),
                    ],
                  }),
                ],
              }),
              _jsxs(Link, {
                to: "/login",
                className: "sidebar-account",
                children: [
                  _jsx("span", { className: "sidebar-avatar", children: "C" }),
                  _jsxs("span", {
                    children: [
                      _jsx("strong", { children: user.displayName || user.email }),
                      _jsx("small", { children: "Authorized administrator" }),
                    ],
                  }),
                  _jsx(ChevronRight, { size: 15 }),
                ],
              }),
              _jsxs("button", {
                type: "button",
                className: "sidebar-sign-out",
                onClick: async () => {
                  try {
                    await signOutCitizen();
                  } catch (signOutError) {
                    setError(firebaseErrorMessage(signOutError));
                  }
                },
                children: [_jsx(LogOut, { size: 15 }), " Sign out"],
              }),
            ],
          }),
        ],
      }),
      _jsxs("div", {
        className: "admin-main",
        children: [
          _jsxs("header", {
            className: "admin-topbar",
            children: [
              _jsxs("div", {
                className: "admin-breadcrumb",
                children: [
                  _jsx("span", { children: "City workspace" }),
                  _jsx(ChevronRight, { size: 14 }),
                  _jsx("strong", { children: "Overview" }),
                ],
              }),
              _jsxs("div", {
                className: "admin-topbar__actions",
                children: [
                  _jsxs("span", {
                    className: "preview-badge",
                    children: [_jsx("span", {}), " LIVE FIREBASE DATA"],
                  }),
                  _jsx("button", {
                    type: "button",
                    className: "icon-button",
                    "aria-label": "Notifications are not connected",
                    title: "Notifications are not connected",
                    children: _jsx(Bell, { size: 18 }),
                  }),
                  _jsx(Link, {
                    to: "/login",
                    className: "admin-profile",
                    children: (user.displayName || user.email || "A").slice(0, 1).toUpperCase(),
                  }),
                ],
              }),
            ],
          }),
          _jsxs("div", {
            className: "admin-content",
            children: [
              _jsxs("section", {
                className: "admin-welcome",
                children: [
                  _jsxs("div", {
                    className: "admin-welcome__copy",
                    children: [
                      _jsxs("p", {
                        className: "eyebrow",
                        children: [
                          _jsx("span", { className: "eyebrow-line" }),
                          " KARACHI / CITY INTELLIGENCE",
                        ],
                      }),
                      _jsx("h1", { children: "A clearer view of your city." }),
                      _jsx("p", {
                        children:
                          "Bring local concerns into focus and create a shared path to action.",
                      }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "admin-welcome__brand",
                    children: [
                      _jsx(BrandLogo, { className: "brand-wordmark--dashboard" }),
                      _jsx("span", {
                        children: "TURNING KARACHI'S PROBLEMS INTO INTELLIGENT SOLUTIONS",
                      }),
                    ],
                  }),
                ],
              }),
              _jsxs("div", {
                className: "admin-notice",
                children: [
                  _jsx("span", {
                    className: "admin-notice__icon",
                    children: _jsx(Activity, { size: 18 }),
                  }),
                  _jsxs("span", {
                    children: [
                      _jsx("strong", { children: "Firebase reports are live" }),
                      _jsx("small", {
                        children:
                          "The report queue below reads from Firestore. Map coordinates and officer workflows are not connected.",
                      }),
                    ],
                  }),
                  _jsxs(Link, {
                    to: "/",
                    className: "admin-notice__link",
                    children: ["View public page ", _jsx(ArrowRight, { size: 15 })],
                  }),
                ],
              }),
              error &&
                _jsx("p", {
                  className: "admin-access-error",
                  role: "alert",
                  children: error,
                }),
              _jsxs("div", {
                className: "metric-grid",
                "aria-label": "City dashboard metrics",
                children: [
                  _jsxs("article", {
                    className: "metric-card",
                    children: [
                      _jsxs("span", {
                        className: "metric-card__top",
                        children: [
                          _jsx("span", { children: "New reports" }),
                          _jsx("span", {
                            className: "metric-icon metric-icon--blue",
                            children: _jsx(Activity, { size: 17 }),
                          }),
                        ],
                      }),
                      _jsx("strong", {
                        children: reports.filter((report) => report.status === "Submitted").length,
                      }),
                      _jsx("small", { children: "Live Firestore reports" }),
                    ],
                  }),
                  _jsxs("article", {
                    className: "metric-card",
                    children: [
                      _jsxs("span", {
                        className: "metric-card__top",
                        children: [
                          _jsx("span", { children: "In progress" }),
                          _jsx("span", {
                            className: "metric-icon metric-icon--teal",
                            children: _jsx(Gauge, { size: 17 }),
                          }),
                        ],
                      }),
                      _jsx("strong", {
                        children: reports.filter((report) => report.status === "In progress")
                          .length,
                      }),
                      _jsx("small", { children: "Live Firestore reports" }),
                    ],
                  }),
                  _jsxs("article", {
                    className: "metric-card",
                    children: [
                      _jsxs("span", {
                        className: "metric-card__top",
                        children: [
                          _jsx("span", { children: "Resolved" }),
                          _jsx("span", {
                            className: "metric-icon metric-icon--green",
                            children: _jsx(ShieldCheck, { size: 17 }),
                          }),
                        ],
                      }),
                      _jsx("strong", {
                        children: reports.filter((report) => report.status === "Resolved").length,
                      }),
                      _jsx("small", { children: "Live Firestore reports" }),
                    ],
                  }),
                  _jsxs("article", {
                    className: "metric-card",
                    children: [
                      _jsxs("span", {
                        className: "metric-card__top",
                        children: [
                          _jsx("span", { children: "Priority attention" }),
                          _jsx("span", {
                            className: "metric-icon metric-icon--amber",
                            children: _jsx(Bell, { size: 17 }),
                          }),
                        ],
                      }),
                      _jsx("strong", {
                        children: reports.filter(
                          (report) => report.priority === "High" || report.priority === "Critical",
                        ).length,
                      }),
                      _jsx("small", { children: "High/critical priority" }),
                    ],
                  }),
                ],
              }),
              _jsxs("div", {
                className: "admin-dashboard-grid",
                children: [
                  _jsxs("section", {
                    className: "dashboard-panel city-map-panel",
                    children: [
                      _jsxs("div", {
                        className: "panel-heading",
                        children: [
                          _jsxs("div", {
                            children: [
                              _jsx("span", { className: "panel-kicker", children: "CITY VIEW" }),
                              _jsx("h2", { children: "Reports by location" }),
                            ],
                          }),
                          _jsxs("button", {
                            type: "button",
                            className: "panel-filter",
                            disabled: true,
                            children: ["All service areas ", _jsx(ChevronRight, { size: 14 })],
                          }),
                        ],
                      }),
                      _jsxs("div", {
                        className: "empty-map",
                        children: [
                          _jsx("div", { className: "empty-map__grid" }),
                          _jsx("div", { className: "empty-map__ring empty-map__ring--one" }),
                          _jsx("div", { className: "empty-map__ring empty-map__ring--two" }),
                          _jsx("span", {
                            className: "empty-map__pin",
                            children: _jsx(MapPin, { size: 22 }),
                          }),
                          _jsx("span", { className: "empty-map__dot empty-map__dot--one" }),
                          _jsx("span", { className: "empty-map__dot empty-map__dot--two" }),
                          _jsxs("div", {
                            className: "empty-map__message",
                            children: [
                              _jsx("strong", { children: "Reports have no coordinates" }),
                              _jsx("span", {
                                children: "Reports are saved, but location is currently text-only.",
                              }),
                            ],
                          }),
                          _jsx("span", {
                            className: "empty-map__place",
                            children: "KARACHI \u00B7 PAKISTAN",
                          }),
                        ],
                      }),
                      _jsxs("div", {
                        className: "map-legend",
                        children: [
                          _jsxs("span", {
                            children: [
                              _jsx("i", { className: "legend-dot legend-dot--blue" }),
                              "New",
                            ],
                          }),
                          _jsxs("span", {
                            children: [
                              _jsx("i", { className: "legend-dot legend-dot--teal" }),
                              "In progress",
                            ],
                          }),
                          _jsxs("span", {
                            children: [
                              _jsx("i", { className: "legend-dot legend-dot--green" }),
                              "Resolved",
                            ],
                          }),
                          _jsx("span", {
                            className: "map-legend__empty",
                            children: "Map not connected",
                          }),
                        ],
                      }),
                    ],
                  }),
                  _jsxs("section", {
                    className: "dashboard-panel service-panel",
                    children: [
                      _jsxs("div", {
                        className: "panel-heading",
                        children: [
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "panel-kicker",
                                children: "CIVIC SERVICES",
                              }),
                              _jsx("h2", { children: "Six ways to serve" }),
                            ],
                          }),
                          _jsx("span", { className: "service-count", children: "06 AREAS" }),
                        ],
                      }),
                      _jsxs("div", {
                        className: "service-list",
                        children: [
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "service-list__icon service-list__icon--blue",
                                children: _jsx(Droplets, { size: 16 }),
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", { children: "Paani Alert" }),
                                  _jsx("small", { children: "Water & rain" }),
                                ],
                              }),
                              _jsx(ArrowDownRight, { size: 15 }),
                            ],
                          }),
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "service-list__icon service-list__icon--sky",
                                children: _jsx(CarFront, { size: 16 }),
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", { children: "Safar Saathi" }),
                                  _jsx("small", { children: "Transportation" }),
                                ],
                              }),
                              _jsx(ArrowDownRight, { size: 15 }),
                            ],
                          }),
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "service-list__icon service-list__icon--green",
                                children: _jsx(ShieldCheck, { size: 16 }),
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", { children: "Mehfooz" }),
                                  _jsx("small", { children: "Public safety" }),
                                ],
                              }),
                              _jsx(ArrowDownRight, { size: 15 }),
                            ],
                          }),
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "service-list__icon service-list__icon--mint",
                                children: _jsx(Recycle, { size: 16 }),
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", { children: "Saaf Karachi" }),
                                  _jsx("small", { children: "Waste management" }),
                                ],
                              }),
                              _jsx(ArrowDownRight, { size: 15 }),
                            ],
                          }),
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "service-list__icon service-list__icon--amber",
                                children: _jsx(Zap, { size: 16 }),
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", { children: "Bijli Buddy" }),
                                  _jsx("small", { children: "Energy" }),
                                ],
                              }),
                              _jsx(ArrowDownRight, { size: 15 }),
                            ],
                          }),
                          _jsxs("div", {
                            children: [
                              _jsx("span", {
                                className: "service-list__icon service-list__icon--rose",
                                children: _jsx(HeartHandshake, { size: 16 }),
                              }),
                              _jsxs("span", {
                                children: [
                                  _jsx("strong", { children: "Khidmat" }),
                                  _jsx("small", { children: "Community welfare" }),
                                ],
                              }),
                              _jsx(ArrowDownRight, { size: 15 }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              _jsx(AdminReportsPanel, { reports, loading: reportsLoading }),
              _jsxs("section", {
                className: "admin-footer-card",
                children: [
                  _jsxs("div", {
                    className: "admin-footer-card__brand",
                    children: [
                      _jsx(BrandLogo, { className: "brand-wordmark--footer-card" }),
                      _jsx("span", { children: "Report. Understand. Prioritize. Resolve." }),
                    ],
                  }),
                  _jsxs("div", {
                    className: "admin-footer-card__right",
                    children: [
                      _jsxs("span", {
                        children: [
                          _jsx(CircleHelp, { size: 15 }),
                          " A people-first view of Karachi",
                        ],
                      }),
                      _jsxs(Link, {
                        to: "/",
                        className: "footer-site-link",
                        children: ["Go to public site ", _jsx(ArrowRight, { size: 14 })],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          _jsxs("footer", {
            className: "admin-footer",
            children: [
              _jsx("span", { children: "\u00A9 2026 CIVIX AI" }),
              _jsx("span", { children: "Karachi Smart City Intelligence Platform" }),
              _jsxs(Link, {
                to: "/login",
                children: [_jsx(Settings2, { size: 14 }), " Account settings"],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

function AdminAccessCard({
  title,
  message,
  error,
  user,
  canBootstrap = false,
  busy = false,
  onBootstrap,
  onSignOut,
}) {
  return (
    <main className="admin-access-page">
      <section className="admin-access-card">
        <Link to="/" aria-label="CIVIX AI home">
          <BrandLogo className="brand-wordmark--dashboard" />
        </Link>
        <span className="panel-kicker">CIVIX AI · SECURE ADMIN</span>
        <h1>{title}</h1>
        <p>{message}</p>
        {error && (
          <p className="admin-access-error" role="alert">
            {error}
          </p>
        )}
        {!user ? (
          <Link to="/login" className="button button--primary">
            Sign in with admin account <ArrowRight size={15} />
          </Link>
        ) : canBootstrap ? (
          <button
            type="button"
            className="button button--primary"
            disabled={busy}
            onClick={onBootstrap}
          >
            {busy ? "Verifying admin access…" : "Initialize admin access"}
          </button>
        ) : (
          <div className="admin-access-actions">
            <Link to="/login" className="button button--quiet">
              Switch account
            </Link>
            <button type="button" className="button button--quiet" onClick={onSignOut}>
              Sign out
            </button>
          </div>
        )}
        {canBootstrap && (
          <small>
            The configured, verified admin email must be signed in. Firebase grants the admin claim
            on the server; this page never sets roles itself.
          </small>
        )}
        <Link to="/" className="admin-access-home">
          Back to public site
        </Link>
      </section>
    </main>
  );
}

function AdminReportsPanel({ reports, loading }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const statuses = [...new Set(reports.map((report) => report.status))];
  const filtered = reports.filter(
    (report) =>
      (status === "All" || report.status === status) &&
      `${report.id} ${report.title} ${report.description} ${report.category} ${report.area}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );

  return (
    <section className="dashboard-panel admin-live-reports">
      <div className="panel-heading">
        <div>
          <span className="panel-kicker">CLOUD FIRESTORE</span>
          <h2>All citizen reports</h2>
        </div>
        <span className="service-count">{reports.length} TOTAL</span>
      </div>
      <div className="admin-report-filters">
        <label>
          Search reports
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Tracking ID, title, area…"
          />
        </label>
        <label>
          Status
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All</option>
            {statuses.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      {loading ? (
        <p className="admin-report-empty">Loading reports from Firebase…</p>
      ) : filtered.length ? (
        <div className="admin-live-report-list">
          {filtered.map((report) => (
            <article className="admin-live-report" key={report.documentId}>
              <div className="admin-live-report__heading">
                <div>
                  <strong>{report.title}</strong>
                  <small>
                    {report.id} · {report.category} · {report.area}
                  </small>
                </div>
                <span
                  className={`workspace-status workspace-status--${report.status.toLowerCase().replaceAll(" ", "-")}`}
                >
                  {report.status}
                </span>
              </div>
              <p>{report.description}</p>
              <div className="admin-live-report__meta">
                <span>Priority: {report.priority}</span>
                <span>{report.imagePaths?.length ?? 0} photo(s)</span>
                <time dateTime={report.createdAt ?? undefined}>
                  {report.createdAt
                    ? new Date(report.createdAt).toLocaleString()
                    : "Just submitted"}
                </time>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="admin-report-empty">
          {reports.length
            ? "No reports match these filters."
            : "No citizen reports have been submitted yet."}
        </p>
      )}
    </section>
  );
}
