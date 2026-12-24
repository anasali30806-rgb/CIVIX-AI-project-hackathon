import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Bell,
  Bot,
  Check,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  FilePlus2,
  Gauge,
  LayoutDashboard,
  LogOut,
  Map,
  MapPin,
  Menu,
  Search,
  Send,
  ShieldCheck,
  UserRound,
  X,
} from "lucide-react";
import { BrandLogo } from "../components/brand-logo";
import {
  createCitizenComplaint,
  firebaseErrorMessage,
  loadCitizenProfile,
  resendVerificationEmail,
  saveCitizenProfile,
  signOutCitizen,
  useFirebaseSession,
  watchCitizenComplaints,
} from "../lib/firebase";
const navigation = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "report", label: "Report an issue", icon: FilePlus2 },
  { id: "complaints", label: "My complaints", icon: ClipboardList },
  { id: "tracking", label: "Track a report", icon: Activity },
  { id: "map", label: "City issue map", icon: Map },
  { id: "assistant", label: "CIVIX Assistant", icon: Bot },
  { id: "analytics", label: "Analytics & reports", icon: Gauge },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "profile", label: "My profile", icon: UserRound },
  { id: "officer", label: "Officer preview", icon: ShieldCheck },
];
const demoReports = [
  {
    id: "CVX-24018",
    title: "Blocked storm drain",
    category: "Water & rain",
    area: "Gulshan-e-Iqbal",
    status: "In progress",
    priority: "High",
  },
  {
    id: "CVX-24012",
    title: "Street light outage",
    category: "Energy",
    area: "North Nazimabad",
    status: "Assigned",
    priority: "Normal",
  },
  {
    id: "CVX-23991",
    title: "Missed waste collection",
    category: "Clean city",
    area: "Saddar",
    status: "Resolved",
    priority: "Normal",
  },
];
export const Route = createFileRoute("/workspace")({
  validateSearch: (search) => ({
    view: typeof search.view === "string" ? search.view : "overview",
  }),
  head: () => ({ meta: [{ title: "Civic workspace — CIVIX AI" }] }),
  component: WorkspacePage,
});
function WorkspacePage() {
  const { view } = useSearch({ from: "/workspace" });
  const navigate = useNavigate({ from: "/workspace" });
  const { user, loading: authLoading, error: authError } = useFirebaseSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [submittedTrackingId, setSubmittedTrackingId] = useState("");
  const [selectedTrackingId, setSelectedTrackingId] = useState("");
  const [reports, setReports] = useState([]);
  const [profile, setProfile] = useState(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [dataError, setDataError] = useState("");
  const [authRefreshKey, setAuthRefreshKey] = useState(0);
  const currentView = navigation.some((item) => item.id === view) ? view : "overview";
  const activeItem = navigation.find((item) => item.id === currentView) ?? navigation[0];
  useEffect(() => {
    if (!user) {
      setReports([]);
      setProfile(null);
      setProfileLoading(false);
      setDataError("");
      return undefined;
    }

    let active = true;
    let unsubscribe;
    setProfileLoading(true);
    try {
      unsubscribe = watchCitizenComplaints(
        user.uid,
        setReports,
        (error) => active && setDataError(firebaseErrorMessage(error)),
      );
    } catch (error) {
      setDataError(firebaseErrorMessage(error));
    }
    loadCitizenProfile(user.uid)
      .then((savedProfile) => {
        if (active) setProfile(savedProfile);
      })
      .catch((error) => {
        if (active) setDataError(firebaseErrorMessage(error));
      })
      .finally(() => {
        if (active) setProfileLoading(false);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [user]);

  const changeView = (nextView) => {
    setNotice("");
    setSidebarOpen(false);
    if (nextView === "tracking") setSelectedTrackingId("");
    navigate({ search: (previous) => ({ ...previous, view: nextView }) });
  };
  const openTracking = (trackingId = "") => {
    changeView("tracking");
    setSelectedTrackingId(trackingId);
  };
  const handleSignOut = async () => {
    try {
      await signOutCitizen();
      setSidebarOpen(false);
      navigate({ to: "/login" });
    } catch (error) {
      setNotice(firebaseErrorMessage(error));
    }
  };
  return _jsxs("main", {
    className: "workspace",
    children: [
      _jsxs("aside", {
        className: `workspace-sidebar${sidebarOpen ? " workspace-sidebar--open" : ""}`,
        children: [
          _jsx(Link, {
            to: "/",
            className: "workspace-brand",
            "aria-label": "CIVIX AI home",
            children: _jsx(BrandLogo, {}),
          }),
          _jsx("p", { className: "workspace-sidebar__label", children: "CITIZEN WORKSPACE" }),
          _jsx("nav", {
            className: "workspace-nav",
            "aria-label": "Workspace navigation",
            children: navigation.map(({ id, label, icon: Icon }) =>
              _jsxs(
                "button",
                {
                  type: "button",
                  className: `workspace-nav__link${currentView === id ? " is-active" : ""}`,
                  onClick: () => changeView(id),
                  children: [
                    _jsx(Icon, { size: 17 }),
                    _jsx("span", { children: label }),
                    id === "notifications" &&
                      _jsx("i", { className: "workspace-nav__badge", children: "2" }),
                  ],
                },
                id,
              ),
            ),
          }),
          _jsxs("div", {
            className: "workspace-sidebar__bottom",
            children: [
              _jsxs("div", {
                className: "workspace-demo-tag",
                children: [_jsx("span", {}), user ? " FIREBASE ACCOUNT" : " SIGN-IN REQUIRED"],
              }),
              _jsxs("div", {
                className: "workspace-user",
                children: [
                  _jsx("span", { className: "workspace-avatar", children: "C" }),
                  _jsxs("span", {
                    children: [
                      _jsx("strong", {
                        children: user?.displayName || user?.email || "Guest",
                      }),
                      _jsx("small", {
                        children: user
                          ? user.emailVerified
                            ? "Verified citizen account"
                            : "Email verification pending"
                          : "No account signed in",
                      }),
                    ],
                  }),
                ],
              }),
              user
                ? _jsx(
                    "button",
                    {
                      type: "button",
                      className: "workspace-sidebar__action",
                      onClick: handleSignOut,
                      children: [
                        _jsx(LogOut, { size: 15 }),
                        _jsx("span", { children: "Sign out" }),
                      ],
                    },
                    "workspace-sidebar-sign-out",
                  )
                : _jsx(
                    Link,
                    {
                      to: "/login",
                      className: "workspace-sidebar__action",
                      children: "Sign in",
                    },
                    "workspace-sidebar-sign-in",
                  ),
            ],
          }),
        ],
      }),
      sidebarOpen &&
        _jsx(
          "button",
          {
            className: "workspace-backdrop",
            "aria-label": "Close navigation",
            onClick: () => setSidebarOpen(false),
          },
          "workspace-backdrop",
        ),
      _jsxs("section", {
        className: "workspace-main",
        children: [
          _jsxs("header", {
            className: "workspace-topbar",
            children: [
              _jsx("button", {
                className: "workspace-menu",
                "aria-label": "Open navigation",
                onClick: () => setSidebarOpen(true),
                children: _jsx(Menu, { size: 20 }),
              }),
              _jsxs("div", {
                className: "workspace-crumb",
                children: [
                  _jsx(Link, { to: "/", children: "CIVIX AI" }),
                  _jsx(ChevronRight, { size: 14 }),
                  _jsx("strong", { children: activeItem.label }),
                ],
              }),
              _jsxs("div", {
                className: "workspace-topbar__actions",
                children: [
                  _jsx("span", {
                    className: "workspace-demo-pill",
                    children: user ? "FIREBASE DATA" : "GUEST PREVIEW",
                  }),
                  _jsxs("button", {
                    "aria-label": "View notifications",
                    className: "workspace-icon-button",
                    onClick: () => changeView("notifications"),
                    children: [_jsx(Bell, { size: 17 }), _jsx("i", {})],
                  }),
                  _jsx("button", {
                    className: "workspace-avatar workspace-avatar--button",
                    "aria-label": "Open profile",
                    onClick: () => changeView("profile"),
                    children: (user?.displayName || user?.email || "C").slice(0, 1).toUpperCase(),
                  }),
                  user &&
                    _jsx(
                      "button",
                      {
                        className: "workspace-icon-button",
                        "aria-label": "Sign out",
                        title: "Sign out",
                        onClick: handleSignOut,
                        children: _jsx(LogOut, { size: 17 }),
                      },
                      "workspace-topbar-sign-out",
                    ),
                ],
              }),
            ],
          }),
          _jsxs("div", {
            className: "workspace-content",
            "data-session-refresh": authRefreshKey,
            children: [
              _jsxs("div", {
                className: "workspace-heading",
                children: [
                  _jsxs("div", {
                    children: [
                      _jsxs("p", {
                        className: "eyebrow",
                        children: [
                          _jsx("span", { className: "eyebrow-line" }),
                          " KARACHI / CITIZEN SERVICES",
                        ],
                      }),
                      _jsx("h1", { children: pageTitle(currentView) }),
                      _jsx("p", { children: pageSubtitle(currentView) }),
                    ],
                  }),
                  _jsxs("span", {
                    className: "workspace-heading__location",
                    children: [_jsx(MapPin, { size: 15 }), " Karachi, Pakistan"],
                  }),
                ],
              }),
              _jsxs("div", {
                className: "workspace-disclaimer",
                children: [
                  _jsx(CircleHelp, { size: 16 }),
                  _jsx("span", {
                    children: user
                      ? "Your citizen profile and submitted reports are stored in Firebase. Map markers, AI responses, officer tools and city-wide analytics remain illustrative previews."
                      : "Sign in to save a citizen profile and submit reports to Firebase. Map markers, AI responses and city-wide tools remain illustrative previews.",
                  }),
                ],
              }),
              authError &&
                _jsx("p", {
                  className: "workspace-form-error",
                  role: "alert",
                  children: authError,
                }),
              dataError &&
                _jsx("p", {
                  className: "workspace-form-error",
                  role: "alert",
                  children: dataError,
                }),
              authLoading &&
                _jsx("p", {
                  className: "workspace-panel-copy",
                  children: "Checking Firebase session…",
                }),
              notice &&
                _jsx("p", { className: "workspace-feedback", role: "status", children: notice }),
              currentView === "overview" &&
                _jsx(Overview, { onNavigate: changeView, onTrack: openTracking, reports }),
              currentView === "report" &&
                (!user
                  ? _jsx(SignInRequired, {})
                  : !user.emailVerified
                    ? _jsx(EmailVerificationRequired, {
                        user,
                        onVerified: () => setAuthRefreshKey((key) => key + 1),
                      })
                    : _jsx(ReportWizard, {
                        onComplete: async (report) => {
                          const id = await createCitizenComplaint(user, report);
                          setSubmittedTrackingId(id);
                          setSelectedTrackingId("");
                          navigate({ search: (previous) => ({ ...previous, view: "tracking" }) });
                          setNotice(`Report ${id} was saved to Firebase.`);
                        },
                      })),
              currentView === "complaints" && _jsx(Complaints, { onTrack: openTracking, reports }),
              currentView === "tracking" &&
                _jsx(Tracking, {
                  generatedId: submittedTrackingId,
                  initialId: selectedTrackingId,
                  reports,
                }),
              currentView === "map" && _jsx(CityMap, { onTrack: openTracking }),
              currentView === "assistant" &&
                _jsx(Assistant, { onReport: () => changeView("report") }),
              currentView === "analytics" && _jsx(Analytics, { reports }),
              currentView === "notifications" && _jsx(Notifications, {}),
              currentView === "profile" &&
                (user ? (
                  profileLoading ? (
                    <Panel title="Loading profile" eyebrow="FIREBASE PROFILE">
                      <p className="workspace-panel-copy">Loading your saved profile…</p>
                    </Panel>
                  ) : (
                    <Profile
                      user={user}
                      profile={profile}
                      onSave={async (values) => {
                        await saveCitizenProfile(user, values);
                        setProfile(values);
                        setNotice("Your profile was saved to Firebase.");
                      }}
                    />
                  )
                ) : (
                  <SignInRequired />
                )),
              currentView === "officer" && _jsx(Officer, {}),
              _jsxs("footer", {
                className: "workspace-footer",
                children: [
                  _jsxs(Link, {
                    to: "/",
                    children: [_jsx(ArrowLeft, { size: 14 }), " Back to CIVIX AI public site"],
                  }),
                  _jsx("span", { children: "Report. Understand. Prioritize. Resolve." }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function pageTitle(view) {
  return navigation.find((item) => item.id === view)?.label ?? "Overview";
}
function pageSubtitle(view) {
  const descriptions = {
    overview: "A neighborhood-first view of the things that matter.",
    report: "Share a local concern in a few clear steps.",
    complaints: "Review your reports saved to Firebase and their current status.",
    tracking: "Track a report submitted from your citizen account.",
    map: "Explore clearly marked sample issue locations across Karachi.",
    assistant: "Ask a civic question and explore a sample AI experience.",
    analytics: "A summary of your own submitted reports.",
    notifications: "Local preview messages for this demonstration.",
    profile: "Manage the citizen profile saved to your Firebase account.",
    officer: "A sample department queue for the officer experience.",
  };
  return descriptions[view] ?? descriptions.overview;
}
function SignInRequired() {
  return (
    <Panel title="Sign in to continue" eyebrow="CITIZEN ACCOUNT REQUIRED">
      <p className="workspace-panel-copy">
        Sign in or create a citizen account before saving profile details or submitting reports.
      </p>
      <Link to="/login" className="button button--primary">
        Open sign in <ArrowRight size={15} />
      </Link>
    </Panel>
  );
}
function EmailVerificationRequired({ user, onVerified }) {
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function checkVerification() {
    setBusy(true);
    setNotice("");
    try {
      await user.reload();
      await user.getIdToken(true);
      if (user.emailVerified) {
        setNotice("Email verified. You can now submit reports.");
        onVerified();
      } else {
        setNotice("Email is not verified yet. Open the link sent by email, then check again.");
      }
    } catch (error) {
      setNotice(firebaseErrorMessage(error));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Panel title="Verify your email first" eyebrow="ACCOUNT VERIFICATION">
      <p className="workspace-panel-copy">
        Firebase sent a verification link to {user.email}. Verify the address before sending a
        report.
      </p>
      <div className="wizard-actions">
        <button
          type="button"
          className="button button--quiet"
          disabled={busy}
          onClick={async () => {
            setBusy(true);
            setNotice("");
            try {
              await resendVerificationEmail(user);
              setNotice("A new verification email was sent.");
            } catch (error) {
              setNotice(firebaseErrorMessage(error));
            } finally {
              setBusy(false);
            }
          }}
        >
          Resend email
        </button>
        <button
          type="button"
          className="button button--primary"
          disabled={busy}
          onClick={checkVerification}
        >
          Check verification
        </button>
      </div>
      {notice && (
        <p className="workspace-feedback" role="status">
          {notice}
        </p>
      )}
    </Panel>
  );
}
function Panel({ title, eyebrow, action, children, className = "" }) {
  return _jsxs("section", {
    className: `workspace-panel ${className}`,
    children: [
      _jsxs("div", {
        className: "workspace-panel__heading",
        children: [
          _jsxs("div", {
            children: [
              eyebrow && _jsx("span", { className: "panel-kicker", children: eyebrow }),
              _jsx("h2", { children: title }),
            ],
          }),
          action,
        ],
      }),
      children,
    ],
  });
}
function Overview({ onNavigate, onTrack, reports }) {
  const metrics = [
    ["My reports", reports.length, ClipboardList],
    ["Awaiting review", reports.filter((report) => report.status === "Submitted").length, Activity],
    ["In progress", reports.filter((report) => report.status === "In progress").length, Gauge],
    ["Resolved", reports.filter((report) => report.status === "Resolved").length, Check],
  ];
  return _jsxs(_Fragment, {
    children: [
      _jsx("div", {
        className: "workspace-metrics",
        children: metrics.map(([label, value, Icon]) =>
          _jsxs(
            "article",
            {
              className: "workspace-metric",
              children: [
                _jsxs("span", {
                  children: [label, _jsx("i", { children: _jsx(Icon, { size: 17 }) })],
                }),
                _jsx("strong", { children: value }),
                _jsx("small", { children: "Your Firebase records" }),
              ],
            },
            label,
          ),
        ),
      }),
      _jsxs("div", {
        className: "workspace-grid",
        children: [
          _jsx(Panel, {
            title: "Recent reports",
            eyebrow: "YOUR NEIGHBORHOOD",
            action: _jsxs("button", {
              className: "workspace-text-action",
              onClick: () => onNavigate("complaints"),
              children: ["See all ", _jsx(ArrowRight, { size: 14 })],
            }),
            children: _jsx(ReportRows, {
              reports: reports.slice(0, 2),
              onSelect: onTrack,
            }),
          }),
          _jsxs(Panel, {
            title: "A small step goes a long way",
            eyebrow: "QUICK ACTION",
            children: [
              _jsx("p", {
                className: "workspace-panel-copy",
                children:
                  "Noticed something in your area? A clear location and short description can help make a concern easier to understand.",
              }),
              _jsxs("button", {
                className: "button button--primary",
                onClick: () => onNavigate("report"),
                children: ["Start a report ", _jsx(ArrowRight, { size: 16 })],
              }),
            ],
          }),
          _jsxs(Panel, {
            title: "City snapshot",
            eyebrow: "YOUR ACCOUNT",
            className: "workspace-insight",
            children: [
              _jsx("div", {
                className: "workspace-insight__icon",
                children: _jsx(Bot, { size: 21 }),
              }),
              _jsx("p", {
                children: reports.length
                  ? `${reports.length} report${reports.length === 1 ? "" : "s"} submitted from your account.`
                  : "Your submitted reports will appear here after you create one.",
              }),
              _jsx("small", { children: "Only your own Firebase reports are included." }),
            ],
          }),
          _jsx(Panel, {
            title: "Report journey",
            eyebrow: "HOW IT WORKS",
            children: _jsx("div", {
              className: "workspace-mini-steps",
              children: ["Report", "Understand", "Route", "Resolve"].map((item, index) =>
                _jsxs(
                  "div",
                  {
                    children: [
                      _jsx("span", { children: String(index + 1).padStart(2, "0") }),
                      _jsx("strong", { children: item }),
                    ],
                  },
                  item,
                ),
              ),
            }),
          }),
        ],
      }),
    ],
  });
}
function ReportWizard({ onComplete }) {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [images, setImages] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const steps = ["Category", "Details", "Location", "Images", "Review"];
  const categories = [
    "Water & rain",
    "Transportation",
    "Public safety",
    "Clean city",
    "Energy",
    "Community welfare",
  ];

  useEffect(() => () => images.forEach((image) => URL.revokeObjectURL(image.url)), [images]);

  function addImages(fileList) {
    const files = Array.from(fileList);
    if (files.length > 4) {
      setError("Choose up to 4 images.");
      return;
    }
    const invalid = files.find(
      (file) =>
        !["image/jpeg", "image/png", "image/webp"].includes(file.type) ||
        file.size > 5 * 1024 * 1024,
    );
    if (invalid) {
      setError("Images must be JPG, PNG or WebP and no larger than 5 MB each.");
      return;
    }
    setError("");
    setImages(files.map((file) => ({ file, name: file.name, url: URL.createObjectURL(file) })));
  }

  async function next() {
    if (step === 0 && !category) return setError("Choose a category to continue.");
    if (step === 1 && (!title.trim() || !description.trim()))
      return setError("Add a title and a short description to continue.");
    if (step === 2 && !area.trim())
      return setError("Add the neighborhood or area where this is happening.");
    setError("");
    if (step < 4) {
      setStep(step + 1);
      return;
    }

    setSaving(true);
    try {
      await onComplete({
        category,
        title,
        description,
        area,
        landmark,
        images: images.map((image) => image.file),
      });
    } catch (submitError) {
      setError(firebaseErrorMessage(submitError));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Panel title={`Step ${step + 1}: ${steps[step]}`} eyebrow="FIREBASE REPORT SUBMISSION">
      <div className="wizard-progress" aria-label={`Step ${step + 1} of 5`}>
        {steps.map((label, index) => (
          <div className={index <= step ? "is-current" : ""} key={label}>
            <i>{index < step ? <Check size={12} /> : index + 1}</i>
            <span>{label}</span>
          </div>
        ))}
      </div>
      {step === 0 && (
        <div className="workspace-category-grid">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={`workspace-category${category === item ? " is-selected" : ""}`}
              onClick={() => {
                setCategory(item);
                setError("");
              }}
            >
              <MapPin size={18} />
              <strong>{item}</strong>
              <span>Select service area</span>
            </button>
          ))}
        </div>
      )}
      {step === 1 && (
        <div className="workspace-form-grid">
          <label>
            Report title
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="e.g. Blocked storm drain"
              maxLength={90}
            />
          </label>
          <label className="workspace-form-grid__wide">
            What happened?
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              placeholder="Describe the issue and how it affects your neighborhood."
              rows={5}
              maxLength={600}
            />
          </label>
        </div>
      )}
      {step === 2 && (
        <div className="workspace-form-grid">
          <label>
            Neighborhood / area
            <input
              value={area}
              onChange={(event) => setArea(event.target.value)}
              placeholder="e.g. Gulshan-e-Iqbal"
            />
          </label>
          <label>
            Nearby landmark
            <input
              value={landmark}
              onChange={(event) => setLandmark(event.target.value)}
              placeholder="Optional landmark"
              maxLength={120}
            />
          </label>
          <div className="workspace-location-demo">
            <MapPin size={20} />
            <span>
              <strong>Location picker preview</strong>
              <small>
                Map coordinates are not collected in this form; area and landmark are saved.
              </small>
            </span>
          </div>
        </div>
      )}
      {step === 3 && (
        <div
          className="workspace-upload"
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            addImages(event.dataTransfer.files);
          }}
        >
          <input
            id="report-images"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            onChange={(event) => addImages(event.target.files)}
          />
          <label htmlFor="report-images">
            <FilePlus2 size={24} />
            <strong>Drop photos here or browse</strong>
            <small>Up to 4 JPG, PNG or WebP images, 5 MB each. Uploaded to Firebase Storage.</small>
          </label>
          {images.length > 0 && (
            <div className="workspace-image-previews">
              {images.map((image) => (
                <figure key={image.url}>
                  <img src={image.url} alt={`Preview: ${image.name}`} />
                  <figcaption>{image.name}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      )}
      {step === 4 && (
        <div className="workspace-review">
          <strong>{title || "Your civic report"}</strong>
          <p>{description || "No description entered."}</p>
          <dl>
            <div>
              <dt>Category</dt>
              <dd>{category || "Not selected"}</dd>
            </div>
            <div>
              <dt>Area</dt>
              <dd>{area || "Not provided"}</dd>
            </div>
            <div>
              <dt>Attachments</dt>
              <dd>{images.length || "None"}</dd>
            </div>
            <div>
              <dt>Submission</dt>
              <dd>Saved to your Firebase account</dd>
            </div>
          </dl>
        </div>
      )}
      {error && (
        <p className="workspace-form-error" role="alert">
          {error}
        </p>
      )}
      <div className="wizard-actions">
        {step > 0 && (
          <button
            type="button"
            className="button button--quiet"
            onClick={() => {
              setError("");
              setStep(step - 1);
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>
        )}
        <button type="button" className="button button--primary" onClick={next} disabled={saving}>
          {saving ? "Saving report…" : step === 4 ? "Submit report" : "Continue"}
          {!saving && <ArrowRight size={15} />}
        </button>
      </div>
    </Panel>
  );
}
function Complaints({ onTrack, reports }) {
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const filtered = reports.filter(
    (report) =>
      (filter === "All" || report.status === filter) &&
      `${report.title} ${report.id} ${report.area}`.toLowerCase().includes(search.toLowerCase()),
  );
  return _jsxs(Panel, {
    title: "Your reports",
    eyebrow: "YOUR FIREBASE REPORTS",
    action: _jsxs("button", {
      className: "button button--primary button--small",
      onClick: onTrack,
      children: [_jsx(Search, { size: 14 }), " Track a report"],
    }),
    children: [
      _jsxs("div", {
        className: "workspace-filters",
        children: [
          _jsxs("div", {
            className: "workspace-search",
            children: [
              _jsx(Search, { size: 16 }),
              _jsx("input", {
                value: search,
                onChange: (event) => setSearch(event.target.value),
                placeholder: "Search reports or area",
                "aria-label": "Search reports",
              }),
            ],
          }),
          _jsxs("select", {
            value: filter,
            onChange: (event) => setFilter(event.target.value),
            "aria-label": "Filter by status",
            children: [
              _jsx("option", { children: "All" }),
              _jsx("option", { children: "Submitted" }),
              _jsx("option", { children: "Assigned" }),
              _jsx("option", { children: "In progress" }),
              _jsx("option", { children: "Resolved" }),
            ],
          }),
        ],
      }),
      filtered.length
        ? _jsx(ReportRows, { reports: filtered, onSelect: onTrack })
        : _jsxs("div", {
            className: "workspace-empty",
            children: [
              _jsx(Search, { size: 20 }),
              _jsx("strong", {
                children: reports.length ? "No matching reports" : "No reports submitted yet",
              }),
              _jsx("span", {
                children: reports.length
                  ? "Try another search or status filter."
                  : "Reports submitted from this account will appear here.",
              }),
            ],
          }),
    ],
  });
}
function ReportRows({ reports, onSelect }) {
  return _jsx("div", {
    className: "workspace-report-list",
    children: reports.map((report) =>
      _jsxs(
        "button",
        {
          className: "workspace-report-row",
          onClick: () => onSelect(report.id),
          children: [
            _jsx("span", {
              className: "workspace-report-row__pin",
              children: _jsx(MapPin, { size: 16 }),
            }),
            _jsxs("span", {
              className: "workspace-report-row__main",
              children: [
                _jsx("strong", { children: report.title }),
                _jsxs("small", {
                  children: [report.id, " \u00B7 ", report.category, " \u00B7 ", report.area],
                }),
              ],
            }),
            _jsx("span", {
              className: `workspace-status workspace-status--${report.status.toLowerCase().replace(" ", "-")}`,
              children: report.status,
            }),
            _jsx(ChevronRight, { size: 16 }),
          ],
        },
        report.id,
      ),
    ),
  });
}
function Tracking({ generatedId, initialId: selectedId, reports }) {
  const initialId = selectedId || generatedId || "";
  const [trackingId, setTrackingId] = useState(initialId);
  const [searched, setSearched] = useState(initialId);
  const found = reports.find((report) => report.id.toLowerCase() === searched.toLowerCase());
  return _jsx("div", {
    className: "workspace-grid workspace-grid--single",
    children: _jsxs(Panel, {
      title: "Track your report",
      eyebrow: "YOUR FIREBASE RECORDS",
      children: [
        _jsxs("form", {
          className: "workspace-track-form",
          onSubmit: (event) => {
            event.preventDefault();
            setSearched(trackingId.trim());
          },
          children: [
            _jsx("label", { htmlFor: "tracking-id", children: "Enter tracking ID" }),
            _jsxs("div", {
              children: [
                _jsx("input", {
                  id: "tracking-id",
                  value: trackingId,
                  onChange: (event) => setTrackingId(event.target.value),
                  placeholder: "CVX-XXXXXXXX",
                }),
                _jsxs("button", {
                  className: "button button--primary",
                  children: ["Find report ", _jsx(Search, { size: 15 })],
                }),
              ],
            }),
          ],
        }),
        found
          ? _jsxs("div", {
              className: "workspace-track-result",
              children: [
                _jsxs("div", {
                  className: "workspace-track-result__top",
                  children: [
                    _jsxs("div", {
                      children: [
                        _jsxs("span", {
                          className: "panel-kicker",
                          children: [found.id, " \u00B7 YOUR REPORT"],
                        }),
                        _jsx("h3", { children: found.title }),
                        _jsxs("p", {
                          children: [
                            found.category,
                            " \u00B7 ",
                            found.area,
                            " \u00B7 Priority: ",
                            found.priority,
                          ],
                        }),
                      ],
                    }),
                    _jsx("span", { className: "workspace-status", children: found.status }),
                  ],
                }),
                _jsx("div", {
                  className: "workspace-timeline",
                  children: ["Submitted", "Assigned", "In progress", "Resolved"].map(
                    (item, index) =>
                      _jsxs(
                        "div",
                        {
                          className:
                            index <=
                            ["Submitted", "Assigned", "In progress", "Resolved"].indexOf(
                              found.status,
                            )
                              ? "is-done"
                              : "",
                          children: [
                            _jsx("i", {
                              children:
                                index <=
                                ["Submitted", "Assigned", "In progress", "Resolved"].indexOf(
                                  found.status,
                                )
                                  ? _jsx(Check, { size: 12 })
                                  : index + 1,
                            }),
                            _jsx("span", { children: item }),
                          ],
                        },
                        item,
                      ),
                  ),
                }),
              ],
            })
          : _jsxs("div", {
              className: "workspace-empty",
              children: [
                _jsx(CircleHelp, { size: 20 }),
                _jsx("strong", { children: "No matching report" }),
                _jsx("span", {
                  children: "Only reports belonging to your signed-in account are searchable.",
                }),
              ],
            }),
      ],
    }),
  });
}
function CityMap({ onTrack }) {
  const [category, setCategory] = useState("All categories");
  const [priority, setPriority] = useState("All priorities");
  const [areaSearch, setAreaSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  const filtered = demoReports.filter(
    (item) =>
      (category === "All categories" || item.category === category) &&
      (priority === "All priorities" || item.priority === priority) &&
      item.area.toLowerCase().includes(areaSearch.toLowerCase()),
  );
  return (
    <div className="workspace-grid workspace-grid--map">
      <Panel
        title="Karachi issue map"
        eyebrow="ILLUSTRATIVE DEMO LOCATIONS"
        className="workspace-map-panel"
      >
        <div className="workspace-map-toolbar">
          <label>
            Category
            <select value={category} onChange={(event) => setCategory(event.target.value)}>
              <option>All categories</option>
              {[...new Set(demoReports.map((item) => item.category))].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label>
            Priority
            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
              <option>All priorities</option>
              <option>High</option>
              <option>Normal</option>
            </select>
          </label>
          <label>
            Area
            <input
              value={areaSearch}
              onChange={(event) => setAreaSearch(event.target.value)}
              placeholder="Search neighborhoods"
            />
          </label>
        </div>
        <div className="workspace-map-legend">
          <span>
            <i className="map-key map-key--high" />
            High priority
          </span>
          <span>
            <i className="map-key" />
            Standard
          </span>
          <small>{filtered.length} illustrative records</small>
        </div>
        <div
          className="workspace-map-art"
          role="group"
          aria-label="Illustrative map of Karachi with sample issue markers"
        >
          <div className="workspace-map-art__grid" />
          <div className="workspace-map-road workspace-map-road--one" />
          <div className="workspace-map-road workspace-map-road--two" />
          <span className="workspace-map-neighborhood workspace-map-neighborhood--one">
            NORTH NAZIMABAD
          </span>
          <span className="workspace-map-neighborhood workspace-map-neighborhood--two">
            GULSHAN-E-IQBAL
          </span>
          <span className="workspace-map-neighborhood workspace-map-neighborhood--three">
            SADDAR
          </span>
          {filtered.map((item, index) => (
            <button
              type="button"
              className={`workspace-map-marker workspace-map-marker--${index}`}
              key={item.id}
              title={item.title}
              aria-label={`Show ${item.title} in ${item.area}`}
              onClick={() => setSelectedReport(item)}
            >
              <i />
            </button>
          ))}
          <span className="workspace-map-center">
            <MapPin size={17} /> KARACHI · SAMPLE VIEW
          </span>
        </div>
        {selectedReport && filtered.some((item) => item.id === selectedReport.id) && (
          <div className="workspace-map-selection">
            <span>
              <strong>{selectedReport.title}</strong>
              <small>
                {selectedReport.id} · {selectedReport.area} · {selectedReport.priority} priority
              </small>
            </span>
            <button className="workspace-text-action" onClick={() => onTrack(selectedReport.id)}>
              View report <ArrowRight size={13} />
            </button>
          </div>
        )}
        <p className="workspace-map-disclaimer">
          Illustrative neighborhood locations only. These are not live reports and do not use a
          connected map service.
        </p>
        {filtered.length ? (
          <ReportRows reports={filtered} onSelect={onTrack} />
        ) : (
          <div className="workspace-empty">
            <Search size={20} />
            <strong>No sample locations match</strong>
            <span>Adjust the category, priority or neighborhood search.</span>
          </div>
        )}
      </Panel>
    </div>
  );
}
function Assistant({ onReport }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! I can help you explore civic topics in this CIVIX Assistant demo. What would you like to know?",
    },
  ]);
  const [draft, setDraft] = useState("");
  const [language, setLanguage] = useState("English");
  const send = (text = draft) => {
    if (!text.trim()) return;
    setMessages((items) => [
      ...items,
      { role: "user", text },
      {
        role: "assistant",
        text: `Demo response (${language}): Thanks for asking. This sample assistant can help organize a civic concern, but it does not access live city information. You can start a report if you have a local issue to share.`,
      },
    ]);
    setDraft("");
  };
  return _jsxs(Panel, {
    title: "CIVIX Assistant",
    eyebrow: "DEMO CONVERSATION",
    children: [
      _jsxs("div", {
        className: "assistant-toolbar",
        children: [
          _jsxs("span", {
            children: [_jsx("i", {}), " Demonstration responses \u00B7 No AI service connected"],
          }),
          _jsxs("select", {
            value: language,
            onChange: (event) => setLanguage(event.target.value),
            "aria-label": "Assistant language",
            children: [
              _jsx("option", { children: "English" }),
              _jsx("option", { children: "Urdu" }),
              _jsx("option", { children: "Roman Urdu" }),
            ],
          }),
          _jsxs("button", {
            className: "workspace-text-action",
            onClick: () => setMessages([]),
            children: [_jsx(X, { size: 14 }), " Clear"],
          }),
        ],
      }),
      _jsxs("div", {
        className: "assistant-messages",
        "aria-live": "polite",
        children: [
          messages.map((message, index) =>
            _jsxs(
              "div",
              {
                className: `assistant-message assistant-message--${message.role}`,
                children: [
                  _jsx("span", {
                    children:
                      message.role === "assistant"
                        ? _jsx(Bot, { size: 16 })
                        : _jsx(UserRound, { size: 15 }),
                  }),
                  _jsx("p", { children: message.text }),
                ],
              },
              index,
            ),
          ),
          messages.length === 0 &&
            _jsxs("div", {
              className: "workspace-empty",
              children: [
                _jsx(Bot, { size: 22 }),
                _jsx("strong", { children: "Start a new conversation" }),
                _jsx("span", { children: "Responses are prewritten demonstrations." }),
              ],
            }),
        ],
      }),
      _jsx("div", {
        className: "assistant-suggestions",
        children: ["How do I report a water issue?", "What details should I include?"].map((item) =>
          _jsx("button", { onClick: () => send(item), children: item }, item),
        ),
      }),
      _jsxs("form", {
        className: "assistant-compose",
        onSubmit: (event) => {
          event.preventDefault();
          send();
        },
        children: [
          _jsx("input", {
            value: draft,
            onChange: (event) => setDraft(event.target.value),
            placeholder: "Ask a civic question\u2026",
            "aria-label": "Message CIVIX Assistant",
          }),
          _jsx("button", {
            className: "button button--primary",
            "aria-label": "Send message",
            children: _jsx(Send, { size: 16 }),
          }),
        ],
      }),
      _jsxs("button", {
        className: "workspace-text-action assistant-report-action",
        onClick: onReport,
        children: ["Start a report ", _jsx(ArrowRight, { size: 14 })],
      }),
    ],
  });
}
function Analytics({ reports }) {
  const counts = reports.reduce((result, report) => {
    result.set(report.category, (result.get(report.category) ?? 0) + 1);
    return result;
  }, new Map());
  const data = [...counts.entries()];
  const maxCount = Math.max(1, ...data.map(([, value]) => value));
  const resolvedCount = reports.filter((report) => report.status === "Resolved").length;
  const resolutionRate = reports.length ? Math.round((resolvedCount / reports.length) * 100) : 0;
  return _jsxs("div", {
    className: "workspace-grid",
    children: [
      _jsxs(Panel, {
        title: "Your reports by category",
        eyebrow: "YOUR FIREBASE RECORDS",
        children: [
          data.length
            ? _jsx("div", {
                className: "workspace-bars",
                children: data.map(([label, value]) =>
                  _jsxs(
                    "div",
                    {
                      className: "workspace-bar-row",
                      children: [
                        _jsx("span", { children: label }),
                        _jsx("i", {
                          children: _jsx("b", {
                            style: { width: `${Math.max((value / maxCount) * 100, 4)}%` },
                          }),
                        }),
                        _jsx("strong", { children: value }),
                      ],
                    },
                    label,
                  ),
                ),
              })
            : _jsx("p", {
                className: "workspace-panel-copy",
                children: "Submit a report to see your personal category breakdown.",
              }),
          _jsx("p", {
            className: "workspace-panel-copy",
            children: "Only reports belonging to your signed-in account are included.",
          }),
        ],
      }),
      _jsxs(Panel, {
        title: "Your report activity",
        eyebrow: "PERSONAL SUMMARY",
        children: [
          _jsxs("div", {
            className: "analytics-summary",
            children: [
              _jsx("strong", { children: `${resolutionRate}%` }),
              _jsx("span", { children: "of your reports marked resolved" }),
              _jsx("div", { children: _jsx("i", { style: { width: `${resolutionRate}%` } }) }),
              _jsx("small", {
                children: `${resolvedCount} resolved of ${reports.length} submitted.`,
              }),
            ],
          }),
          _jsxs("div", {
            className: "workspace-mini-steps",
            children: [
              _jsxs("div", {
                children: [
                  _jsx("span", { children: "01" }),
                  _jsx("strong", { children: "Community reports" }),
                ],
              }),
              _jsxs("div", {
                children: [
                  _jsx("span", { children: "02" }),
                  _jsx("strong", { children: "Clearer city insights" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Notifications() {
  const [items, setItems] = useState([
    { text: "Sample update: CVX-24018 is marked in progress.", time: "Today · Demo", read: false },
    { text: "Sample update: CVX-23991 is marked resolved.", time: "Yesterday · Demo", read: false },
    { text: "Welcome to the CIVIX AI demonstration workspace.", time: "Demo message", read: true },
  ]);
  return _jsx(Panel, {
    title: "Your notifications",
    eyebrow: "LOCAL SAMPLE MESSAGES",
    action: _jsx("button", {
      className: "workspace-text-action",
      onClick: () => setItems((all) => all.map((item) => ({ ...item, read: true }))),
      children: "Mark all read",
    }),
    children: _jsx("div", {
      className: "workspace-notifications",
      children: items.map((item, index) =>
        _jsxs(
          "article",
          {
            className: item.read ? "" : "is-unread",
            children: [
              _jsx("span", { children: _jsx(Bell, { size: 16 }) }),
              _jsxs("div", {
                children: [
                  _jsx("p", { children: item.text }),
                  _jsx("small", { children: item.time }),
                ],
              }),
              _jsx("button", {
                className: "workspace-text-action",
                onClick: () =>
                  setItems((all) =>
                    all.map((entry, itemIndex) =>
                      itemIndex === index ? { ...entry, read: !entry.read } : entry,
                    ),
                  ),
                children: item.read ? "Mark unread" : "Mark read",
              }),
            ],
          },
          index,
        ),
      ),
    }),
  });
}
function Profile({ user, profile, onSave }) {
  const [values, setValues] = useState({
    displayName: profile?.displayName ?? user.displayName ?? "",
    neighborhood: profile?.neighborhood ?? "",
    preferredLanguage: profile?.preferredLanguage ?? "English",
    productUpdates: profile?.productUpdates ?? false,
  });
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setValues({
      displayName: profile?.displayName ?? user.displayName ?? "",
      neighborhood: profile?.neighborhood ?? "",
      preferredLanguage: profile?.preferredLanguage ?? "English",
      productUpdates: profile?.productUpdates ?? false,
    });
  }, [profile, user.displayName]);

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setNotice("");
    try {
      await onSave(values);
      setNotice("Profile changes saved to Firebase.");
    } catch (error) {
      setNotice(firebaseErrorMessage(error));
    } finally {
      setSaving(false);
    }
  }

  return (
    <Panel title="My citizen profile" eyebrow="FIREBASE PROFILE">
      <form className="workspace-form-grid" onSubmit={submit}>
        <label>
          Display name
          <input
            value={values.displayName}
            onChange={(event) =>
              setValues((current) => ({ ...current, displayName: event.target.value }))
            }
            maxLength={100}
            required
          />
        </label>
        <label>
          Email address
          <input type="email" value={user.email ?? ""} readOnly />
        </label>
        <label>
          Preferred language
          <select
            value={values.preferredLanguage}
            onChange={(event) =>
              setValues((current) => ({ ...current, preferredLanguage: event.target.value }))
            }
          >
            <option>English</option>
            <option>Urdu</option>
            <option>Roman Urdu</option>
          </select>
        </label>
        <label>
          Neighborhood
          <input
            value={values.neighborhood}
            onChange={(event) =>
              setValues((current) => ({ ...current, neighborhood: event.target.value }))
            }
            placeholder="Choose an area"
            maxLength={120}
          />
        </label>
        <div className="workspace-form-grid__wide">
          <div className="workspace-settings-row">
            <span>
              <strong>Product updates preference</strong>
              <small>Saved to your profile; external messages are not configured.</small>
            </span>
            <input
              type="checkbox"
              aria-label="Enable product updates"
              checked={values.productUpdates}
              onChange={(event) =>
                setValues((current) => ({ ...current, productUpdates: event.target.checked }))
              }
            />
          </div>
          <button className="button button--primary" disabled={saving}>
            {saving ? "Saving…" : "Save profile"} {!saving && <Check size={15} />}
          </button>
        </div>
      </form>
      {notice && (
        <p className="workspace-feedback" role="status">
          {notice}
        </p>
      )}
    </Panel>
  );
}
function Officer() {
  const [report, setReport] = useState(demoReports[0]);
  const [status, setStatus] = useState(demoReports[0].status);
  const [updated, setUpdated] = useState(false);
  const [evidenceName, setEvidenceName] = useState("");

  function chooseReport(id) {
    const selected = demoReports.find((item) => item.id === id);
    if (selected) {
      setReport(selected);
      setStatus(selected.status);
      setUpdated(false);
    }
  }

  return (
    <div className="workspace-grid">
      <Panel title="Department priority queue" eyebrow="OFFICER DEMO">
        <ReportRows
          reports={demoReports.filter((item) => item.status !== "Resolved")}
          onSelect={chooseReport}
        />
      </Panel>
      <Panel title="Update sample status" eyebrow="LOCAL INTERACTION">
        <div className="workspace-officer-selected">
          <strong>{report.title}</strong>
          <small>
            {report.id} · {report.area} · {report.priority} priority
          </small>
        </div>
        <label className="workspace-status-select">
          Status
          <select
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setUpdated(false);
            }}
          >
            <option>Assigned</option>
            <option>In progress</option>
            <option>Resolved</option>
          </select>
        </label>
        <label className="workspace-status-select">
          Resolution evidence (optional)
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => setEvidenceName(event.target.files?.[0]?.name ?? "")}
          />
        </label>
        {evidenceName && (
          <p className="workspace-panel-copy">Selected preview file: {evidenceName}</p>
        )}
        <div className="workspace-officer-note">
          <Bot size={18} />
          <span>
            <strong>Suggested next step</strong>
            <small>
              Confirm the reported location before preparing a department update. Sample
              recommendation only.
            </small>
          </span>
        </div>
        <button className="button button--primary button--small" onClick={() => setUpdated(true)}>
          Save local preview
        </button>
        {updated && (
          <p className="workspace-feedback" role="status">
            Preview status for {report.id} is now “{status}”. Nothing was sent to an authority.
          </p>
        )}
      </Panel>
    </div>
  );
}
