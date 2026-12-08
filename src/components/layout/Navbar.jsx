import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, Download } from "lucide-react";
import { NAV_LINKS } from "../../data/content";
import { APP_STORE_URL } from "../../constants/appLinks";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="nav" data-testid="navbar">
      <div className="nav-inner">
        <Link to="/" className="brand" data-testid="nav-logo" onClick={() => setOpen(false)}>
          <img src="/assets/logo-light.webp" alt="Blackboard AI" className="brand-logo" />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              data-testid={`nav-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
              className={({ isActive }) => `nav-link${isActive ? " active" : ""}`}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <a
            className="btn btn-primary btn-sm"
            href={APP_STORE_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="nav-download-button"
          >
            <Download size={15} /> Download App
          </a>
          <button
            className="nav-burger"
            aria-label="Toggle menu"
            data-testid="nav-menu-toggle"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div className={`nav-mobile${open ? " open" : ""}`} data-testid="nav-mobile-menu">
        {NAV_LINKS.map((l) => (
          <NavLink
            key={l.to}
            to={l.to}
            onClick={() => setOpen(false)}
            data-testid={`nav-mobile-link-${l.label.toLowerCase().replace(/\s+/g, "-")}`}
            className={location.pathname === l.to ? "active" : ""}
          >
            {l.label}
          </NavLink>
        ))}
        <a
          className="btn btn-primary"
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="nav-mobile-download-button"
        >
          <Download size={15} /> Download App
        </a>
      </div>
    </header>
  );
};

export default Navbar;
