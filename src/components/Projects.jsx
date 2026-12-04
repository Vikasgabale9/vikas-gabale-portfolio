import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import { projects } from "../data";
import {
  accordionVariants,
  cardRevealVariants,
  sectionViewport,
  staggerContainerVariants,
} from "../motion/variants";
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
            Implemented systems inspected against source code and repository
            configurations—covering problem framing, architecture, and current
            status.
          </p>
        </div>

        <motion.div
          className="project-list"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
        >
          {projects.map((p) => {
            const isOpen = expanded === p.id;
            return (
              <motion.article
                className={`project-item ${p.featured ? "project-featured" : ""}`}
                key={p.id}
                variants={cardRevealVariants}
              >
                <div className="project-main">
                  <div className="project-number">
                    {p.number}
                    <span> / CASE</span>
                  </div>

                  <div className="project-summary">
                    <div className="project-label">
                      <span>{p.type}</span>
                      {p.featured && (
                        <span className="featured-pill">FEATURED STUDY</span>
                      )}
                      {p.status && (
                        <span className="project-status-pill">{p.status}</span>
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

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`${p.id}-detail`}
                      variants={accordionVariants}
                      initial="collapsed"
                      animate="open"
                      exit="collapsed"
                    >
                      <div className="project-detail cad-frame">
                        <div className="project-problem">
                          <span className="detail-label">
                            PROBLEM BEING ADDRESSED
                          </span>
                          <p>{p.problem}</p>
                          <span
                            className="detail-label"
                            style={{ marginTop: "18px" }}
                          >
                            IMPLEMENTATION OVERVIEW
                          </span>
                          <p>{p.description}</p>
                        </div>

                        <div className="project-engineering">
                          <span className="detail-label">
                            ARCHITECTURE &amp; VERIFIED HIGHLIGHTS
                          </span>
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
                              <ExternalLink size={16} /> LIVE APPLICATION{" "}
                              <ArrowUpRight size={14} />
                            </a>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </motion.div>

        <p className="project-footnote">
          Case studies reflect source-verified functionality. Live links are
          included only for active deployments; ShadowBase is presented with its
          current backend and frontend implementation status.
        </p>
      </div>
    </section>
  );
}
