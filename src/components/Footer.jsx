import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="wordmark" href="#top">
          VIKAS<span>GABALE</span>
        </a>
        <p>
          SOFTWARE ENGINEER / DIGITAL PRODUCTS / © {new Date().getFullYear()}
        </p>
        <a href="#top">
          BACK TO TOP <ArrowUpRight size={14} />
        </a>
      </div>
    </footer>
  );
}
