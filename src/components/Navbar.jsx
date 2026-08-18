import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Lab', to: '/lab' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'About', to: '/about' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleMenuClose = () => setIsMenuOpen(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`nav-wrapper ${isScrolled ? 'is-scrolled' : ''}`}
      aria-label="Primary"
    >
      <div className="nav-shell glass-nav">
        <div className="glass-nav-highlight"></div>
        <Link
          to="/"
          aria-label="Litto.dev home"
          className="nav-brand"
        >
          Litto.dev
        </Link>

        <ul className="nav-links-desktop">
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `velorah-nav-link${isActive ? ' is-active' : ''}`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="nav-resume-wrapper">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-resume-btn"
          >
            View Resume ↗
          </a>
        </div>

        <button
          type="button"
          className={`nav-menu-toggle ${isMenuOpen ? 'is-open' : ''}`}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsMenuOpen(open => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-nav-panel"
        className={`nav-mobile-panel ${isMenuOpen ? 'is-open' : ''}`}
      >
        <div className="nav-mobile-panel-inner">
          <ul className="nav-mobile-list">
            {navLinks.map(({ label, to }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `nav-mobile-link${isActive ? ' is-active' : ''}`
                  }
                  onClick={handleMenuClose}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-mobile-contact"
            onClick={handleMenuClose}
          >
            View Resume ↗
          </a>
        </div>
      </div>

      <style>{`
        /* Custom animation to preserve translateX */
        @keyframes nav-fade-rise {
          from {
            opacity: 0;
            transform: translate(-50%, 24px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }

        /* Wrapper to center the floating nav */
        .nav-wrapper {
          position: fixed;
          top: 22px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 1000;
          width: min(1100px, calc(100vw - 48px));
          transition: top 0.4s ease;
          font-family: var(--font-body);
          opacity: 0;
          box-sizing: border-box;
        }

        body.is-loaded .nav-wrapper {
          animation: nav-fade-rise 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.45s both;
        }

        .is-scrolled {
          top: 14px;
        }

        /* The Liquid Glass Container */
        .glass-nav {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1.25rem 0.75rem 1.5rem;
          border-radius: 30px;
          
          /* Very subtle tint */
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.05) 0%,
            rgba(10, 20, 40, 0.15) 100%
          );
          
          /* Strong blur for refraction */
          backdrop-filter: blur(24px) saturate(1.2);
          -webkit-backdrop-filter: blur(24px) saturate(1.2);
          
          /* Thin border with varied opacity */
          border: 1px solid rgba(255, 255, 255, 0.12);
          border-bottom-color: rgba(255, 255, 255, 0.05);
          
          /* Soft, expansive shadow for floating effect */
          box-shadow: 
            0 12px 32px rgba(0, 0, 0, 0.25),
            0 2px 8px rgba(0, 0, 0, 0.1);
            
          transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease;
        }

        .is-scrolled .glass-nav {
          background: linear-gradient(
            180deg,
            rgba(10, 20, 30, 0.25) 0%,
            rgba(5, 10, 15, 0.4) 100%
          );
          backdrop-filter: blur(32px) saturate(1.1);
          -webkit-backdrop-filter: blur(32px) saturate(1.1);
          box-shadow: 
            0 16px 40px rgba(0, 0, 0, 0.4),
            0 4px 12px rgba(0, 0, 0, 0.2);
        }

        /* Internal Highlight */
        .glass-nav-highlight {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.25);
          z-index: 0;
        }

        /* Brand */
        .nav-brand {
          font-family: 'Instrument Serif', serif;
          font-size: 1.5rem;
          letter-spacing: -0.01em;
          color: #fff;
          text-decoration: none;
          line-height: 1;
          position: relative;
          z-index: 1;
        }

        /* Desktop Links */
        .nav-links-desktop {
          display: flex;
          gap: 0.25rem;
          list-style: none;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .velorah-nav-link {
          font-size: 0.85rem;
          font-weight: 500;
          text-decoration: none;
          color: rgba(255, 255, 255, 0.75);
          padding: 0.45rem 1rem;
          border-radius: 9999px;
          transition: all 0.3s ease;
          position: relative;
        }

        .velorah-nav-link:hover {
          color: #fff;
          transform: translateY(-1px);
        }

        .velorah-nav-link.is-active {
          color: #fff;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);
        }

        /* Actions */
        .nav-resume-wrapper {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          position: relative;
          z-index: 1;
        }

        .nav-resume-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          border-radius: 9999px;
          padding: 0.5rem 1.25rem;
          font-size: 0.85rem;
          font-weight: 500;
          color: #fff;
          text-decoration: none;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.15);
          transition: all 0.3s ease;
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }

        .nav-resume-btn:hover {
          background: rgba(255, 255, 255, 0.12);
          border-color: rgba(255, 255, 255, 0.25);
          transform: translateY(-1px);
        }

        /* Mobile Toggle */
        .nav-menu-toggle {
          display: none;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          flex-direction: column;
          position: relative;
          z-index: 1;
          transition: background 0.3s ease;
        }

        .nav-menu-toggle:hover {
          background: rgba(255, 255, 255, 0.1);
        }

        .nav-menu-toggle span {
          width: 1.2rem;
          height: 1.5px;
          background: #fff;
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .nav-menu-toggle.is-open span:nth-child(1) {
          transform: translateY(5.5px) rotate(45deg);
        }

        .nav-menu-toggle.is-open span:nth-child(2) {
          opacity: 0;
        }

        .nav-menu-toggle.is-open span:nth-child(3) {
          transform: translateY(-5.5px) rotate(-45deg);
        }

        /* Mobile Panel */
        .nav-mobile-panel {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          display: none;
        }

        @media (max-width: 1024px) {
          .nav-wrapper {
            width: calc(100vw - 40px);
          }
        }

        @media (max-width: 900px) {
          .nav-links-desktop,
          .nav-resume-wrapper {
            display: none;
          }

          .nav-menu-toggle {
            display: flex;
          }

          .nav-mobile-panel {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.3s ease, opacity 0.3s ease;
            opacity: 0;
            pointer-events: none;
          }

          .nav-mobile-panel.is-open {
            grid-template-rows: 1fr;
            opacity: 1;
            pointer-events: auto;
          }

          .nav-mobile-panel-inner {
            overflow: hidden;
            background: linear-gradient(
              180deg,
              rgba(10, 20, 30, 0.6) 0%,
              rgba(5, 10, 15, 0.8) 100%
            );
            backdrop-filter: blur(24px) saturate(1.2);
            -webkit-backdrop-filter: blur(24px) saturate(1.2);
            border: 1px solid rgba(255, 255, 255, 0.1);
            border-radius: 24px;
            padding: 0.5rem;
            box-shadow: 0 16px 40px rgba(0, 0, 0, 0.3);
          }

          .nav-mobile-list {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            padding: 0;
            margin: 0 0 0.5rem 0;
          }

          .nav-mobile-link,
          .nav-mobile-contact {
            display: block;
            width: 100%;
            padding: 1rem 1.25rem;
            border-radius: 16px;
            text-decoration: none;
            color: rgba(255, 255, 255, 0.75);
            font-size: 0.95rem;
            font-weight: 500;
            background: transparent;
            transition: all 0.2s ease;
          }

          .nav-mobile-link.is-active,
          .nav-mobile-link:hover,
          .nav-mobile-contact:hover {
            color: #fff;
            background: rgba(255, 255, 255, 0.08);
          }

          .nav-mobile-contact {
            text-align: center;
            border: 1px solid rgba(255, 255, 255, 0.1);
          }
        }

        @media (max-width: 768px) {
          .nav-wrapper {
            width: calc(100vw - 28px);
          }
        }

      `}</style>
    </nav>
  );
};

export default Navbar;
