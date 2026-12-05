import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import ExternalLink from "../components/ExternalLink";
import { profile } from "../data/portfolio";
import SectionHeading from "../components/SectionHeading";

export default function ContactSection() {
  return (
    <section className="section section-contact" id="contact" data-reveal>
      <div className="section-shell contact-layout">
        <div className="contact-copy">
          <SectionHeading
            index="09"
            label="Contact"
            title="Good conversations start somewhere."
            aside="For opportunities, collaborations or thoughtful questions, find me here."
          />
          <div className="contact-location"><MapPin size={15} /> {profile.location}</div>
        </div>
        <div className="contact-links">
          {profile.email ? (
            <a className="contact-link contact-link--primary" href={`mailto:${profile.email}`}>
              <span><Mail size={18} /> Email</span>
              <span>{profile.email} <ArrowUpRight size={16} /></span>
            </a>
          ) : (
            <div className="contact-link contact-link--pending">
              <span><Mail size={18} /> Email</span>
              <span>Email address needs configuration</span>
            </div>
          )}
          {profile.linkedinUrl ? (
            <ExternalLink className="contact-link" href={profile.linkedinUrl}>
              <span><Linkedin size={18} /> LinkedIn</span>
              <span>Connect <ArrowUpRight size={16} /></span>
            </ExternalLink>
          ) : (
            <div className="contact-link contact-link--pending">
              <span><Linkedin size={18} /> LinkedIn</span>
              <span>Profile URL needs configuration</span>
            </div>
          )}
          {profile.githubUrl ? (
            <ExternalLink className="contact-link" href={profile.githubUrl}>
              <span><Github size={18} /> GitHub</span>
              <span>Explore repositories <ArrowUpRight size={16} /></span>
            </ExternalLink>
          ) : (
            <div className="contact-link contact-link--pending">
              <span><Github size={18} /> GitHub</span>
              <span>Profile URL needs configuration</span>
            </div>
          )}
          {profile.resumeUrl && (
            <a className="contact-link" href={profile.resumeUrl} download>
              <span><Download size={18} /> Resume</span>
              <span>Download PDF <ArrowUpRight size={16} /></span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
