import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Download, Github, MapPin } from "lucide-react";
import { links } from "../data";
import { heroContainerVariants, heroItemVariants } from "../motion/variants";
import { BlueprintVisual } from "./BlueprintVisual";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          variants={heroContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="availability" variants={heroItemVariants}>
            <span className="availability-dot" /> OPEN TO SOFTWARE ROLES &amp;
            FREELANCE PROJECTS
          </motion.div>

          <motion.p className="hero-kicker" variants={heroItemVariants}>
            VIKAS GABALE · SOFTWARE DEVELOPER · BACKEND &amp; FULL-STACK SYSTEMS
          </motion.p>

          <motion.h1 variants={heroItemVariants}>
            Engineering
            <br />
            <em>Reliable Systems.</em>
            <br />
            Building Meaningful
            <br />
            Software<span className="period">.</span>
          </motion.h1>

          <motion.p className="hero-intro" variants={heroItemVariants}>
            I design and build practical backend services, REST APIs,
            microservices, and full-stack web applications using Java, Spring
            Boot, React.js, relational and document databases, and event-driven
            patterns.
          </motion.p>

          <motion.div className="hero-actions" variants={heroItemVariants}>
            <a className="button button-primary" href="#projects">
              Explore projects <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href="#freelance">
              Discuss a project <ArrowUpRight size={16} />
            </a>
          </motion.div>

          <motion.div className="hero-quick-links" variants={heroItemVariants}>
            <a href={links.resume} download>
              <Download size={14} /> DOWNLOAD RESUME
            </a>
            <a href={links.github} target="_blank" rel="noreferrer">
              <Github size={14} /> GITHUB PROFILE
            </a>
          </motion.div>

          <motion.div className="hero-meta" variants={heroItemVariants}>
            <span>
              <MapPin size={14} /> HYDERABAD, INDIA
            </span>
            <span>JAVA · SPRING BOOT · REACT · SQL / NOSQL</span>
          </motion.div>
        </motion.div>

        <div className="hero-visual-col">
          <BlueprintVisual />
          <p className="blueprint-disclaimer">
            Illustrative layered software architecture study · Click any plane
            to inspect architectural boundaries
          </p>
        </div>
      </div>

      <div className="container hero-foot">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDownRight size={16} />
        <div className="hero-foot-line" />
      </div>
    </section>
  );
}
