import { MdArrowOutward } from "react-icons/md";
import { profile } from "../data/profile";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <footer className="contact-section section-container" id="contact">
      <div className="contact-container">
        <div className="contact-header">
          <span className="ui-eyebrow">Contact // Connect</span>
          <h3>Get In Touch</h3>
        </div>

        <div className="contact-flex">
          <div className="contact-box contact-primary">
            <h4>Direct Email</h4>
            <a
              href={`mailto:${profile.contact.email}`}
              className="contact-email-link"
              data-cursor="disable"
            >
              <span>{profile.contact.email}</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
            <div className="contact-location-row">
              <h4>Location</h4>
              <p className="contact-location">{profile.location}</p>
            </div>
          </div>

          <div className="contact-box">
            <h4>Profiles</h4>
            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              <span>GitHub ({profile.contact.githubLabel})</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
            <a
              href={profile.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              <span>LinkedIn</span>
              <MdArrowOutward aria-hidden="true" />
            </a>
          </div>

          <div className="contact-box contact-meta-box">
            <h2>
              <span>{profile.fullName}</span>
            </h2>
            <p className="contact-role-note">{profile.title}</p>
            <p className="contact-edu-note">
              {profile.education.institution} &middot;{" "}
              {profile.education.expectedGraduation}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Contact;
