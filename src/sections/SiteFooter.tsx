import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/portfolio";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell footer-inner">
        <a className="wordmark" href="#home" aria-label="Go to home page">
          {profile.initials}<span>.</span>
        </a>
        <p>{profile.name} <span>·</span> Built with intention.</p>
        <a className="back-to-top" href="#home">
          Home <ArrowUpRight size={13} />
        </a>
      </div>
    </footer>
  );
}
