import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

import { NAV_LINKS, FEATURES } from "../../data/content";
import { AppBadgeRow } from "../common/AppBadges";

const Footer = () => (
  <footer className="footer" id="download" data-testid="footer">
    <div className="wrap footer-grid">
      {/* Brand */}
      <div className="footer-brand">
        <Link to="/" className="brand" data-testid="footer-logo">
          <img
            src="/assets/logo-light.webp"
            alt="Blackboard AI"
            className="brand-logo"
          />
        </Link>

        <p>
          Pakistan's first AI-based learning platform for Cambridge O &amp; A
          Levels. AI-powered learning, built around real past papers, designed
          for the future of studying.
        </p>

        <AppBadgeRow context="footer" caption />
      </div>

      {/* Pages */}
      <div className="footer-col">
        <h5>Pages</h5>

        {NAV_LINKS.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            data-testid={`footer-link-${l.label
              .toLowerCase()
              .replace(/\s+/g, "-")}`}
          >
            {l.label === "AI Study" ? "AI Study Feature" : l.label}
          </Link>
        ))}
      </div>

      {/* Ecosystem */}
      <div className="footer-col">
        <h5>Ecosystem</h5>

        {FEATURES.map((f) => (
          <Link
            key={f.slug}
            to={f.flagship ? "/ai-study" : "/features"}
            data-testid={`footer-feature-${f.slug}`}
          >
            {f.title}
          </Link>
        ))}
      </div>

      {/* Social */}
      <div className="footer-col">
        <h5>Connect</h5>

        <div className="footer-social">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            data-testid="footer-social-facebook"
          >
            <FaFacebookF size={17} />
          </a>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            data-testid="footer-social-instagram"
          >
            <FaInstagram size={17} />
          </a>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="YouTube"
            data-testid="footer-social-youtube"
          >
            <FaYoutube size={17} />
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            data-testid="footer-social-linkedin"
          >
            <FaLinkedinIn size={17} />
          </a>
        </div>

        <p className="footer-note">Available on iOS &amp; Android</p>
      </div>
    </div>

    {/* Bottom */}
    <div className="wrap footer-bottom">
      <span>© 2026 Blackboard AI. All rights reserved.</span>

      <span className="footer-tagline">
        Study Smarter. Score Higher. Powered by AI.
      </span>
    </div>
  </footer>
);

export default Footer;