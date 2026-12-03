import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileCode2,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { links } from "../data";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <span className="section-index">06 / CONTACT &amp; COLLABORATION</span>
        <h2>
          Let&apos;s build
          <br />
          <em>something useful.</em>
        </h2>
        <p>
          Open to software engineering opportunities and freelance projects
          across backend, full-stack and API development.
        </p>

        <div className="contact-actions">
          <a className="button button-primary" href={`mailto:${links.email}`}>
            CONTACT ME <ArrowUpRight size={16} />
          </a>
          <a className="button button-outline" href={links.resume} download>
            <Download size={15} /> DOWNLOAD RESUME
          </a>
          <button
            type="button"
            className="button button-ghost"
            onClick={copyEmail}
          >
            {copied ? <Check size={15} /> : <Copy size={15} />}
            {copied ? "EMAIL COPIED" : "COPY EMAIL"}
          </button>
        </div>

        <div className="contact-details">
          <a href={`mailto:${links.email}`}>
            <Mail size={15} />
            {links.email}
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={15} /> LINKEDIN
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            <Github size={15} /> GITHUB
          </a>
          <a href={links.portfolioRepo} target="_blank" rel="noreferrer">
            <FileCode2 size={15} /> PORTFOLIO SOURCE
          </a>
        </div>
      </div>
    </section>
  );
}
