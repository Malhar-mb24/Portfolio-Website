import { Link } from "react-router-dom";
import { MdArrowOutward } from "react-icons/md";
import { profile } from "../../data/profile";
import { navItems } from "../../data/navigation";
import "./SharedLayout.css";

const Footer = () => {
  return (
    <footer className="site-footer section-container" aria-label="Footer">
      <div className="site-footer-top">
        <div className="site-footer-brand">
          <span className="ui-eyebrow">{profile.brand} // PORTFOLIO</span>
          <p className="site-footer-name">{profile.fullName}</p>
          <p className="site-footer-role">{profile.title}</p>
        </div>

        <nav className="site-footer-nav" aria-label="Footer routes">
          <h4>Navigation</h4>
          <ul>
            {navItems.map((item) => (
              <li key={`footer-${item.id}`}>
                <Link to={item.to} className="ui-link">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer-links">
          <h4>Connect</h4>
          <a
            href={`mailto:${profile.contact.email}`}
            className="site-footer-link"
          >
            <span>{profile.contact.email}</span>
            <MdArrowOutward aria-hidden="true" />
          </a>
          <a
            href={profile.contact.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer-link"
          >
            <span>GitHub ({profile.contact.githubLabel})</span>
            <MdArrowOutward aria-hidden="true" />
          </a>
          <a
            href={profile.contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer-link"
          >
            <span>LinkedIn</span>
            <MdArrowOutward aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="site-footer-bottom">
        <span>{profile.location}</span>
        <span>
          {profile.education.institution} &middot;{" "}
          {profile.education.expectedGraduation}
        </span>
      </div>
    </footer>
  );
};

export default Footer;
