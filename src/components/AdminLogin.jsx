import { useState } from "react";
import { AlertCircle, ArrowLeft, Lock, Moon, Sun } from "lucide-react";
import { isSupabaseConfigured, supabase } from "../lib/supabaseClient";

export function AdminLogin({ theme, onToggleTheme, onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!supabase || loading) return;

    setLoading(true);
    setError("");

    try {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError) {
        throw signInError;
      }

      if (data?.session) {
        onSuccess(data.session);
      }
    } catch (err) {
      setError(err?.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-shell">
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="wordmark" href="/">
            VIKAS<span>GABALE</span>
            <b> / ADMIN CONSOLE</b>
          </a>
          <div className="nav-controls">
            <a className="button button-ghost admin-back-btn" href="/">
              <ArrowLeft size={14} /> Portfolio
            </a>
            <button
              type="button"
              className="theme-toggle"
              onClick={onToggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
              <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="admin-login-main">
        <section className="admin-login-card cad-frame">
          <div className="admin-login-head">
            <span className="section-index">PRIVATE ACCESS // AUTHENTICATION</span>
            <h1>Admin Sign In</h1>
            <p>
              Sign in with your authorized Supabase Auth administrator account
              to inspect portfolio analytics and contact inquiries.
            </p>
          </div>

          {!isSupabaseConfigured ? (
            <div className="admin-alert is-error" role="alert">
              <AlertCircle size={17} />
              <div>
                <strong>Supabase environment variables are not configured.</strong>
                <p>
                  Set <code>VITE_SUPABASE_URL</code> and{" "}
                  <code>VITE_SUPABASE_PUBLISHABLE_KEY</code> in{" "}
                  <code>.env.local</code> (or Vercel project settings) to enable
                  admin authentication.
                </p>
              </div>
            </div>
          ) : (
            <form className="inquiry-form" onSubmit={handleSubmit}>
              <label>
                ADMIN EMAIL
                <input
                  type="email"
                  required
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                />
              </label>

              <label>
                PASSWORD
                <input
                  type="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                />
              </label>

              {error && (
                <div className="admin-alert is-error" role="alert">
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </div>
              )}

              <button
                type="submit"
                className="button button-primary"
                disabled={loading}
              >
                <Lock size={15} />
                {loading ? "VERIFYING..." : "SIGN IN TO DASHBOARD"}
              </button>
            </form>
          )}
        </section>
      </main>
    </div>
  );
}
