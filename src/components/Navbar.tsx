import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { MdClose, MdMenu } from "react-icons/md";
import HoverLinks from "./HoverLinks";
import { heroContent } from "../data/hero";
import { navContact, navItems } from "../data/navigation";
import {
  bindDelegated,
  bindEscapeKey,
  bindOutsidePointerDown,
  focusElementSafely,
  observeWindowScroll,
  setAttributes,
} from "../lib/jquery";
import "./styles/Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();
  const navContainerRef = useRef<HTMLDivElement | null>(null);
  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);

  // Close mobile menu whenever route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  // jQuery scroll observation & viewport resize handling
  useEffect(() => {
    const cleanupScroll = observeWindowScroll(
      "navbar-scroll",
      ({ isScrolled: scrolled }) => {
        setIsScrolled(scrolled);
      },
      24
    );

    const onResize = () => {
      if (window.innerWidth >= 960) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("resize", onResize);
    return () => {
      cleanupScroll();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // jQuery delegated hover/focus attribute enhancement on navigation links
  useEffect(() => {
    const root = navContainerRef.current;
    if (!root) return;

    const cleanupEnter = bindDelegated(
      root,
      "mouseenter focusin",
      ".nav-link, .mobile-nav-link",
      "navbar-enter",
      (_event, target) => {
        setAttributes(target, { "data-hover": "true" });
      }
    );

    const cleanupLeave = bindDelegated(
      root,
      "mouseleave focusout",
      ".nav-link, .mobile-nav-link",
      "navbar-leave",
      (_event, target) => {
        setAttributes(target, { "data-hover": null });
      }
    );

    return () => {
      cleanupEnter();
      cleanupLeave();
    };
  }, []);

  // jQuery outside-click and Escape handling for mobile navigation drawer
  useEffect(() => {
    if (!isMenuOpen) return;

    const cleanupOutside = bindOutsidePointerDown(
      navContainerRef.current,
      "navbar-outside",
      () => setIsMenuOpen(false)
    );

    const cleanupEscape = bindEscapeKey("navbar-escape", () => {
      setIsMenuOpen(false);
      focusElementSafely(toggleBtnRef.current);
    });

    return () => {
      cleanupOutside();
      cleanupEscape();
    };
  }, [isMenuOpen]);

  const activeNavItem =
    navItems.find((item) =>
      item.end
        ? location.pathname === item.to
        : location.pathname.startsWith(item.to)
    ) ?? navItems[0];

  return (
    <>
      <div className="nav-shell" ref={navContainerRef}>
        <header
          className={`header${isScrolled ? " header-scrolled" : ""}`}
          aria-label="Primary navigation"
        >
          <Link
            to="/"
            className="navbar-title"
            data-cursor="disable"
            onClick={() => setIsMenuOpen(false)}
          >
            <span className="navbar-brand-dot" aria-hidden="true" />
            <span>{heroContent.brand}</span>
          </Link>

          <nav className="navbar-desktop" aria-label="Section navigation">
            <ul>
              {navItems.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.to}
                    end={item.end}
                    className={({ isActive }) =>
                      `nav-link${isActive ? " is-active" : ""}`
                    }
                  >
                    <HoverLinks text={item.label} />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar-right">
            <a
              href={`mailto:${navContact.email}`}
              className="navbar-connect"
              data-cursor="disable"
            >
              {navContact.email}
            </a>

            <span className="navbar-mobile-current" aria-hidden="true">
              {activeNavItem.index} // {activeNavItem.label}
            </span>

            <button
              ref={toggleBtnRef}
              type="button"
              className="navbar-toggle"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={
                isMenuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              {isMenuOpen ? (
                <MdClose aria-hidden="true" />
              ) : (
                <MdMenu aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <nav
          id="mobile-nav-drawer"
          className={`mobile-nav-drawer${isMenuOpen ? " is-open" : ""}`}
          aria-label="Mobile navigation"
          aria-hidden={!isMenuOpen}
        >
          <ul className="mobile-nav-list">
            {navItems.map((item) => (
              <li key={`mobile-${item.id}`}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setIsMenuOpen(false)}
                  className={({ isActive }) =>
                    `mobile-nav-link${isActive ? " is-active" : ""}`
                  }
                  tabIndex={isMenuOpen ? 0 : -1}
                >
                  <span className="mobile-nav-index">{item.index}</span>
                  <span className="mobile-nav-label">{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${navContact.email}`}
            className="mobile-nav-email"
            tabIndex={isMenuOpen ? 0 : -1}
          >
            {navContact.email}
          </a>
        </nav>
      </div>

      <div className="landing-circle1" />
      <div className="landing-circle2" />
      <div className="nav-fade" />
    </>
  );
};

export default Navbar;
