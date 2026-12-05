import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, ChevronUp, ShieldCheck, X } from "lucide-react";
import { EASE_TECH } from "../motion/variants";

export function ConsentBanner({
  visible,
  currentDecision,
  onAccept,
  onReject,
  onDismiss,
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          className="consent-banner cad-frame"
          role="dialog"
          aria-live="polite"
          aria-label="Analytics privacy consent"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.28, ease: EASE_TECH }}
        >
          <div className="consent-head">
            <span className="consent-badge">
              <ShieldCheck size={14} /> PRIVACY &amp; ANALYTICS
            </span>
            {currentDecision && (
              <button
                type="button"
                className="consent-close"
                onClick={onDismiss}
                aria-label="Close privacy preferences"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <p className="consent-copy">
            This portfolio uses privacy-conscious, first-party analytics only if
            you accept. No third-party ad trackers or raw IP addresses are
            stored.
          </p>

          {showDetails && (
            <div className="consent-details">
              <p>
                When accepted, anonymous visitor and 30-minute session UUIDs
                record page paths, referrers, device/browser categories, and
                approximate region so I can improve this site. You can change or
                withdraw consent anytime from the footer.
              </p>
            </div>
          )}

          <div className="consent-actions">
            <button
              type="button"
              className="button button-primary consent-btn"
              onClick={onAccept}
            >
              Accept analytics
            </button>
            <button
              type="button"
              className="button button-ghost consent-btn"
              onClick={onReject}
            >
              Reject
            </button>
            <button
              type="button"
              className="consent-info-btn"
              onClick={() => setShowDetails((prev) => !prev)}
              aria-expanded={showDetails}
            >
              {showDetails ? "Hide details" : "Privacy info"}
              {showDetails ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
