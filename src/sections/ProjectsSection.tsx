import { useState } from "react";
import { ArrowUpRight, Check, ChevronRight } from "lucide-react";
import { projects, type Project } from "../data/portfolio";
import ProjectDetailDialog from "./projects/ProjectDetailDialog";
import {
  ArchiveClosingLandscape,
  ArchivePlanet,
  FeaturedArtwork,
  SpotlightArtwork,
} from "./projects/ProjectVisuals";
import "./projects/ProjectArchive.css";

const projectCategories = [
  "AI & Agentic Systems",
  "IoT, Sustainability & Engineering",
  "Business, Finance & Strategy",
] as const;

const filters = ["All Projects", ...projectCategories] as const;
type ProjectFilter = (typeof filters)[number];
type FeaturedArtworkKind = "kyb" | "bank" | "pricing" | "cloud";

const featuredProjects: {
  project: Project;
  categoryLabel: string;
  artwork: FeaturedArtworkKind;
}[] = [
  { project: projects[0], categoryLabel: "AGENTIC AI", artwork: "kyb" },
  { project: projects[1], categoryLabel: "FINTECH AI", artwork: "bank" },
  { project: projects[5], categoryLabel: "PRICING INTELLIGENCE", artwork: "pricing" },
  { project: projects[6], categoryLabel: "SOLUTION ADVISORY", artwork: "cloud" },
];

function domainLabel(category: Project["category"]) {
  if (category === "IoT, Sustainability & Engineering") return "IoT & Sustainability";
  if (category === "Business, Finance & Strategy") return "Business & Strategy";
  return "AI & Agentic";
}

function ProjectIndexRow({
  project,
  active,
  onSelect,
}: {
  project: Project;
  active: boolean;
  onSelect: () => void;
}) {
  const index = projects.indexOf(project);

  return (
    <button
      className="archive-index-row"
      type="button"
      aria-pressed={active}
      aria-label={`Explore ${project.name} case study`}
      onClick={onSelect}
    >
      <span className="archive-index-number">{String(index + 1).padStart(2, "0")}</span>
      <span className="archive-index-name">{project.name}</span>
      <span className="archive-index-domain">{domainLabel(project.category)}</span>
      <ArrowUpRight size={15} aria-hidden="true" />
    </button>
  );
}

function ProjectSpotlight({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <aside className="archive-spotlight" aria-labelledby="archive-spotlight-title">
      <div className="archive-spotlight-heading">
        <p><span>PROJECT</span> SPOTLIGHT</p>
        <button type="button" onClick={onOpen} aria-label={`Explore ${project.name} case study`}>
          <ArrowUpRight size={20} />
        </button>
      </div>
      <div className="archive-spotlight-copy" key={`spotlight-copy-${project.name}`}>
        <span className="archive-spotlight-domain">{project.category}</span>
        <h3 id="archive-spotlight-title">{project.name}</h3>
        {project.description && <p>{project.description}</p>}
      </div>
      <SpotlightArtwork project={project} key={`spotlight-art-${project.name}`} />
      <div className="archive-spotlight-tech">
        <p>KEY TECHNOLOGIES</p>
        {project.technologies.length > 0 ? (
          <ul>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        ) : (
          <span className="archive-tech-empty">
            {project.details?.technologyNote ?? "No confirmed technology stack listed."}
          </span>
        )}
        <button className="archive-spotlight-case-study" type="button" onClick={onOpen}>
          Explore case study <ArrowUpRight size={14} />
        </button>
      </div>
    </aside>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("All Projects");
  const [spotlightProject, setSpotlightProject] = useState(projects[0]);
  const [detailProject, setDetailProject] = useState<Project | null>(null);
  const visibleProjects = activeFilter === "All Projects"
    ? projects
    : projects.filter((project) => project.category === activeFilter);
  const highlightedTechnologies = [...new Set(projects.flatMap((project) => project.technologies))].slice(0, 8);

  function chooseProject(project: Project, openDetails = true) {
    setSpotlightProject(project);
    if (openDetails) setDetailProject(project);
  }

  function chooseFilter(filter: ProjectFilter) {
    setActiveFilter(filter);
    const filtered = filter === "All Projects"
      ? projects
      : projects.filter((project) => project.category === filter);
    if (!filtered.some((project) => project.name === spotlightProject.name)) {
      setSpotlightProject(filtered[0]);
    }
  }

  return (
    <section className="section section-projects project-archive" id="projects">
      <div className="section-shell project-archive-shell">
        <header className="archive-intro" data-reveal>
          <div className="archive-intro-copy">
            <p className="archive-kicker"><span>04</span> / PROJECTS</p>
            <h2>Ideas, engineered<br />into <em>reality.</em></h2>
          </div>
          <div className="archive-intro-description">
            <p>
              A collection exploring artificial intelligence, enterprise technology,
              engineering, business intelligence and strategic problem-solving.
            </p>
            <span>{projects.length} PROJECTS <i>·</i> 03 DOMAINS</span>
          </div>
          <ArchivePlanet />
        </header>

        <section className="archive-featured" aria-labelledby="archive-featured-title" data-reveal>
          <div className="archive-section-heading">
            <h3 id="archive-featured-title"><span />FEATURED WORK</h3>
            <span>FLAGSHIP PROJECTS</span>
          </div>
          <div className="archive-featured-grid">
            {featuredProjects.map(({ project, categoryLabel, artwork }, index) => (
              <button
                className={`archive-featured-item archive-featured-item--${artwork}`}
                key={project.name}
                type="button"
                onClick={() => chooseProject(project)}
                aria-label={`Explore ${project.name} case study`}
              >
                <span className="archive-featured-number">{String(index + 1).padStart(2, "0")}</span>
                <span className="archive-featured-category">{categoryLabel}</span>
                <span className="archive-featured-title">{project.name}</span>
                <span className="archive-featured-description">{project.description}</span>
                <FeaturedArtwork kind={artwork} />
                <span className="archive-featured-arrow"><ArrowUpRight size={16} /></span>
              </button>
            ))}
          </div>
        </section>

        <section className="archive-browser" aria-label="Project archive" data-reveal>
          <aside className="archive-filters">
            <div className="archive-section-heading">
              <h3><span />EXPLORE BY DOMAIN</h3>
            </div>
            <div className="archive-filter-list" role="group" aria-label="Filter projects by domain">
              {filters.map((filter) => {
                const count = filter === "All Projects"
                  ? projects.length
                  : projects.filter((project) => project.category === filter).length;
                return (
                  <button
                    className="archive-filter"
                    key={filter}
                    type="button"
                    aria-pressed={activeFilter === filter}
                    onClick={() => chooseFilter(filter)}
                  >
                    <span className="archive-filter-indicator" aria-hidden="true">
                      {activeFilter === filter ? <Check size={13} /> : <ChevronRight size={13} />}
                    </span>
                    <span>{filter}</span>
                    <span className="archive-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="archive-technology-highlights">
              <div className="archive-section-heading">
                <h3><span />TECHNOLOGY HIGHLIGHTS</h3>
              </div>
              <p className="archive-technology-note">Selected technologies across project stacks</p>
              <ul>
                {highlightedTechnologies.map((technology) => <li key={technology}>{technology}</li>)}
              </ul>
            </div>
          </aside>

          <div className="archive-index">
            <div className="archive-section-heading archive-index-heading">
              <h3><span />PROJECT INDEX</h3>
              <span>{String(visibleProjects.length).padStart(2, "0")} PROJECTS</span>
            </div>
            <div className="archive-index-columns" aria-hidden="true">
              <span>NO.</span><span>PROJECT</span><span>DOMAIN</span><span />
            </div>
            <div className="archive-index-list" aria-live="polite">
              {visibleProjects.map((project) => (
                <ProjectIndexRow
                  key={project.name}
                  project={project}
                  active={spotlightProject.name === project.name}
                  onSelect={() => chooseProject(project)}
                />
              ))}
            </div>
          </div>

          <ProjectSpotlight
            project={spotlightProject}
            onOpen={() => setDetailProject(spotlightProject)}
          />
        </section>

        <section className="archive-closing" aria-label="Closing thought" data-reveal>
          <p>
            “The interesting problems are rarely solved<br />
            by thinking inside <em>one discipline.</em>”
          </p>
          <ArchiveClosingLandscape />
        </section>
      </div>
      {detailProject && (
        <ProjectDetailDialog
          project={detailProject}
          onClose={() => setDetailProject(null)}
        />
      )}
    </section>
  );
}
