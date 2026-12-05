import { ArrowUpRight } from "lucide-react";

export function Footer({ onOpenPrivacy }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href="#top">
          VIKAS<span>GABALE</span>
        </a>
        <p>
          SOFTWARE DEVELOPER / DIGITAL PRODUCTS / © {new Date().getFullYear()}
        </p>
        <div className="footer-actions">
          {onOpenPrivacy && (
            <button
              type="button"
              className="footer-privacy-btn"
              onClick={onOpenPrivacy}
            >
              PRIVACY SETTINGS
            </button>
          )}
          <a href="#top">
            BACK TO TOP <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
