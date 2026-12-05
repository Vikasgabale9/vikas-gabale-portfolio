import { Suspense, lazy, useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { About } from "./components/About";
import { AnalyticsTracker } from "./components/AnalyticsTracker";
import { ConsentBanner } from "./components/ConsentBanner";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Freelance } from "./components/Freelance";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { ProblemSolving } from "./components/ProblemSolving";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import {
  getConsentDecision,
  isExcludedPath,
  setConsentDecision,
} from "./lib/analytics";
import { supabase } from "./lib/supabaseClient";
import "./styles.css";

const AdminDashboard = lazy(() =>
  import("./components/AdminDashboard").then((m) => ({
    default: m.AdminDashboard,
  }))
);
const AdminLogin = lazy(() =>
  import("./components/AdminLogin").then((m) => ({ default: m.AdminLogin }))
);

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem("vg-theme");
      return saved === "dark" || saved === "light" ? saved : "light";
    } catch {
      return "light";
    }
  });

  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  const [consent, setConsent] = useState(() => getConsentDecision());
  const [bannerOpen, setBannerOpen] = useState(
    () => getConsentDecision() === null
  );

  const [adminSession, setAdminSession] = useState(null);
  const [authReady, setAuthReady] = useState(false);

  const isAdminRoute = isExcludedPath(pathname);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        theme === "light" ? "#EFF3F8" : "#0E161F"
      );
    }
    try {
      window.localStorage.setItem("vg-theme", theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!isAdminRoute) return undefined;
    if (!supabase) {
      setAuthReady(true);
      return undefined;
    }

    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setAdminSession(data?.session || null);
      setAuthReady(true);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, nextSession) => {
        if (!mounted) return;
        setAdminSession(nextSession || null);
      }
    );

    return () => {
      mounted = false;
      listener?.subscription?.unsubscribe();
    };
  }, [isAdminRoute]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "light" ? "dark" : "light"));

  const handleAcceptConsent = () => {
    setConsentDecision("accepted");
    setConsent("accepted");
    setBannerOpen(false);
  };

  const handleRejectConsent = () => {
    setConsentDecision("rejected");
    setConsent("rejected");
    setBannerOpen(false);
  };

  if (isAdminRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <div className="app" data-theme={theme}>
          <Suspense
            fallback={<div className="admin-loading">Loading admin console...</div>}
          >
            {!authReady ? (
              <div className="admin-loading">Checking admin session...</div>
            ) : adminSession ? (
              <AdminDashboard
                session={adminSession}
                theme={theme}
                onToggleTheme={toggleTheme}
                onLogout={() => setAdminSession(null)}
              />
            ) : (
              <AdminLogin
                theme={theme}
                onToggleTheme={toggleTheme}
                onSuccess={(session) => setAdminSession(session)}
              />
            )}
          </Suspense>
        </div>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="app" data-theme={theme}>
        <AnalyticsTracker consent={consent} pathname={pathname} />
        <Header theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <ProblemSolving />
          <Projects />
          <Freelance />
          <Contact />
        </main>
        <Footer onOpenPrivacy={() => setBannerOpen(true)} />
        <ConsentBanner
          visible={bannerOpen}
          currentDecision={consent}
          onAccept={handleAcceptConsent}
          onReject={handleRejectConsent}
          onDismiss={() => setBannerOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
