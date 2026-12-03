import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Database,
  GitBranch,
  Layers3,
  Mail,
  Send,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import { deliveryPhases, links, services } from "../data";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  Code2,
  Layers3,
  GitBranch,
  Database,
  Wrench,
  ShieldCheck,
};

export function Freelance() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: services[0].title,
    description: "",
    budget: "",
    timeline: "",
  });
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [copiedTarget, setCopiedTarget] = useState("");

  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const buildBrief = () => {
    const subject = `Project inquiry: ${form.type}`;
    const body = [
      `Name: ${form.name.trim() || "Not provided"}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      `Project type: ${form.type}`,
      `Expected budget: ${form.budget.trim() || "Not specified"}`,
      `Timeline: ${form.timeline.trim() || "Not specified"}`,
      "",
      "Project description:",
      form.description.trim() || "Not provided",
    ].join("\n");
    return { subject, body };
  };

  const validateRequired = () => {
    if (!form.name.trim() || !form.email.trim() || !form.description.trim()) {
      setFeedback({
        type: "error",
        text: "Please complete your name, email address, and project description first.",
      });
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return false;
    }
    return true;
  };

  const submit = (event) => {
    event.preventDefault();
    if (!validateRequired()) return;

    const { subject, body } = buildBrief();
    setFeedback({
      type: "success",
      text: "An email draft is being opened. If your browser has no email handler configured, use Copy Brief or Copy Email instead.",
    });
    window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyText = async (target, value) => {
    if (target === "brief" && !validateRequired()) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedTarget(target);
      if (target === "brief") {
        setFeedback({
          type: "success",
          text: `Formatted project brief copied to clipboard. Paste it into an email to ${links.email}.`,
        });
      }
      window.setTimeout(() => setCopiedTarget(""), 2400);
    } catch {
      setFeedback({
        type: "error",
        text: `Clipboard access was blocked. Please email ${links.email} directly.`,
      });
    }
  };

  const { subject, body } = buildBrief();

  return (
    <section id="freelance" className="section freelance-section">
      <div className="container">
        <div className="freelance-heading">
          <div>
            <SectionTitle
              index="05"
              eyebrow="DIGITAL ENGINEERING STUDIO"
              title={
                <>
                  Have a project in mind?
                  <br />
                  <em>Let&apos;s engineer it.</em>
                </>
              }
            />
            <p className="freelance-lede">
              Let&apos;s turn your requirements into reliable software.
            </p>
            <p className="body-copy">
              I take on freelance development projects for individuals, startups
              and businesses looking for practical, maintainable software
              solutions — from backend APIs to full-stack applications.
            </p>
          </div>

          <div className="freelance-cta-card cad-frame">
            <span className="detail-label">PROJECT INTAKE / OPEN</span>
            <div className="studio-mark">
              <Workflow size={34} />
              <span>
                DISCOVER
                <br />
                DESIGN
                <br />
                DELIVER
              </span>
            </div>
            <p>
              Share your idea, an existing issue or the technical support you
              need.
            </p>
            <a className="button button-primary" href="#project-inquiry">
              Start a project inquiry <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="services-heading">
          <span className="section-index">CAPABILITIES / 06 SERVICE AREAS</span>
          <span className="service-rule" />
        </div>

        <div className="services-grid">
          {services.map((service, i) => {
            const Icon = iconMap[service.iconName] || Code2;
            return (
              <article className="service-card" key={service.title}>
                <div className="service-card-top">
                  <span>0{i + 1} / SERVICE</span>
                  <Icon size={21} />
                </div>
                <h3>{service.title}</h3>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="process-wrap">
          <span className="section-index">DELIVERY PROCESS / 04 PHASES</span>
          <div className="process-grid">
            {deliveryPhases.map((phase) => (
              <article className="process-step" key={phase.step}>
                <span>{phase.step}</span>
                <h3>{phase.title}</h3>
                <p>{phase.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="inquiry-layout" id="project-inquiry">
          <div className="inquiry-intro">
            <span className="section-index">PROJECT INQUIRY / FORM 001</span>
            <h3>
              Tell me what
              <br />
              we should <em>build.</em>
            </h3>
            <p>
              Complete the brief. Your email application will open with a
              prefilled message addressed to me, or copy the formatted brief
              directly for webmail.
            </p>
            <div className="inquiry-email-row">
              <p className="inquiry-email">
                <Mail size={16} />
                {links.email}
              </p>
              <button
                type="button"
                className="copy-chip"
                onClick={() => copyText("email", links.email)}
              >
                {copiedTarget === "email" ? (
                  <Check size={13} />
                ) : (
                  <Copy size={13} />
                )}
                {copiedTarget === "email" ? "COPIED" : "COPY"}
              </button>
            </div>
          </div>

          <form className="inquiry-form" onSubmit={submit} noValidate>
            <div className="form-row">
              <label>
                CLIENT NAME
                <input
                  required
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Your name"
                  autoComplete="name"
                />
              </label>
              <label>
                EMAIL ADDRESS
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </label>
            </div>

            <label>
              PROJECT TYPE
              <select
                value={form.type}
                onChange={(e) => update("type", e.target.value)}
              >
                {services.map((service) => (
                  <option key={service.title}>{service.title}</option>
                ))}
                <option>Other</option>
              </select>
            </label>

            <label>
              PROJECT DESCRIPTION
              <textarea
                required
                rows="5"
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                placeholder="Describe the problem, requirements and expected outcome."
              />
            </label>

            <div className="form-row">
              <label>
                EXPECTED BUDGET <span>(OPTIONAL)</span>
                <input
                  value={form.budget}
                  onChange={(e) => update("budget", e.target.value)}
                  placeholder="e.g. ₹15,000–₹30,000"
                />
              </label>
              <label>
                TIMELINE <span>(OPTIONAL)</span>
                <input
                  value={form.timeline}
                  onChange={(e) => update("timeline", e.target.value)}
                  placeholder="e.g. 3–4 weeks"
                />
              </label>
            </div>

            <div className="form-actions">
              <button className="button button-primary" type="submit">
                <Send size={15} /> PREPARE EMAIL INQUIRY{" "}
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                className="button button-ghost"
                onClick={() => copyText("brief", `${subject}\n\n${body}`)}
              >
                {copiedTarget === "brief" ? (
                  <Check size={15} />
                ) : (
                  <Copy size={15} />
                )}
                {copiedTarget === "brief" ? "BRIEF COPIED" : "COPY BRIEF"}
              </button>
            </div>

            {feedback.text && (
              <p
                className={`form-feedback ${
                  feedback.type === "error" ? "is-error" : ""
                }`}
                role="status"
              >
                {feedback.type === "error" ? (
                  <AlertCircle size={16} />
                ) : (
                  <CheckCircle2 size={16} />
                )}
                {feedback.text}
              </p>
            )}

            <p className="form-disclaimer">
              No backend service is connected. Form details are not stored or
              submitted by this website.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
