import { motion } from "motion/react";
import {
  BookOpen,
  BriefcaseBusiness,
  FileCode2,
  GraduationCap,
  MapPin,
  Server,
  Workflow,
} from "lucide-react";
import { profileSpecs } from "../data";
import {
  cardRevealVariants,
  sectionViewport,
  staggerContainerVariants,
} from "../motion/variants";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  GraduationCap,
  BookOpen,
  Server,
  Workflow,
  BriefcaseBusiness,
  FileCode2,
};

export function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="about-heading">
          <SectionTitle
            index="01"
            eyebrow="ENGINEERING PROFILE"
            title={
              <>
                A practical approach
                <br />
                <em>to software engineering.</em>
              </>
            }
          />
          <p className="section-lede">
            PROFILE / VIKAS VITTHALRAO GABALE
            <br />
            An early-career software developer focused on practical backend
            engineering, structured APIs, database integration, and full-stack
            web applications.
          </p>
        </div>

        <motion.div
          className="spec-sheet cad-frame"
          variants={staggerContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={sectionViewport}
        >
          <div className="spec-intro">
            <span className="spec-label">PROFILE / VIKAS VITTHALRAO GABALE</span>
            <img
              src="/profile.webp"
              alt="Portrait of Vikas Vitthalrao Gabale, Software Developer"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
            />
            <p>Vikas Gabale</p>
            <small className="spec-role">
              Software Developer · Backend &amp; Full-Stack
            </small>
            <span className="spec-location">
              <MapPin size={13} /> HYDERABAD, INDIA
            </span>
          </div>

          <div className="spec-grid">
            {profileSpecs.map(({ iconName, label, title, detail }, i) => {
              const Icon = iconMap[iconName] || Server;
              return (
                <motion.article
                  className="spec-cell"
                  key={label}
                  variants={cardRevealVariants}
                >
                  <div className="spec-cell-head">
                    <Icon size={19} />
                    <span className="spec-number">0{i + 1}</span>
                  </div>
                  <span className="spec-label">{label}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>

        <div className="about-bottomline">
          <span>ENGINEERING INTERESTS</span>
          <p>
            REST API design · Concurrency control &amp; data consistency ·
            Microservices · Event-driven architecture · Full-stack web
            integration · Clean developer tooling
          </p>
        </div>
      </div>
    </section>
  );
}
