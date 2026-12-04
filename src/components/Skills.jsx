import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDownRight,
  Code2,
  Database,
  Layers3,
  Network,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { coreSkillOverview, skills } from "../data";
import { EASE_TECH, sectionViewport } from "../motion/variants";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  Terminal,
  Server,
  Layers3,
  Database,
  Network,
  Wrench,
};

export function Skills() {
  const [active, setActive] = useState(1);

  const selectedData =
    active === "core"
      ? coreSkillOverview
      : {
          indexLabel: `CLUSTER / 0${active + 1}`,
          title: skills[active].title,
          description: skills[active].description,
          items: skills[active].items,
          repos: skills[active].repos,
        };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <div className="skills-heading">
          <SectionTitle
            index="02"
            eyebrow="TECHNICAL SKILLS"
            title={
              <>
                Capabilities verified across
                <br />
                <em>source &amp; configuration.</em>
              </>
            }
          />
          <p className="section-lede">
            Organized from inspected project codebases and dependencies, clearly
            separating primary implemented tools from technologies under active
            exploration.
          </p>
        </div>

        <motion.div
          className="ecosystem-layout cad-frame"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={sectionViewport}
          transition={{ duration: 0.5, ease: EASE_TECH }}
        >
          <div
            className="ecosystem-mobile-tabs"
            role="tablist"
            aria-label="Skill categories"
          >
            <button
              type="button"
              role="tab"
              aria-selected={active === "core"}
              className={`eco-mobile-tab ${active === "core" ? "selected" : ""}`}
              onClick={() => setActive("core")}
            >
              CORE
            </button>
            {skills.map((group, i) => (
              <button
                type="button"
                role="tab"
                aria-selected={active === i}
                key={group.id}
                className={`eco-mobile-tab ${active === i ? "selected" : ""}`}
                onClick={() => setActive(i)}
              >
                {group.shortLabel}
              </button>
            ))}
          </div>

          <div className="ecosystem-map">
            <div className="ecosystem-grid-bg" />
            <div className="ecosystem-rings" aria-hidden="true">
              <div className="eco-ring eco-ring-inner" />
              <div className="eco-ring eco-ring-outer" />
            </div>

            <svg
              className="ecosystem-lines"
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {skills.map((group, i) => {
                const isSelected = active === i || active === "core";
                return (
                  <line
                    key={group.id}
                    x1="50"
                    y1="50"
                    x2={group.x}
                    y2={group.y}
                    stroke={isSelected ? "var(--gold)" : "var(--blue)"}
                    strokeWidth={isSelected ? "1.8" : "0.9"}
                    strokeOpacity={isSelected ? "0.95" : "0.35"}
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>

            <button
              type="button"
              className={`eco-node eco-center ${active === "core" ? "selected" : ""}`}
              onClick={() => setActive("core")}
              aria-pressed={active === "core"}
            >
              <Code2 size={20} />
              <span>
                ENGINEERING
                <br />
                CORE
              </span>
            </button>

            {skills.map((group, i) => {
              const Icon = iconMap[group.iconName] || Code2;
              return (
                <button
                  type="button"
                  key={group.id}
                  className={`eco-node ${active === i ? "selected" : ""}`}
                  style={{ left: `${group.x}%`, top: `${group.y}%` }}
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                >
                  <Icon size={18} />
                  <span>{group.shortLabel}</span>
                </button>
              );
            })}

            <span className="map-coordinate coord-a">
              VERIFIED / 06 CLUSTERS
            </span>
            <span className="map-coordinate coord-b">SOURCE AUDIT</span>
          </div>

          <div className="ecosystem-detail" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedData.indexLabel}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: EASE_TECH }}
                className="ecosystem-detail-inner"
              >
                <div className="detail-top">
                  <span className="section-index">{selectedData.indexLabel}</span>
                  <span className="status-live">
                    <i /> SOURCE-VERIFIED
                  </span>
                </div>

                <h3>{selectedData.title}</h3>
                <p>{selectedData.description}</p>

                <div className="skill-tags">
                  {selectedData.items.map((item) => (
                    <span
                      className={`tech-tag ${
                        item.status === "primary"
                          ? "is-primary"
                          : item.status === "learning"
                          ? "is-learning"
                          : ""
                      }`}
                      key={item.name}
                    >
                      {item.name}
                      {item.status === "learning" && (
                        <em className="learning-marker">EXPLORING</em>
                      )}
                    </span>
                  ))}
                </div>

                <div className="skill-legend">
                  <span>
                    <i className="legend-dot primary" /> Primary implemented
                  </span>
                  <span>
                    <i className="legend-dot standard" /> Project-used
                  </span>
                  <span>
                    <i className="legend-dot learning" /> Currently learning /
                    exploring
                  </span>
                </div>

                <div className="repo-evidence">
                  <span className="detail-label">VERIFIED IN REPOSITORIES</span>
                  <div className="repo-evidence-list">
                    {selectedData.repos.map((repo) => (
                      <span className="repo-pill" key={repo}>
                        {repo}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="detail-bottom">
                  <span>SELECT ANOTHER NODE TO EXPLORE</span>
                  <ArrowDownRight size={17} />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        <p className="skill-note">
          No proficiency percentages are claimed. Highlighted items reflect
          technologies implemented in public repositories; dashed items mark
          technologies under active learning or secondary study.
        </p>
      </div>
    </section>
  );
}
