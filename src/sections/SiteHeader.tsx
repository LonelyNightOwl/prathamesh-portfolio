import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { profile } from "../data/portfolio";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Publications and Patents", href: "#publications" },
  { label: "Photography", href: "#photography" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const targets = navigation
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((target): target is HTMLElement => target !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];

        if (current) setActiveSection(current.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" aria-label={`${profile.name} home`}>
        {profile.initials}<span>.</span>
      </a>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-controls="primary-navigation"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={20} /> : <Menu size={20} />}
      </button>
      <nav
        className={`primary-navigation${menuOpen ? " is-open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {navigation.map((item) => (
          <a
            href={item.href}
            key={item.href}
            onClick={closeMenu}
            aria-current={activeSection === item.href.slice(1) ? "location" : undefined}
          >
            {item.label}
          </a>
        ))}
        {profile.resumeUrl && (
          <a className="nav-contact" href={profile.resumeUrl} download>
            Resume <Download size={13} />
          </a>
        )}
      </nav>
    </header>
  );
}
