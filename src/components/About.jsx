import {
  BriefcaseBusiness,
  Compass,
  FileCode2,
  GraduationCap,
  MapPin,
  Server,
  Workflow,
} from "lucide-react";
import { profileSpecs } from "../data";
import { SectionTitle } from "./SectionTitle";

const iconMap = {
  GraduationCap,
  Server,
  Compass,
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
            PROFILE / 001
            <br />I build software by understanding the problem, shaping a clear
            technical approach, and implementing systems that are maintainable
            and dependable.
          </p>
        </div>

        <div className="spec-sheet cad-frame">
          <div className="spec-intro">
            <span className="spec-label">PROFILE / VIKAS GABALE</span>
            <img
              src="/profile.webp"
              alt="Professional portrait of Vikas Gabale"
              width={1254}
              height={1254}
              loading="lazy"
              decoding="async"
            />
            <p>Software Engineer &amp; Freelance Developer</p>
            <span className="spec-location">
              <MapPin size={13} /> HYDERABAD, INDIA
            </span>
          </div>

          <div className="spec-grid">
            {profileSpecs.map(({ iconName, label, title, detail }, i) => {
              const Icon = iconMap[iconName] || Server;
              return (
                <article className="spec-cell" key={label}>
                  <div className="spec-cell-head">
                    <Icon size={19} />
                    <span className="spec-number">0{i + 1}</span>
                  </div>
                  <span className="spec-label">{label}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="about-bottomline">
          <span>TECHNICAL INTERESTS</span>
          <p>
            Distributed systems · API design · Data consistency · Event-driven
            architecture · Cloud deployment · Developer tooling
          </p>
        </div>
      </div>
    </section>
  );
}
