import { ArrowUpRight, Check, Fingerprint, Layers3 } from "lucide-react";
import { projects, type Project } from "../../data/portfolio";

export function ArchivePlanet() {
  return (
    <div className="archive-planet" aria-hidden="true">
      <span className="archive-planet-orbit archive-planet-orbit--one" />
      <span className="archive-planet-orbit archive-planet-orbit--two" />
      <span className="archive-planet-glow" />
      <span className="archive-planet-sphere">
        <span className="archive-planet-continent archive-planet-continent--one" />
        <span className="archive-planet-continent archive-planet-continent--two" />
      </span>
      <svg className="archive-planet-route" viewBox="0 0 640 300" fill="none">
        <path d="M92 271C183 214 220 159 323 123C414 92 485 67 599 39" />
        <path d="M135 286C240 220 268 163 380 121C450 94 516 77 635 51" />
        <circle cx="323" cy="123" r="3" />
        <circle cx="460" cy="84" r="2" />
        <circle cx="554" cy="62" r="2" />
      </svg>
    </div>
  );
}

export function FeaturedArtwork({ kind }: { kind: "kyb" | "bank" | "mercury" | "diligence" | "pricing" | "cloud" }) {
  if (kind === "kyb") {
    return (
      <span className="featured-art featured-art--kyb" aria-hidden="true">
        <span className="kyb-doc kyb-doc--back" />
        <span className="kyb-doc kyb-doc--middle" />
        <span className="kyb-doc kyb-doc--front">
          <i /><i /><i /><b><Check size={13} /></b>
        </span>
        <span className="kyb-data-line" />
      </span>
    );
  }
  if (kind === "bank") {
    return (
      <span className="featured-art featured-art--bank" aria-hidden="true">
        <Fingerprint className="bank-fingerprint" strokeWidth={0.8} />
        <span className="bank-scan-corner bank-scan-corner--tl" />
        <span className="bank-scan-corner bank-scan-corner--br" />
        <span className="bank-scan-line" />
      </span>
    );
  }
  if (kind === "mercury") {
    return (
      <span className="featured-art featured-art--mercury" aria-hidden="true">
        <span className="mercury-grid" />
        <i /><i /><i /><i />
        <span className="mercury-trend" />
      </span>
    );
  }
  if (kind === "pricing") {
    return (
      <span className="featured-art featured-art--pricing" aria-hidden="true">
        <span className="pricing-grid" />
        <i /><i /><i /><i />
        <span className="pricing-trend" />
      </span>
    );
  }
  if (kind === "cloud") {
    return (
      <span className="featured-art featured-art--cloud" aria-hidden="true">
        <span className="advisor-link advisor-link--one" />
        <span className="advisor-link advisor-link--two" />
        <span className="advisor-link advisor-link--three" />
        <span className="advisor-node advisor-node--center" />
        <span className="advisor-node advisor-node--top" />
        <span className="advisor-node advisor-node--left" />
        <span className="advisor-node advisor-node--right" />
        <span className="advisor-node advisor-node--bottom" />
      </span>
    );
  }
  return (
    <span className="featured-art featured-art--diligence" aria-hidden="true">
      <span className="diligence-sheet diligence-sheet--back" />
      <span className="diligence-sheet diligence-sheet--middle" />
      <span className="diligence-sheet diligence-sheet--front">
        <i /><i /><i /><b><span /><span /><span /><span /></b>
      </span>
      <span className="diligence-chart-line" />
    </span>
  );
}

function KybDashboardVisual() {
  return (
    <div className="spotlight-art spotlight-art--kyb" role="img" aria-label="Conceptual KYB 360 dashboard visual">
      <div className="kyb-dashboard">
        <aside className="kyb-dashboard-nav">
          <span className="kyb-dashboard-brand"><Layers3 size={12} /> KYB 360</span>
          <span className="kyb-dashboard-nav-item kyb-dashboard-nav-item--active">Onboarding</span>
          <span className="kyb-dashboard-nav-item">Verification</span>
          <span className="kyb-dashboard-nav-item">Investigation</span>
          <span className="kyb-dashboard-nav-item">Review</span>
        </aside>
        <div className="kyb-dashboard-main">
          <div className="kyb-dashboard-topline">
            <span>BUSINESS ONBOARDING</span>
            <span>CONCEPTUAL UI</span>
          </div>
          <div className="kyb-dashboard-titleline">
            <strong>Verification progress</strong>
            <span>ILLUSTRATIVE</span>
          </div>
          <div className="kyb-dashboard-progress"><i /></div>
          <div className="kyb-dashboard-panels">
            <div className="kyb-dashboard-panel">
              <span>INVESTIGATION STAGES</span>
              <div className="kyb-stage-track"><i /><i /><i /><i /></div>
              <div className="kyb-stage-labels"><span>01</span><span>02</span><span>03</span><span>04</span></div>
            </div>
            <div className="kyb-dashboard-panel kyb-dashboard-agents">
              <span>ACTIVE AI AGENTS</span>
              <div><i /><i /><i /><b>Agents</b></div>
            </div>
          </div>
        </div>
      </div>
      <span className="spotlight-laptop-base" />
    </div>
  );
}

export function SpotlightArtwork({ project }: { project: Project }) {
  if (project.name === "KYB 360") return <KybDashboardVisual />;

  const featuredKind = project.visual === "bank"
    ? "bank"
    : project.visual === "mercury"
      ? "mercury"
      : project.visual === "diligence"
        ? "diligence"
        : null;

  if (featuredKind) {
    return (
      <div className={`spotlight-art spotlight-art--${project.visual}`} aria-hidden="true">
        <FeaturedArtwork kind={featuredKind} />
      </div>
    );
  }

  return (
    <div className={`spotlight-art spotlight-art--generic spotlight-art--${project.visual}`} aria-hidden="true">
      <span className="spotlight-generic-orbit" />
      <span className="spotlight-generic-mark">{project.name.slice(0, 2).toUpperCase()}</span>
      <span className="spotlight-generic-line" />
      <span className="spotlight-generic-index">{String(projects.indexOf(project) + 1).padStart(2, "0")}</span>
      <ArrowUpRight size={18} />
    </div>
  );
}

export function ArchiveClosingLandscape() {
  return (
    <svg
      className="archive-mountains"
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mountain-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#38302b" />
          <stop offset="1" stopColor="#080808" />
        </linearGradient>
        <linearGradient id="mountain-glow" x1="0" x2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset=".52" stopColor="var(--accent)" stopOpacity=".28" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <ellipse cx="760" cy="230" rx="480" ry="80" fill="url(#mountain-glow)" />
      <path d="M0 231 106 192 179 208 270 157 336 181 440 142 530 201 635 124 699 164 805 78 855 112 930 61 1010 123 1094 102 1170 159 1262 135 1352 184 1440 151V300H0Z" fill="url(#mountain-fill)" />
      <path d="m635 124 64 40 106-86 50 34 75-51 80 62" fill="none" stroke="var(--accent)" strokeOpacity=".78" strokeWidth="2" />
      <path d="m805 78 50 34 75-51 80 62" fill="none" stroke="var(--accent)" strokeOpacity=".55" strokeWidth="1" />
      <path d="M0 246 168 222l124 19 139-48 141 35 159-30 135 45 131-25 136 29 107-20 104 22" fill="none" stroke="#82756e" strokeOpacity=".2" />
    </svg>
  );
}
