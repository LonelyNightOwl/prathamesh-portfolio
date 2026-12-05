import { ArrowUpRight, Award } from "lucide-react";
import ExternalLink from "../components/ExternalLink";
import SectionHeading from "../components/SectionHeading";
import { certifications } from "../data/portfolio";

function issuerMark(issuer: string) {
  if (issuer === "Boston Consulting Group") return "BCG";
  if (issuer === "McKinsey") return "M";
  return issuer.slice(0, 2).toUpperCase();
}

export default function CertificationsSection() {
  return (
    <section className="section section-certifications" id="certifications" data-reveal>
      <div className="section-shell">
        <SectionHeading
          index="07"
          label="Certifications & programs"
          title="Always learning."
        />
        <div className="certification-grid">
          {certifications.map((certification) => (
            <article className="certification-card" key={certification.name} data-reveal>
              <div className="issuer-mark" aria-hidden="true">{issuerMark(certification.issuer)}</div>
              <div className="certification-copy">
                <p>{certification.issuer}</p>
                <h3>{certification.name}</h3>
              </div>
              {certification.url ? (
                <ExternalLink
                  href={certification.url}
                  aria-label={`View ${certification.name} credential`}
                >
                  <ArrowUpRight size={15} />
                </ExternalLink>
              ) : (
                <Award className="certification-pending" size={16} aria-label="Credential link to add" />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
