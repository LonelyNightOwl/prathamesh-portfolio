import { skillGroups } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";

export default function SkillsSection() {
  return (
    <section className="section section-skills" id="skills" data-reveal>
      <div className="section-shell">
        <SectionHeading
          index="06"
          label="Skills & capabilities"
          title="A toolkit for the whole problem."
          aside="Bringing together AI, technical foundations, analytical thinking and business perspective."
        />
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <article className="skill-group" key={group.name} data-reveal>
              <span className="skill-group-index">0{index + 1}</span>
              <h3>{group.name}</h3>
              <ul>
                {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
