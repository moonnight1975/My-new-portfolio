import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion as Motion, AnimatePresence } from 'framer-motion';

const MiniGameModal = lazy(() => import('./MiniGameModal'));

const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certificates', to: '/certificates' },
  { label: 'About', to: '/about' },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hoveredPath, setHoveredPath] = useState(null);
  const [isGameOpen, setIsGameOpen] = useState(false);
  const brandClickCountRef = useRef(0);
  const brandClickTimerRef = useRef(null);
  const location = useLocation();

  const handleMenuClose = () => setIsMenuOpen(false);

  const handleBrandClick = (e) => {
    brandClickCountRef.current += 1;
    if (brandClickTimerRef.current) {
      window.clearTimeout(brandClickTimerRef.current);
    }

    if (brandClickCountRef.current >= 3) {
      e.preventDefault();
      brandClickCountRef.current = 0;
      setIsGameOpen(true);
      return;
    }

    brandClickTimerRef.current = window.setTimeout(() => {
      brandClickCountRef.current = 0;
    }, 1200);
  };

  useEffect(() => {
    let rafId = 0;

    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [location.pathname]);

  const activeOrHoveredPath = hoveredPath ?? location.pathname;

  return (
    <nav
      className={`nav-wrapper ${isScrolled ? 'is-scrolled' : ''}`}
      aria-label="Primary"
    >
      <div className="nav-shell glass-nav">
        <div className="glass-nav-highlight" />

        {/* Interactive Scroll Progress Line */}
        <div
          className="nav-scroll-progress"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />

        <Motion.div
          whileHover={{ scale: 1.05, y: -1 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          style={{ position: 'relative', zIndex: 2 }}
        >
          <Link
            to="/"
            aria-label="Litto.dev home"
            className="nav-brand"
            onClick={handleBrandClick}
          >
            Litto.dev
          </Link>
        </Motion.div>

        <ul
          className="nav-links-desktop"
          onMouseLeave={() => setHoveredPath(null)}
        >
          {navLinks.map(({ label, to }) => {
            const isHighlighted =
              to === '/'
                ? activeOrHoveredPath === '/'
                : activeOrHoveredPath.startsWith(to);

            return (
              <li
                key={label}
                className="nav-link-item"
                onMouseEnter={() => setHoveredPath(to)}
              >
                <NavLink
                  to={to}
                  end={to === '/'}
                  className={({ isActive }) =>
                    `velorah-nav-link${isActive ? ' is-active' : ''}`
                  }
                >
                  {isHighlighted && (
                    <Motion.span
                      layoutId="nav-sliding-pill"
                      className="nav-sliding-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="nav-link-label">{label}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>

        <div className="nav-resume-wrapper">
          <Motion.a
            href="/resume.pdf"
            target="_blank"
            rel="noreferrer"
            className="nav-resume-btn"
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          >
            <span>View Resume</span>
            <span className="resume-arrow" aria-hidden="true">↗</span>
          </Motion.a>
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

      <AnimatePresence>
        {isMenuOpen && (
          <Motion.div
            id="mobile-nav-panel"
            className="nav-mobile-panel is-open"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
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
          </Motion.div>
        )}
      </AnimatePresence>

      {isGameOpen && (
        <Suspense fallback={null}>
          <MiniGameModal onClose={() => setIsGameOpen(false)} />
        </Suspense>
      )}

      <style>{`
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

        .glass-nav {
          position: relative;
          width: 100%;
          box-sizing: border-box;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.7rem 1.2rem 0.7rem 1.5rem;
          border-radius: 30px;
          overflow: hidden;
          background: linear-gradient(
            180deg,
            rgba(255, 252, 246, 0.82) 0%,
            rgba(247, 241, 231, 0.75) 100%
          );
          backdrop-filter: blur(22px) saturate(1.15);
          -webkit-backdrop-filter: blur(22px) saturate(1.15);
          border: 1px solid rgba(140, 112, 74, 0.2);
          box-shadow:
            0 10px 30px rgba(46, 36, 24, 0.07),
            0 2px 8px rgba(46, 36, 24, 0.04);
          transition: background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease;
        }

        .is-scrolled .glass-nav {
          background: linear-gradient(
            180deg,
            rgba(255, 252, 246, 0.94) 0%,
            rgba(245, 238, 226, 0.9) 100%
          );
          box-shadow:
            0 14px 36px rgba(46, 36, 24, 0.1),
            0 4px 12px rgba(46, 36, 24, 0.05);
        }

        .glass-nav-highlight {
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.85);
          z-index: 0;
        }

        .nav-scroll-progress {
          position: absolute;
          left: 24px;
          right: 24px;
          bottom: 0;
          height: 2px;
          background: linear-gradient(90deg, #a67c37, #d4af6a, #8c6424);
          transform-origin: left center;
          transition: transform 0.1s linear;
          opacity: 0.75;
          pointer-events: none;
          z-index: 2;
        }

        .nav-brand {
          font-family: var(--font-cursive);
          font-size: 1.95rem;
          color: #241f1b;
          text-decoration: none;
          line-height: 1;
          position: relative;
          z-index: 1;
          padding-right: 0.25rem;
          display: inline-block;
          transition: color 0.25s ease;
        }

        .nav-brand:hover {
          color: #9a6f29;
        }

        .nav-links-desktop {
          display: flex;
          gap: 0.2rem;
          list-style: none;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .nav-link-item {
          position: relative;
        }

        .velorah-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          font-size: 0.86rem;
          font-weight: 500;
          text-decoration: none;
          color: #6b6156;
          padding: 0.5rem 1.05rem;
          border-radius: 9999px;
          transition: color 0.25s ease;
        }

        .velorah-nav-link:hover,
        .velorah-nav-link.is-active {
          color: #241f1b;
        }

        .nav-sliding-pill {
          position: absolute;
          inset: 0;
          border-radius: 9999px;
          background: rgba(166, 124, 55, 0.14);
          border: 1px solid rgba(166, 124, 55, 0.28);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65);
          z-index: 0;
        }

        .nav-link-label {
          position: relative;
          z-index: 1;
        }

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
          gap: 0.35rem;
          border-radius: 9999px;
          padding: 0.52rem 1.25rem;
          font-size: 0.85rem;
          font-weight: 500;
          color: #fffcf6;
          text-decoration: none;
          background: #241f1b;
          border: 1px solid #241f1b;
          transition: background 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
          box-shadow: 0 4px 12px rgba(36, 31, 27, 0.12);
          position: relative;
          overflow: hidden;
        }

        .nav-resume-btn:hover {
          background: #a67c37;
          border-color: #a67c37;
          box-shadow: 0 8px 20px rgba(166, 124, 55, 0.28);
        }

        .resume-arrow {
          display: inline-block;
          transition: transform 0.25s ease;
        }

        .nav-resume-btn:hover .resume-arrow {
          transform: translate(2px, -2px);
        }

        .nav-menu-toggle {
          display: none;
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          align-items: center;
          justify-content: center;
          gap: 4px;
          background: rgba(166, 124, 55, 0.08);
          border: 1px solid rgba(140, 112, 74, 0.2);
          cursor: pointer;
          flex-direction: column;
          position: relative;
          z-index: 1;
          transition: background 0.3s ease;
        }

        .nav-menu-toggle:hover {
          background: rgba(166, 124, 55, 0.16);
        }

        .nav-menu-toggle span {
          width: 1.2rem;
          height: 1.5px;
          background: #241f1b;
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
          .glass-nav {
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
          }

          .nav-links-desktop,
          .nav-resume-wrapper {
            display: none;
          }

          .nav-menu-toggle {
            display: flex;
          }

          .nav-mobile-panel {
            display: block;
          }

          .nav-mobile-panel-inner {
            overflow: hidden;
            background: rgba(252, 248, 240, 0.96);
            backdrop-filter: blur(24px) saturate(1.15);
            -webkit-backdrop-filter: blur(24px) saturate(1.15);
            border: 1px solid rgba(140, 112, 74, 0.22);
            border-radius: 24px;
            padding: 0.5rem;
            box-shadow: 0 16px 40px rgba(46, 36, 24, 0.12);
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
            color: #6b6156;
            font-size: 0.95rem;
            font-weight: 500;
            background: transparent;
            transition: all 0.2s ease;
          }

          .nav-mobile-link.is-active,
          .nav-mobile-link:hover,
          .nav-mobile-contact:hover {
            color: #241f1b;
            background: rgba(166, 124, 55, 0.12);
          }

          .nav-mobile-contact {
            text-align: center;
            color: #241f1b;
            border: 1px solid rgba(140, 112, 74, 0.22);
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
