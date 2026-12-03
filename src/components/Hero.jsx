import { ArrowDownRight, ArrowUpRight, Download, Github, MapPin } from "lucide-react";
import { links } from "../data";
import { BlueprintVisual } from "./BlueprintVisual";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" /> OPEN TO SOFTWARE ROLES &amp; PROJECTS
          </div>
          <p className="hero-kicker">
            SOFTWARE ENGINEER · BACKEND SYSTEMS · DIGITAL PRODUCTS
          </p>
          <h1>
            Engineering
            <br />
            <em>scalable systems.</em>
            <br />
            Building digital
            <br />
            products<span className="period">.</span>
          </h1>
          <p className="hero-intro">
            I design and develop reliable backend systems, modern web
            applications, and practical software solutions — with a focus on
            Java, Spring Boot, APIs and full-stack engineering.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-outline" href="#freelance">
              Let&apos;s work together <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="hero-quick-links">
            <a href={links.resume} download>
              <Download size={14} /> DOWNLOAD RESUME
            </a>
            <a href={links.github} target="_blank" rel="noreferrer">
              <Github size={14} /> GITHUB PROFILE
            </a>
          </div>

          <div className="hero-meta">
            <span>
              <MapPin size={14} /> HYDERABAD, INDIA
            </span>
            <span>AVAILABLE FOR FULL-TIME &amp; FREELANCE</span>
          </div>
        </div>

        <BlueprintVisual />
      </div>

      <div className="container hero-foot">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDownRight size={16} />
        <div className="hero-foot-line" />
      </div>
    </section>
  );
}
