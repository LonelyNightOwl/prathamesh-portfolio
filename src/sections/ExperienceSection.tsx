import { ArrowUpRight, Building2 } from "lucide-react";
import { experiences } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";

export default function ExperienceSection({ preview = false }: { preview?: boolean }) {
  return (
    <section className="section section-experience" id="experience" data-reveal>
      <div className="section-shell">
        <SectionHeading
          index="03"
          label={preview ? "Experience" : "Professional experience"}
          title="Learning by building."
          aside="Early-career experience across enterprise technology and applied AI."
        />
        <div className="experience-list">
          {experiences.map((experience, index) => (
            <article className="experience-card" key={experience.company} data-reveal>
              <div className="experience-index">0{index + 1}</div>
              <div className="experience-main">
                <div className="experience-heading">
                  <div className="company-line">
                    <Building2 size={16} />
                    <span>{experience.company}</span>
                    <span className="company-team">{experience.team}</span>
                  </div>
                  <span className="experience-period">{experience.period}</span>
                </div>
                <h3>{experience.role}</h3>
                <ul className="focus-list">
                  {experience.focusAreas.map((focus) => (
                    <li key={focus}>{focus}</li>
                  ))}
                </ul>
              </div>
              <ArrowUpRight className="experience-arrow" size={18} aria-hidden="true" />
            </article>
          ))}
        </div>
        {preview && (
          <a className="section-action" href="#experience">
            View experience <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </section>
  );
}
