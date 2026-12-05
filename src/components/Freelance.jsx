import { useState } from "react";
import { motion } from "motion/react";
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
  LayoutGrid,
  Lock,
  Mail,
  Network,
  Send,
  ShieldCheck,
  Workflow,
  Wrench,
} from "lucide-react";
import { deliveryPhases, links, services } from "../data";
import {
  cardRevealVariants,
  sectionViewport,
  staggerContainerVariants,
} from "../motion/variants";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  Code2,
  Layers3,
  LayoutGrid,
  GitBranch,
  Database,
  Network,
  Lock,
  ShieldCheck,
  Wrench,
};

export function Freelance() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    type: services[0].title,
    subject: "",
    description: "",
    budget: "",
    timeline: "",
    website: "", // honeypot trap
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });
  const [copiedTarget, setCopiedTarget] = useState("");

  const update = (key, value) =>
    setForm((current) => ({ ...current, [key]: value }));

  const selectService = (serviceTitle) => {
    setForm((current) => ({
      ...current,
      type: serviceTitle,
      subject: current.subject || `Project inquiry: ${serviceTitle}`,
    }));
    const el = document.getElementById("project-inquiry");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const buildBrief = () => {
    const subject =
      form.subject.trim() || `Project inquiry: ${form.type}`;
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
    if (form.description.trim().length < 10) {
      setFeedback({
        type: "error",
        text: "Please provide at least 10 characters in your project description.",
      });
      return false;
    }
    return true;
  };

  const submit = async (event) => {
    event.preventDefault();
    if (!validateRequired() || submitting) return;

    const { subject } = buildBrief();
    setSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      const response = await fetch("/api/contact/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject,
          message: form.description.trim(),
          projectType: form.type,
          budget: form.budget.trim(),
          timeline: form.timeline.trim(),
          website: form.website,
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(
          result?.error || "Unable to submit inquiry right now."
        );
      }

      setFeedback({
        type: "success",
        text: "Inquiry submitted and stored securely. Thank you — I will review it and reply via email.",
      });
      setForm({
        name: "",
        email: "",
        type: services[0].title,
        subject: "",
        description: "",
        budget: "",
        timeline: "",
        website: "",
      });
    } catch (err) {
      setFeedback({
        type: "error",
        text: `${err.message} You can also use Open Email Draft or Copy Brief below.`,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const openMailtoDraft = () => {
    if (!validateRequired()) return;
    const { subject, body } = buildBrief();
    setFeedback({
      type: "success",
      text: "Opening an email draft in your default mail client.",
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
              eyebrow="FREELANCE & COLLABORATION"
              title={
                <>
                  Have a project in mind?
                  <br />
                  <em>Let&apos;s build it cleanly.</em>
                </>
              }
            />
            <p className="freelance-lede">
              Independent software development focused on practical delivery.
            </p>
            <p className="body-copy">
              I collaborate directly with individuals, founders, and small teams
              to build backend APIs, React interfaces, full-stack applications,
              and targeted bug fixes—without agency overhead.
            </p>
          </div>

          <div className="freelance-cta-card cad-frame">
            <span className="detail-label">PROJECT INTAKE / AVAILABLE</span>
            <div className="studio-mark">
              <Workflow size={34} />
              <span>
                DISCOVER
                <br />
                ARCHITECT
                <br />
                DELIVER
              </span>
            </div>
            <p>
              Share your requirements, API integration needs, or existing
              application issue.
            </p>
            <a className="button button-primary" href="#project-inquiry">
              Start a project inquiry <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="services-heading">
          <span className="section-index">
            SERVICES / {String(services.length).padStart(2, "0")} PRACTICAL AREAS
          </span>
          <span className="service-rule" />
        </div>

        <motion.div
          className="services-grid"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
        >
          {services.map((service, i) => {
            const Icon = iconMap[service.iconName] || Code2;
            return (
              <motion.article
                className="service-card"
                key={service.title}
                variants={cardRevealVariants}
              >
                <div className="service-card-top">
                  <span>{String(i + 1).padStart(2, "0")} / SERVICE</span>
                  <Icon size={21} />
                </div>
                <h3>{service.title}</h3>
                <p className="service-desc">{service.description}</p>
                <div className="service-card-foot">
                  <span className="service-tech">{service.tech}</span>
                  <button
                    type="button"
                    className="service-cta"
                    onClick={() => selectService(service.title)}
                  >
                    Inquire <ArrowUpRight size={13} />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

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
              Submit your inquiry directly here, or use the email draft and
              clipboard options for your mail app.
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
            {/* Hidden anti-spam honeypot field */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="honeypot-field"
              value={form.website}
              onChange={(e) => update("website", e.target.value)}
            />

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

            <div className="form-row">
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
                SUBJECT <span>(OPTIONAL)</span>
                <input
                  value={form.subject}
                  onChange={(e) => update("subject", e.target.value)}
                  placeholder="e.g. REST API integration"
                />
              </label>
            </div>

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
              <button
                className="button button-primary"
                type="submit"
                disabled={submitting}
              >
                <Send size={15} />{" "}
                {submitting ? "SUBMITTING..." : "SUBMIT INQUIRY"}{" "}
                <ArrowUpRight size={15} />
              </button>
              <button
                type="button"
                className="button button-outline"
                onClick={openMailtoDraft}
              >
                <Mail size={15} /> OPEN EMAIL DRAFT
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
              Voluntarily submitted inquiries are stored securely for project
              follow-up only.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
