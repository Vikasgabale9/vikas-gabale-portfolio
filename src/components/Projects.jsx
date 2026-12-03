import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { projects } from "../data";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { SectionTitle } from "./SectionTitle";

export function Projects() {
  const [expanded, setExpanded] = useState("hourbook");

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <div className="projects-heading">
          <SectionTitle
            index="04"
            eyebrow="ENGINEERING CASE STUDIES"
            title={
              <>
                Selected systems.
                <br />
                <em>Technical decisions.</em>
              </>
            }
          />
          <p className="section-lede">
            A closer look at the problems, architecture and engineering choices
            behind selected projects.
          </p>
        </div>

        <div className="project-list">
          {projects.map((p) => {
            const isOpen = expanded === p.id;
            return (
              <article
                className={`project-item ${p.featured ? "project-featured" : ""}`}
                key={p.id}
              >
                <div className="project-main">
                  <div className="project-number">
                    {p.number}
                    <span> / CASE</span>
                  </div>
                  <div className="project-summary">
                    <div className="project-label">
                      {p.type}
                      {p.featured && (
                        <span className="featured-pill">FEATURED STUDY</span>
                      )}
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.summary}</p>
                    <div className="project-tags">
                      {p.stack.map((tech) => (
                        <span className="tech-tag" key={tech}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="project-expand"
                    onClick={() => setExpanded(isOpen ? "" : p.id)}
                    aria-label={`${isOpen ? "Close" : "Open"} ${p.name} case study`}
                    aria-expanded={isOpen}
                  >
                    {isOpen ? <X size={18} /> : <ArrowUpRight size={20} />}
                  </button>
                </div>

                {isOpen && (
                  <div className="project-detail cad-frame">
                    <div className="project-problem">
                      <span className="detail-label">PROBLEM &amp; APPROACH</span>
                      <p>{p.description}</p>
                    </div>

                    <div className="project-engineering">
                      <span className="detail-label">ENGINEERING NOTES</span>
                      <ul>
                        {p.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="project-architecture">
                      <span className="detail-label">
                        HIGH-LEVEL SYSTEM VIEW (SELECT NODE TO INSPECT)
                      </span>
                      <ArchitectureDiagram items={p.architecture} />
                    </div>

                    <div className="project-links">
                      <a href={p.github} target="_blank" rel="noreferrer">
                        <Github size={16} /> SOURCE REPOSITORY{" "}
                        <ArrowUpRight size={14} />
                      </a>
                      {p.live && (
                        <a href={p.live} target="_blank" rel="noreferrer">
                          <ExternalLink size={16} /> LIVE PROJECT{" "}
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <p className="project-footnote">
          Case studies describe implemented project work. Repository links are
          provided for source inspection; live links are shown only where
          supplied.
        </p>
      </div>
    </section>
  );
}
