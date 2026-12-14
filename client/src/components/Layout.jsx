import { NavLink, Link } from "react-router-dom";
import {
  Home, Smile, Code2, BriefcaseBusiness, Award, Target,
  Telescope, Contact, FileText, Download, Menu, X, Briefcase
} from "lucide-react";
import { useState } from "react";
import { profile } from "../data/profile";
const contentApiBase = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/content`;

const nav = [
  { to: "/", label: "Home", Icon: Home },
  { to: "/about", label: "About Me", Icon: Smile },
  { to: "/experience", label: "Experience", Icon: Briefcase },
  { to: "/skills", label: "Skills & Tech", Icon: Code2 },
  { to: "/projects", label: "Selected Work", Icon: BriefcaseBusiness },
  { to: "/certifications", label: "Certifications", Icon: Award },
  { to: "/focus-areas", label: "Focus Area", Icon: Target },
  { to: "/exploring-technologies", label: "Explore Technologies", Icon: Telescope },
  { to: "/contact", label: "Contact", Icon: Contact }
];

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="site-backdrop">
      <div className="portfolio-window">
        <aside className={`sidebar ${mobileOpen ? "sidebar-open" : ""}`}>
          <div className="sidebar-brand-row">
            <div className="sidebar-brand">
              <NavLink to="/admin" className={({ isActive }) => `brand-orb admin-monogram ${isActive ? "active" : ""}`} onClick={() => setMobileOpen(false)} title="Admin dashboard" aria-label="Open admin dashboard">M</NavLink>
              <Link to="/" className="brand-name" onClick={() => setMobileOpen(false)}>{profile.name}</Link>
            </div>
          </div>
          <div className="nav-caption">EXPLORE PORTFOLIO</div>
          <nav className="side-nav" aria-label="Main navigation">
            {nav.map(({ to, label, Icon }) => (
              <NavLink end={to === "/"} to={to} key={to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) => `side-link ${isActive ? "active" : ""}`}>
                <Icon size={16} /><span>{label}</span>
              </NavLink>
            ))}
          </nav>
          <div className="sidebar-bottom">
            <a className="side-link resume-download" href={`${contentApiBase}/resume`}
              download="Mayur-Redekar-Resume.pdf" aria-label="Download Mayur Redekar resume"
              title="Download resume">
              <FileText size={16}/><span>Resume</span>
              <span className="updated-tag">UPDATED</span><Download size={15} className="download-icon"/>
            </a>
            <div className="sidebar-status"><i/> Open to opportunities</div>
          </div>
        </aside>
        <div className="mobile-header-controls">
          <button className="mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation" aria-expanded={mobileOpen}>
            {mobileOpen ? <X/> : <Menu/>}
          </button>
          <NavLink to="/admin" className="mobile-admin-monogram" onClick={() => setMobileOpen(false)}
            title="Admin dashboard" aria-label="Open admin dashboard">M</NavLink>
        </div>
        <main className="main-panel">{children}</main>
      </div>
    </div>
  );
}
