import {
  ArrowDown,
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import ExternalLink from "../components/ExternalLink";
import { profile, visualAssets } from "../data/portfolio";

export default function HeroSection() {
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <figure className="hero-portrait">
        <img
          src={visualAssets.portrait}
          alt={`Portrait of ${profile.name}`}
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
      </figure>

      <div className="hero-content">
        <p className="hero-kicker">Engineer. Builder. Strategist.</p>
        <p className="hero-overline">01 / Introduction</p>
        <h1 id="hero-title" className="hero-nameplate">
          <svg
            className="hero-nameplate__monogram"
            viewBox="0 0 330 140"
            aria-hidden="true"
          >
            <text
              x="0"
              y="101"
              fill="currentColor"
              fontFamily="Inter, Arial, sans-serif"
              fontSize="90"
              fontWeight="900"
              textLength="330"
              lengthAdjust="spacingAndGlyphs"
            >
              PMN
            </text>
          </svg>
          <span className="hero-nameplate__full-name">{profile.name}</span>
        </h1>
        <p className="hero-positioning">{profile.positioning}</p>
        <p className="hero-intro">
          Engineering intelligent systems, building meaningful products and
          connecting technology with business impact.
        </p>
        <div className="hero-actions">
          <a className="button button--primary" href="#projects">
            View projects <ArrowRight size={15} />
          </a>
          {profile.resumeUrl && (
            <a className="button button--outline" href={profile.resumeUrl} download>
              Download resume <Download size={15} />
            </a>
          )}
        </div>
        <div className="hero-meta">
          {(profile.email || profile.linkedinUrl || profile.githubUrl) && (
            <div className="hero-socials" aria-label="Social profiles">
              {profile.linkedinUrl && (
                <ExternalLink href={profile.linkedinUrl} aria-label="LinkedIn">
                  <Linkedin size={15} />
                </ExternalLink>
              )}
              {profile.githubUrl && (
                <ExternalLink href={profile.githubUrl} aria-label="GitHub">
                  <Github size={15} />
                </ExternalLink>
              )}
              {profile.email && (
                <a href={`mailto:${profile.email}`} aria-label="Email">
                  <Mail size={15} />
                </a>
              )}
            </div>
          )}
          <span><MapPin size={14} /> {profile.location}</span>
        </div>
      </div>

      <aside className="hero-aside" aria-label="Areas of interest">
        <span className="hero-aside-mark" aria-hidden="true">+</span>
        <ul>
          <li>AI systems</li>
          <li>Products</li>
          <li>Business</li>
          <li>Photography</li>
        </ul>
      </aside>

      <div className="hero-bottomline">
        <a href="#about">Scroll to discover <ArrowDown size={13} /></a>
        <span>Building at the intersection of technology, business and impact</span>
        <span className="hero-bottom-meta">Bengaluru, India</span>
      </div>
    </section>
  );
}
