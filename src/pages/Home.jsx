import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import MagneticButton from '../components/MagneticButton';
import Seo from '../components/Seo';

const BOTPRESS_CHAT_URL =
  'https://cdn.botpress.cloud/webchat/v3.7/shareable.html?configUrl=https://files.bpcontent.cloud/2027/01/01/16/20270101160856-771M7QGF.json';

const Home = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  return (
    <div
      style={{
        position: 'relative',
        minHeight: '100vh',
        overflow: 'hidden',
        background: '#f4efe6',
      }}
    >
      {/* Blossom Background Image */}
      <img
        src="/home-bg.jpg"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Soft Warm Beige Readability Veil */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 1,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 25%, rgba(250, 246, 238, 0.58) 0%, rgba(244, 239, 230, 0.78) 65%, rgba(235, 226, 211, 0.9) 100%)',
        }}
      />

      <Seo
        title="Litto.dev — Litto Biju Pappachan | Software Developer & AI/ML Builder"
        description="Portfolio of Litto Biju Pappachan — Computer Science Engineering student & Software Developer building full-stack systems, AI/ML applications, and immersive AR/VR experiences."
        path="/"
      />
      <div style={{ position: 'relative', zIndex: 10 }}>
        <Navbar />

        <section
          aria-label="Hero"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            paddingLeft: '1.5rem',
            paddingRight: '1.5rem',
            paddingTop: 'clamp(7rem, 16vh, 10.5rem)',
            paddingBottom: '7rem',
            position: 'relative',
          }}
        >
          <div className="hero-text-glow" aria-hidden="true"></div>

          {/* New Year 2027 Pill */}
          <div className="new-year-pill animate-fade-rise">
            <span className="new-year-star" aria-hidden="true">✦</span>
            <span className="new-year-cursive">Happy New Year</span>
            <span className="new-year-year">2027</span>
            <span className="new-year-divider" aria-hidden="true">·</span>
            <span className="new-year-note">New Chapter</span>
          </div>

          <h1
            className="animate-fade-rise"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 500,
              fontSize: 'clamp(3.2rem, 8.8vw, 6.8rem)',
              lineHeight: 0.98,
              letterSpacing: '-0.025em',
              maxWidth: '78rem',
              color: 'var(--text-main)',
              margin: 0,
              position: 'relative',
              zIndex: 2,
            }}
          >
            I build systems that turn{' '}
            <em className="hero-cursive-text">
              ideas
            </em>{' '}
            into{' '}
            <em className="hero-cursive-text">
              working reality.
            </em>
          </h1>

          <div
            className="animate-fade-rise-delay"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '1rem',
              marginTop: '2.25rem',
            }}
          >
            <p
              style={{
                color: 'var(--text-muted)',
                fontSize: 'clamp(1.05rem, 2.4vw, 1.2rem)',
                maxWidth: '44rem',
                lineHeight: 1.75,
                fontFamily: 'var(--font-body)',
                position: 'relative',
                zIndex: 2,
                fontWeight: 400,
                margin: 0,
              }}
            >
              Computer Science Engineering student building full-stack applications, intelligent systems, and immersive AR/VR experiences.
            </p>
            <p
              style={{
                color: '#9a6f29',
                fontSize: '0.92rem',
                fontFamily: 'var(--font-body)',
                letterSpacing: '0.08em',
                fontWeight: 500,
                margin: 0,
                position: 'relative',
                zIndex: 2,
                textTransform: 'uppercase',
              }}
            >
              AI/ML • Full Stack • Systems • AR/VR
            </p>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '1rem',
              marginTop: '2.5rem',
              position: 'relative',
              zIndex: 2,
            }}
            className="animate-fade-rise-delay-2"
          >
            <MagneticButton
              isRouterLink={true}
              link="/projects"
              label={<span>Explore Projects <span className="arrow-hover">→</span></span>}
              paddingX={28}
              paddingY={16}
              radius={9999}
              magnet={12}
              fill="#241f1b"
              sweepColor="#a67c37"
              textColor="#fffcf6"
              sweepTextColor="#fffcf6"
              borderOptions={{ color: 'rgba(36, 31, 27, 0.9)', width: 1 }}
              font={{
                fontFamily: 'var(--font-body)',
                fontWeight: 500,
                fontSize: '0.95rem',
                lineHeight: '1em',
              }}
              style={{
                boxShadow: '0 10px 24px rgba(36, 31, 27, 0.14)',
              }}
            />

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="hero-cta-secondary"
            >
              View Resume ↗
            </a>
          </div>
        </section>

        <section
          aria-label="Partnership Announcement"
          className="content-section"
          style={{ paddingBottom: '1rem' }}
        >
          <div className="section-container">
            <div className="announcement-card glass-card">
              <div className="announcement-content">
                <div className="status-indicator">
                  <span className="pulse-dot"></span> NEW ANNOUNCEMENT · 2027
                </div>
                <h2 className="announcement-title">
                  Happy to announce — started a{' '}
                  <em className="announcement-cursive">partnership firm</em>
                </h2>
                <p className="card-desc">
                  Building digital products, editorial websites, and AI automation solutions together at PLP Studios.
                </p>
              </div>
              <a
                href="https://plpstudios.vercel.app"
                target="_blank"
                rel="noreferrer"
                className="hero-cta-btn announcement-btn"
              >
                Visit PLP Studios <span className="arrow-hover">↗</span>
              </a>
            </div>
          </div>
        </section>

        <section aria-label="Currently Building" className="content-section">
          <div className="section-container">
            <div className="section-heading-row">
              <h2 className="section-title">Currently Building</h2>
              <span className="section-cursive-tag">Edition 2027</span>
            </div>
            <div className="featured-card glass-card">
              <div className="featured-card-content">
                <div className="status-indicator">
                  <span className="pulse-dot"></span> CURRENTLY BUILDING
                </div>
                <h3 className="card-title">AI Trust Score</h3>
                <p className="card-desc">
                  Making AI responses more trustworthy through automated evaluation, confidence analysis and fact-checking techniques.
                </p>
                <div className="card-meta">
                  Researching · Prototyping · 2027
                </div>
                <Link to="/projects" className="card-link">
                  View Project <span className="arrow-hover">→</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="What I Build" className="content-section">
          <div className="section-container">
            <div className="section-heading-row">
              <h2 className="section-title">What I Build</h2>
              <span className="section-cursive-tag">Craft & Systems</span>
            </div>
            <div className="three-column-grid">
              <div className="build-card">
                <div className="build-icon">01</div>
                <h3>Software</h3>
                <p>Full-stack applications, desktop tools and developer-focused systems.</p>
                <div className="tech-line">React · Next.js · Python · FastAPI</div>
              </div>
              <div className="build-card">
                <div className="build-icon">02</div>
                <h3>Intelligent Systems</h3>
                <p>AI, machine learning and computer-vision solutions focused on practical problems.</p>
                <div className="tech-line">Python · YOLO · Computer Vision · LLMs</div>
              </div>
              <div className="build-card">
                <div className="build-icon">03</div>
                <h3>Immersive Experiences</h3>
                <p>AR and VR applications that combine software with interactive environments.</p>
                <div className="tech-line">Unity · AR Foundation · XR</div>
              </div>
            </div>
          </div>
        </section>

        <footer className="home-footer">
          <div className="home-footer-brand">Litto.dev</div>
          <p className="home-footer-wish">
            Wishing you a creative &amp; inspiring New Year <span className="home-footer-year">2027</span> ✦
          </p>
          <p className="home-footer-copy">© 2027 Litto Biju Pappachan</p>
        </footer>
      </div>

      {/* Floating Botpress AI Assistant Widget (Home Page) */}
      <div className="home-bot-container">
        {isChatOpen && (
          <div className="home-bot-panel" role="dialog" aria-label="AI Assistant Chat">
            <div className="home-bot-header">
              <div className="home-bot-title-wrap">
                <span className="pulse-dot" />
                <span className="home-bot-title">Litto.dev Assistant</span>
              </div>
              <button
                type="button"
                className="home-bot-close"
                onClick={() => setIsChatOpen(false)}
                aria-label="Close chat"
              >
                ×
              </button>
            </div>
            <iframe
              src={BOTPRESS_CHAT_URL}
              title="Litto.dev AI Assistant"
              className="home-bot-iframe"
              allow="clipboard-write"
            />
          </div>
        )}

        <button
          type="button"
          className={`home-bot-toggle ${isChatOpen ? 'is-open' : ''}`}
          onClick={() => setIsChatOpen(open => !open)}
          aria-expanded={isChatOpen}
          aria-label={isChatOpen ? 'Close AI assistant' : 'Open AI assistant'}
        >
          <span className="bot-toggle-spark" aria-hidden="true">✦</span>
          <span>{isChatOpen ? 'Close Chat' : 'Ask AI'}</span>
        </button>
      </div>

      <style>{`
        .new-year-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.55rem;
          padding: 0.45rem 1.2rem;
          border-radius: 9999px;
          background: rgba(255, 252, 246, 0.78);
          border: 1px solid rgba(166, 124, 55, 0.32);
          box-shadow: 0 8px 24px rgba(46, 36, 24, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          margin-bottom: 2rem;
          position: relative;
          z-index: 2;
        }

        .new-year-star {
          color: #b68a3e;
          font-size: 0.85rem;
        }

        .new-year-cursive {
          font-family: var(--font-cursive-readable);
          font-size: 1.15rem;
          font-weight: 700;
          color: #8c6424;
          line-height: 1;
        }

        .new-year-year {
          font-family: var(--font-display);
          font-size: 0.95rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          color: #fffcf6;
          background: linear-gradient(135deg, #a67c37 0%, #c89d4e 100%);
          padding: 0.15rem 0.55rem;
          border-radius: 9999px;
          line-height: 1.2;
        }

        .new-year-divider {
          color: rgba(140, 112, 74, 0.45);
        }

        .new-year-note {
          font-size: 0.78rem;
          font-weight: 500;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #6b6156;
        }

        .hero-cursive-text {
          font-family: var(--font-cursive);
          font-style: normal;
          font-weight: 400;
          font-size: 1.12em;
          padding: 0 0.08em;
          background: linear-gradient(135deg, #8c6424 10%, #c49645 55%, #734f16 100%);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
          display: inline-block;
        }

        .hero-text-glow {
          position: absolute;
          width: 65%;
          height: 360px;
          background: radial-gradient(circle, rgba(212, 175, 106, 0.22) 0%, transparent 62%);
          filter: blur(45px);
          z-index: 1;
          pointer-events: none;
          top: 48%;
          left: 50%;
          transform: translate(-50%, -50%);
        }

        .section-heading-row {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          gap: 1rem;
          flex-wrap: wrap;
          margin-bottom: 1.75rem;
        }

        .section-heading-row .section-title {
          margin-bottom: 0;
        }

        .section-cursive-tag {
          font-family: var(--font-cursive-readable);
          font-size: 1.4rem;
          font-weight: 600;
          color: #a67c37;
        }

        .announcement-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          flex-wrap: wrap;
          border-left: 3px solid #a67c37;
        }

        .announcement-content {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          flex: 1 1 420px;
        }

        .announcement-title {
          font-family: var(--font-display);
          font-size: clamp(1.65rem, 3vw, 2.2rem);
          font-weight: 600;
          color: var(--text-main);
          line-height: 1.2;
          margin: 0;
        }

        .announcement-cursive {
          font-family: var(--font-cursive);
          font-style: normal;
          font-weight: 400;
          font-size: 1.2em;
          color: #9a6f29;
        }

        .announcement-btn {
          flex-shrink: 0;
        }

        .home-footer {
          text-align: center;
          padding: 4rem 1.5rem 3.5rem;
          margin-top: 2rem;
          border-top: 1px solid rgba(140, 112, 74, 0.16);
        }

        .home-footer-brand {
          font-family: var(--font-cursive);
          font-size: 2.2rem;
          color: var(--text-main);
          margin-bottom: 0.5rem;
        }

        .home-footer-wish {
          color: var(--text-muted);
          font-size: 0.95rem;
          margin-bottom: 0.4rem;
        }

        .home-footer-year {
          font-family: var(--font-cursive-readable);
          font-size: 1.15rem;
          font-weight: 700;
          color: #9a6f29;
        }

        .home-footer-copy {
          font-size: 0.8rem;
          color: #8b7e70;
          letter-spacing: 0.04em;
        }

        /* Botpress Floating Chat Widget */
        .home-bot-container {
          position: fixed;
          right: 1.5rem;
          bottom: 1.5rem;
          z-index: 1200;
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.85rem;
        }

        .home-bot-panel {
          width: min(390px, calc(100vw - 2rem));
          height: min(560px, 72vh);
          border-radius: 22px;
          overflow: hidden;
          background: #faf6ee;
          border: 1px solid rgba(140, 112, 74, 0.25);
          box-shadow: 0 24px 60px rgba(36, 31, 27, 0.22);
          display: flex;
          flex-direction: column;
          animation: fade-rise 0.28s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .home-bot-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.8rem 1.1rem;
          background: linear-gradient(180deg, #fffcf6 0%, #f4ede0 100%);
          border-bottom: 1px solid rgba(140, 112, 74, 0.16);
        }

        .home-bot-title-wrap {
          display: flex;
          align-items: center;
          gap: 0.55rem;
        }

        .home-bot-title {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-main);
        }

        .home-bot-close {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 1px solid rgba(140, 112, 74, 0.2);
          background: rgba(166, 124, 55, 0.1);
          color: var(--text-main);
          font-size: 1.2rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .home-bot-close:hover {
          background: rgba(166, 124, 55, 0.22);
        }

        .home-bot-iframe {
          width: 100%;
          flex: 1;
          border: none;
          background: #fff;
        }

        .home-bot-toggle {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.8rem 1.35rem;
          border-radius: 9999px;
          background: #241f1b;
          color: #fffcf6;
          border: 1px solid rgba(166, 124, 55, 0.45);
          font-family: var(--font-body);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          box-shadow: 0 12px 28px rgba(36, 31, 27, 0.2);
          transition: transform 0.25s ease, background 0.25s ease, box-shadow 0.25s ease;
        }

        .home-bot-toggle:hover {
          background: #a67c37;
          transform: translateY(-2px);
          box-shadow: 0 14px 32px rgba(166, 124, 55, 0.32);
        }

        .bot-toggle-spark {
          color: #d4af6a;
          font-size: 0.95rem;
        }

        .home-bot-toggle:hover .bot-toggle-spark {
          color: #fffcf6;
        }

        @media (max-width: 640px) {
          .home-bot-container {
            right: 1rem;
            bottom: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default Home;
