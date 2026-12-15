import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { MdArrowOutward, MdCheck, MdContentCopy, MdLocationOn } from "react-icons/md";
import { profile } from "../data/profile";
import { setDocumentMeta } from "../utils/documentMeta";
import { bindClipboardCopy, bindDelegated, setAttributes } from "../lib/jquery";
import "./styles/ContactPage.css";

gsap.registerPlugin(useGSAP);

const ContactPage = () => {
  const pageRef = useRef<HTMLDivElement | null>(null);
  const [copyStatus, setCopyStatus] = useState("");

  useEffect(() => {
    setDocumentMeta(
      `Contact — ${profile.fullName}`,
      `Contact ${profile.fullName} via email (${profile.contact.email}), GitHub, or LinkedIn.`
    );
  }, []);

  // jQuery clipboard copy and delegated channel hover/focus enhancement
  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    let statusTimer: ReturnType<typeof window.setTimeout> | undefined;

    const cleanupCopy = bindClipboardCopy(
      root,
      "[data-copy-value]",
      "contact-copy",
      (copiedValue) => {
        if (statusTimer !== undefined) {
          window.clearTimeout(statusTimer);
        }
        setCopyStatus(`Copied ${copiedValue} to clipboard.`);
        statusTimer = window.setTimeout(() => {
          setCopyStatus("");
          statusTimer = undefined;
        }, 2500);
      }
    );

    const cleanupFocus = bindDelegated(
      root,
      "mouseenter focusin",
      ".contact-channel-row",
      "contact-channel-enter",
      (_event, target) => {
        setAttributes(target, { "data-highlighted": "true" });
      }
    );

    const cleanupBlur = bindDelegated(
      root,
      "mouseleave focusout",
      ".contact-channel-row",
      "contact-channel-leave",
      (_event, target) => {
        setAttributes(target, { "data-highlighted": null });
      }
    );

    return () => {
      if (statusTimer !== undefined) {
        window.clearTimeout(statusTimer);
      }
      cleanupCopy();
      cleanupFocus();
      cleanupBlur();
    };
  }, []);

  useGSAP(
    () => {
      const root = pageRef.current;
      if (!root) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".contact-page-enter",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    },
    { scope: pageRef }
  );

  return (
    <div className="page-shell contact-page" ref={pageRef}>
      <div className="section-container">
        <header className="contact-page-header ui-section-header contact-page-enter">
          <span className="ui-eyebrow">Contact // Direct Channels</span>
          <h1 className="ui-section-title">
            Let&apos;s <span>Connect</span>
          </h1>
          <p className="ui-section-subtitle">
            Reach out directly via email or explore my code and academic profile
            on GitHub and LinkedIn.
          </p>
        </header>

        <div className="contact-page-grid">
          <div className="contact-page-primary contact-page-enter">
            <span className="contact-block-label">Primary Contact</span>
            <h2>
              <a
                href={`mailto:${profile.contact.email}`}
                className="contact-big-email"
              >
                <span>{profile.contact.email}</span>
                <MdArrowOutward aria-hidden="true" />
              </a>
            </h2>

            <div className="contact-primary-actions">
              <a
                href={`mailto:${profile.contact.email}`}
                className="ui-btn ui-btn-primary"
              >
                <span>Send Email</span>
                <MdArrowOutward aria-hidden="true" />
              </a>
              <button
                type="button"
                className="ui-btn ui-btn-ghost"
                data-copy-value={profile.contact.email}
              >
                {copyStatus ? (
                  <MdCheck aria-hidden="true" />
                ) : (
                  <MdContentCopy aria-hidden="true" />
                )}
                <span>{copyStatus ? "Copied" : "Copy Email"}</span>
              </button>
            </div>

            <p className="contact-live-status" aria-live="polite">
              {copyStatus}
            </p>

            <div className="contact-location-card">
              <MdLocationOn aria-hidden="true" />
              <div>
                <span className="contact-loc-label">Location</span>
                <p>{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="contact-page-channels contact-page-enter">
            <span className="contact-block-label">Verified Profiles</span>

            <a
              href={profile.contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-row"
            >
              <div>
                <span className="contact-channel-name">GitHub</span>
                <span className="contact-channel-handle">
                  {profile.contact.githubLabel}
                </span>
              </div>
              <MdArrowOutward aria-hidden="true" />
            </a>

            <a
              href={profile.contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-channel-row"
            >
              <div>
                <span className="contact-channel-name">LinkedIn</span>
                <span className="contact-channel-handle">
                  {profile.contact.linkedinLabel}
                </span>
              </div>
              <MdArrowOutward aria-hidden="true" />
            </a>

            <div className="contact-identity-summary">
              <h3>{profile.fullName}</h3>
              <p>{profile.title}</p>
              <p className="contact-edu-line">
                {profile.education.institution} &middot;{" "}
                {profile.education.expectedGraduation}
              </p>
              <Link to="/projects" className="ui-link contact-projects-link">
                <span>View Selected Projects</span>
                <MdArrowOutward aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
