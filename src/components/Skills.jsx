import { useState } from "react";
import {
  ArrowDownRight,
  CloudCog,
  Code2,
  Database,
  Layers3,
  Network,
  Server,
  Terminal,
  Wrench,
} from "lucide-react";
import { coreSkillOverview, skills } from "../data";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  Terminal,
  Server,
  Layers3,
  Database,
  Network,
  CloudCog,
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
            eyebrow="ENGINEERING SKILLS"
            title={
              <>
                Verified capabilities across
                <br />
                <em>code &amp; infrastructure.</em>
              </>
            }
          />
          <p className="section-lede">
            Technologies extracted from actual Maven POMs, frontend manifests,
            Dockerfiles, and CI/CD configurations across GitHub repositories.
          </p>
        </div>

        <div className="ecosystem-layout cad-frame">
          <div className="ecosystem-mobile-tabs" role="tablist" aria-label="Skill categories">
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
                    strokeWidth={isSelected ? "1.6" : "0.9"}
                    strokeOpacity={isSelected ? "0.9" : "0.38"}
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

            <span className="map-coordinate coord-a">VERIFIED / 07 CLUSTERS</span>
            <span className="map-coordinate coord-b">GITHUB SOURCE AUDIT</span>
          </div>

          <div className="ecosystem-detail" aria-live="polite">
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
                <span className="tech-tag" key={item}>
                  {item}
                </span>
              ))}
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
              <span>SELECT ANOTHER CLUSTER TO INSPECT</span>
              <ArrowDownRight size={17} />
            </div>
          </div>
        </div>

        <p className="skill-note">
          Every listed technology is verified in repository build files,
          configurations, or application source code under github.com/Vikasgabale9.
        </p>
      </div>
    </section>
  );
}
