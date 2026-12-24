import { useState } from "react";
import { Link, createFileRoute, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { BrandLogo } from "../components/brand-logo";
import {
  firebaseErrorMessage,
  isFirebaseConfigured,
  registerCitizen,
  requestPasswordReset,
  signInCitizen,
  signOutCitizen,
  useFirebaseSession,
} from "../lib/firebase";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign in — CIVIX AI" },
      { name: "description", content: "Citizen account access for the CIVIX AI civic platform." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const [mode, setMode] = useState("login");
  const [notice, setNotice] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { user, loading } = useFirebaseSession();

  async function handleSubmit(event) {
    event.preventDefault();
    setNotice("");
    const formData = new FormData(event.currentTarget);
    const email = String(formData.get("email") ?? "").trim();

    try {
      if (mode === "reset") {
        await requestPasswordReset(email);
        setNotice(
          "If an account exists for that email, Firebase will send password reset instructions.",
        );
        return;
      }

      const password = String(formData.get("password") ?? "");
      if (mode === "register") {
        const displayName = String(formData.get("name") ?? "").trim();
        await registerCitizen({ email, password, displayName });
        setNotice(
          "Account and citizen profile created. Check your email and verify it before submitting reports.",
        );
        return;
      }

      const credential = await signInCitizen({ email, password });
      setNotice(`Signed in as ${credential.user.email}.`);
      navigate({ to: "/workspace", search: { view: "overview" } });
    } catch (error) {
      setNotice(firebaseErrorMessage(error));
    }
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setNotice("");
  }

  const isReset = mode === "reset";
  const isRegister = mode === "register";

  return (
    <main className="login-page">
      <header className="login-header">
        <Link to="/" aria-label="Back to CIVIX AI home">
          <BrandLogo className="brand-wordmark--login-header" />
        </Link>
        <Link to="/" className="login-back">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </header>
      <div className="login-layout">
        <section className="login-story">
          <div className="login-story__glow" />
          <div className="login-story__content">
            <span className="login-kicker">
              <span className="live-dot" /> YOUR CITY, IN THE LOOP
            </span>
            <div className="login-logo-plaque">
              <BrandLogo className="brand-wordmark--login" />
            </div>
            <h1>Better things happen when we pay attention.</h1>
            <p>
              Take part in a more thoughtful, connected way to understand neighborhood issues across
              Karachi.
            </p>
            <div className="login-story__promise">
              <span>
                <ShieldCheck size={18} />
              </span>
              <span>Built around clear reports, careful insight, and people-first response.</span>
            </div>
          </div>
          <span className="login-story__watermark">KARACHI / PAKISTAN</span>
        </section>
        <section className="login-form-area">
          <div className="login-form-card">
            <div className="login-form-card__topline">
              <span className="login-form-card__step">YOUR CIVIX ACCOUNT</span>
              <span className="login-form-card__badge">
                {isFirebaseConfigured() ? "FIREBASE AUTH" : "SETUP REQUIRED"}
              </span>
            </div>
            <h2>
              {isReset ? "Reset password." : isRegister ? "Join your community." : "Welcome back."}
            </h2>
            <p className="login-form-card__subtitle">
              {isReset
                ? "Enter your account email and Firebase will send reset instructions."
                : isRegister
                  ? "Create a citizen account. Email verification is required to submit reports."
                  : "Sign in to continue to your civic workspace."}
            </p>
            {user && (
              <p className="login-notice" role="status">
                Signed in as {user.email}.{" "}
                <button
                  type="button"
                  className="forgot-link"
                  onClick={async () => {
                    try {
                      await signOutCitizen();
                      setNotice("You have signed out.");
                    } catch (error) {
                      setNotice(firebaseErrorMessage(error));
                    }
                  }}
                >
                  Sign out
                </button>
              </p>
            )}
            {!isFirebaseConfigured() && (
              <p className="workspace-form-error" role="alert">
                Firebase configuration is missing. Add the VITE_FIREBASE values from .env.example
                and restart the dev server.
              </p>
            )}
            <form className="signin-form" onSubmit={handleSubmit}>
              {isRegister && (
                <>
                  <label htmlFor="full-name">Full name</label>
                  <div className="input-wrap">
                    <UserRound size={17} />
                    <input
                      id="full-name"
                      name="name"
                      autoComplete="name"
                      placeholder="Your name"
                      required
                    />
                  </div>
                </>
              )}
              <label htmlFor="email">Email address</label>
              <div className="input-wrap">
                <Mail size={17} />
                <input
                  autoComplete="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                  required
                />
              </div>
              {!isReset && (
                <>
                  <div className="password-label">
                    <label htmlFor="password">Password</label>
                    {!isRegister && (
                      <button
                        type="button"
                        className="forgot-link"
                        onClick={() => switchMode("reset")}
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="input-wrap">
                    <LockKeyhole size={17} />
                    <input
                      autoComplete={isRegister ? "new-password" : "current-password"}
                      id="password"
                      name="password"
                      placeholder="At least 8 characters"
                      type={showPassword ? "text" : "password"}
                      minLength={8}
                      required
                    />
                    <button
                      className="password-visibility"
                      type="button"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </>
              )}
              <button
                type="submit"
                className="button button--primary button--full"
                disabled={!isFirebaseConfigured()}
              >
                {isReset
                  ? "Send password reset email"
                  : isRegister
                    ? "Create citizen account"
                    : "Sign in"}
                <ArrowRight size={17} />
              </button>
              {notice && (
                <p className="login-notice" role="status" aria-live="polite">
                  {notice}
                </p>
              )}
            </form>
            <div className="login-mode-switch">
              {isReset ? (
                <button type="button" onClick={() => switchMode("login")}>
                  Back to sign in
                </button>
              ) : (
                <span>
                  {isRegister ? "Already have a profile?" : "New to CIVIX AI?"}{" "}
                  <button
                    type="button"
                    onClick={() => switchMode(isRegister ? "login" : "register")}
                  >
                    {isRegister ? "Sign in" : "Create an account"}
                  </button>
                </span>
              )}
            </div>
            <div className="login-divider">
              <span />
              OR
              <span />
            </div>
            <Link to="/admin" className="admin-preview-link">
              View the admin dashboard <ArrowRight size={15} />
            </Link>
            <Link
              to="/workspace"
              search={{ view: "overview" }}
              className="admin-preview-link login-workspace-link"
            >
              Open the citizen workspace <ArrowRight size={15} />
            </Link>
            <p className="login-form-card__fineprint">
              {loading
                ? "Checking Firebase account status…"
                : "Authentication, password recovery, and citizen profiles use Firebase when configured."}
            </p>
          </div>
        </section>
      </div>
      <footer className="login-footer">
        <span>© 2026 CIVIX AI · KARACHI</span>
        <Link to="/">
          Turning civic concerns into clearer action <ArrowRight size={13} />
        </Link>
      </footer>
    </main>
  );
}
