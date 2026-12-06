import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import ExternalLink from "../../components/ExternalLink";
import { projects, type Project } from "../../data/portfolio";
import { SpotlightArtwork } from "./ProjectVisuals";

interface ProjectDetailDialogProps {
  project: Project;
  onClose: () => void;
}

export default function ProjectDetailDialog({ project, onClose }: ProjectDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const projectNumber = String(projects.indexOf(project) + 1).padStart(2, "0");
  const projectLinks = [
    { href: project.links.github, label: "View GitHub" },
    { href: project.links.demo, label: "View Live Project" },
    { href: project.links.caseStudy, label: "Case study" },
    { href: project.links.documentation, label: "Documentation" },
    { href: project.links.patent, label: "View Patent" },
  ].filter((link): link is typeof link & { href: string } => Boolean(link.href));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      className="project-detail-dialog"
      ref={dialogRef}
      aria-labelledby="project-detail-title"
      onClose={onClose}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          dialogRef.current?.close();
        }
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
    >
      <div className="project-detail-content">
        <header className="project-detail-header">
          <p><span>PROJECT {projectNumber}</span> / ARCHIVE DETAIL</p>
          <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Close project details">
            <X size={18} />
          </button>
        </header>
        <p className="project-detail-category">{project.category}</p>
        <h2 id="project-detail-title">{project.name}</h2>
        <div className="project-detail-artwork">
          <SpotlightArtwork project={project} />
        </div>

        <section className="project-detail-block">
          <h3>Overview</h3>
          <p>{project.description}</p>
        </section>
        {project.details?.problem && (
          <section className="project-detail-block">
            <h3>Problem</h3>
            <p>{project.details.problem}</p>
          </section>
        )}
        {project.details?.solution && (
          <section className="project-detail-block">
            <h3>Solution</h3>
            <p>{project.details.solution}</p>
          </section>
        )}
        {project.details?.capabilities && project.details.capabilities.length > 0 && (
          <section className="project-detail-block">
            <h3>Key capabilities</h3>
            <ul className="project-detail-capabilities">
              {project.details.capabilities.map(({ title, description }) => (
                <li key={title}>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
        {project.details?.architecture && (
          <section className="project-detail-block">
            <h3>Technical architecture</h3>
            <p>{project.details.architecture}</p>
          </section>
        )}
        {project.details?.plannedItems && (
          <section className="project-detail-block">
            <h3>Planned</h3>
            <ul>{project.details.plannedItems.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        {project.details?.outcome && (
          <section className="project-detail-block">
            <h3>Outcome</h3>
            <p>{project.details.outcome}</p>
          </section>
        )}
        {project.details?.researchScope && (
          <section className="project-detail-block">
            <h3>Research scope</h3>
            <p>{project.details.researchScope}</p>
          </section>
        )}
        {project.details?.centralQuestion && (
          <section className="project-detail-block">
            <h3>Central research question</h3>
            <p>{project.details.centralQuestion}</p>
          </section>
        )}
        {project.details?.methodology && (
          <section className="project-detail-block">
            <h3>Tools and methodology</h3>
            <ul>{project.details.methodology.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        )}
        {project.details?.association && (
          <section className="project-detail-block">
            <h3>Association</h3>
            <p>{project.details.association}</p>
          </section>
        )}
        {project.details?.patentTitle && (
          <section className="project-detail-block">
            <h3>Patent</h3>
            <p>{project.details.patentTitle}</p>
          </section>
        )}
        {project.technologies.length > 0 && (
          <section className="project-detail-block">
            <h3>Technology stack</h3>
            <ul className="project-detail-tags">
              {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
        )}
        {project.details?.technologyNote && (
          <p className="project-detail-technology-note">{project.details.technologyNote}</p>
        )}
        {projectLinks.length > 0 && (
          <nav className="project-detail-links" aria-label="Project links">
            {projectLinks.map(({ href, label }) => (
              <ExternalLink href={href} key={label}>
                {label}<ArrowUpRight size={14} />
              </ExternalLink>
            ))}
          </nav>
        )}
      </div>
    </dialog>
  );
}
