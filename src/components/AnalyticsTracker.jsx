import { useEffect } from "react";
import { isExcludedPath, trackAnalyticsEvent } from "../lib/analytics";

export function AnalyticsTracker({ consent, pathname }) {
  useEffect(() => {
    if (consent !== "accepted") return undefined;
    if (isExcludedPath(pathname)) return undefined;

    const sendPageView = () => {
      trackAnalyticsEvent({
        eventType: "page_view",
        pagePath: `${window.location.pathname}${window.location.hash || ""}`,
        pageTitle: document.title,
      });
    };

    sendPageView();
    window.addEventListener("popstate", sendPageView);
    window.addEventListener("hashchange", sendPageView);

    return () => {
      window.removeEventListener("popstate", sendPageView);
      window.removeEventListener("hashchange", sendPageView);
    };
  }, [consent, pathname]);

  return null;
}
