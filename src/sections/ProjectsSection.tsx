import { ArrowUpRight, FileText, Github, Globe2, Layers3 } from "lucide-react";
import ExternalLink from "../components/ExternalLink";
import SectionHeading from "../components/SectionHeading";
import { projects, type Project } from "../data/portfolio";

const visuals: Record<Project["visual"], { overline: string; title: string; note: string }> = {
  kyb: { overline: "AI / BUSINESS", title: "KYB 360", note: "ONBOARDING SYSTEM" },
  diligence: { overline: "INTELLIGENCE / AI", title: "DD / OS", note: "DUE DILIGENCE" },
  eco: { overline: "CLIMATE / DATA", title: "ECO", note: "CARBON CREDIT INTELLIGENCE" },
  mercury: { overline: "MERCHANT / AI", title: "M", note: "INTELLIGENCE → ACTION" },
  rag: { overline: "LEARNING / RAG", title: "RAG", note: "TEACHING ASSISTANT" },
  energy: { overline: "IOT / ENERGY", title: "W", note: "INTELLIGENT MONITORING" },
};

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    { href: project.links.github, label: "Code", icon: Github },
    { href: project.links.demo, label: "Live demo", icon: Globe2 },
    { href: project.links.caseStudy, label: "Case study", icon: ArrowUpRight },
    { href: project.links.documentation, label: "Docs", icon: FileText },
  ].filter(
    (link): link is typeof link & { href: string } =>
      typeof link.href === "string" && link.href.length > 0,
  );

  if (!links.length) return null;

  return (
    <div className="project-links">
      {links.map(({ href, label, icon: Icon }) => (
        <ExternalLink href={href} key={label}>
          <Icon size={13} /> {label}
        </ExternalLink>
      ))}
    </div>
  );
}

export default function ProjectsSection({ showViewAll = false }: { showViewAll?: boolean }) {
  return (
    <section className="section section-projects" id="projects" data-reveal>
      <div className="section-shell">
        <SectionHeading
          index="04"
          label="Selected projects"
          title="Ideas, made tangible."
          aside="Exploring how intelligent systems can make complex work clearer and more useful."
        />
        <div className="projects-grid">
          {projects.map((project, index) => {
            const visual = visuals[project.visual];
            return (
              <article className="project-card" key={project.name} data-reveal>
                <div
                  className={`project-visual project-visual--${project.visual}`}
                  aria-hidden="true"
                >
                  <span className="project-visual-overline">{visual.overline}</span>
                  <span className="project-visual-index">0{index + 1}</span>
                  <div className="project-visual-art">
                    <span className="project-visual-title">{visual.title}</span>
                    <span className="project-visual-note">{visual.note}</span>
                  </div>
                  <span className="project-visual-grid-mark"><Layers3 size={17} /></span>
                </div>
                <div className="project-card-body">
                  <div className="project-title-line">
                    <h3>{project.name}</h3>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </div>
                  <p>{project.description}</p>
                  {project.technologies.length > 0 && (
                    <ul className="technology-list" aria-label="Technology stack">
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  )}
                  <ProjectLinks project={project} />
                </div>
              </article>
            );
          })}
        </div>
        {showViewAll && (
          <a className="section-action" href="#projects">
            View All Projects <ArrowUpRight size={14} />
          </a>
        )}
      </div>
    </section>
  );
}
