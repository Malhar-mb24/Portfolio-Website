import { useEffect } from "react";
import { Link } from "react-router-dom";
import { MdArrowBack, MdArrowOutward } from "react-icons/md";
import { profile } from "../data/profile";
import { setDocumentMeta } from "../utils/documentMeta";
import "./styles/NotFoundPage.css";

const NotFoundPage = () => {
  useEffect(() => {
    setDocumentMeta(
      `404 Not Found — ${profile.fullName}`,
      "The requested page could not be found."
    );
  }, []);

  return (
    <div className="page-shell not-found-page">
      <div className="section-container not-found-container">
        <span className="ui-eyebrow">ERROR 404 // ROUTE NOT FOUND</span>
        <h1 className="not-found-code">404</h1>
        <p className="not-found-title">
          This route doesn&apos;t exist in the portfolio.
        </p>
        <p className="not-found-desc">
          The page or project slug you requested could not be found. Return home
          or inspect the approved project archive.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="ui-btn ui-btn-primary">
            <MdArrowBack aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link to="/projects" className="ui-btn ui-btn-ghost">
            <span>Browse Projects</span>
            <MdArrowOutward aria-hidden="true" />
          </Link>
          <Link to="/contact" className="ui-btn ui-btn-ghost">
            <span>Contact</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
