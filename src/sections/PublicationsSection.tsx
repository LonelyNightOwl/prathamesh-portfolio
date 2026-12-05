import { ArrowUpRight, BookOpen } from "lucide-react";
import ExternalLink from "../components/ExternalLink";
import SectionHeading from "../components/SectionHeading";
import { researchItems } from "../data/portfolio";

export default function PublicationsSection() {
  return (
    <section className="section section-publications" id="publications" data-reveal>
      <div className="section-shell">
        <SectionHeading
          index="05"
          label="Publications and Patents"
          title="Research and invention."
          aside="Published research and patent work across intelligent systems, robotics and embedded verification."
        />
        <div className="publication-list">
          {researchItems.map((item, index) => (
            <article className="publication-item" key={item.title} data-reveal>
              <div className="publication-index">0{index + 1}</div>
              <div className="publication-icon"><BookOpen size={18} /></div>
              <div className="publication-content">
                <h3>{item.title}</h3>
                <p>{item.kind === "patent" ? "Patent" : "Publication"} <span>·</span> {item.details}</p>
              </div>
              {item.url ? (
                <ExternalLink
                  className="publication-link"
                  href={item.url}
                  aria-label={`Open ${item.kind} ${item.title}`}
                >
                  <ArrowUpRight size={17} />
                </ExternalLink>
              ) : (
                <span className="publication-pending">Link to add</span>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
