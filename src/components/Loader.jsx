import React, { useEffect, useState } from 'react';

const Loader = ({ onComplete }) => {
  const [phase, setPhase] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [statusText, setStatusText] = useState('Initializing...');

  const messages = [
    'Initializing...',
    'Opening the lab...',
    'Gathering projects...',
    'Waking the systems...',
    'Ready.'
  ];

  useEffect(() => {
    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const baseDelay = prefersReducedMotion ? 150 : 350;

    const sequence = async () => {
      // Phase 0: Logo appears (Initial state)
      setPhase(0);
      setStatusText(messages[0]);
      await new Promise(r => setTimeout(r, baseDelay));

      // Phase 1: Opening the lab (Stars appear)
      setPhase(1);
      setStatusText(messages[1]);
      await new Promise(r => setTimeout(r, baseDelay));

      // Phase 2: Gathering projects (Book silhouettes)
      setPhase(2);
      setStatusText(messages[2]);
      await new Promise(r => setTimeout(r, baseDelay));

      // Phase 3: Waking systems (Light sweep)
      setPhase(3);
      setStatusText(messages[3]);
      await new Promise(r => setTimeout(r, baseDelay));

      // Phase 4: Ready
      setPhase(4);
      setStatusText(messages[4]);
      await new Promise(r => setTimeout(r, 400));

      // Exit transition
      setExiting(true);
      
      // Wait for exit animation to finish before unmounting
      await new Promise(r => setTimeout(r, prefersReducedMotion ? 300 : 700));
      onComplete();
    };

    sequence();
  }, [onComplete]);

  return (
    <div className={`loader-container ${exiting ? 'is-exiting' : ''}`}>
      
      {/* Background Starfield */}
      <div className={`loader-stars ${phase >= 1 ? 'is-visible' : ''}`}></div>

      {/* Book Silhouettes */}
      <div className={`loader-books ${phase >= 2 ? 'is-visible' : ''}`}>
        <div className="book book-1"></div>
        <div className="book book-2"></div>
        <div className="book book-3"></div>
        <div className="book book-4"></div>
      </div>

      {/* Light Sweep */}
      <div className={`loader-light-sweep ${phase >= 3 ? 'is-sweeping' : ''}`}></div>

      {/* Main Content */}
      <div className="loader-content">
        <div className="loader-brand-wrapper">
           {/* Circular Ring Indicator */}
          <div className={`loader-ring ${phase === 4 ? 'is-complete' : ''}`}></div>
          <h1 className="loader-brand">Litto.dev</h1>
        </div>
        
        <div className="loader-title">OPENING THE LAB</div>

        {/* Liquid Glass Status */}
        <div className="loader-status-pill liquid-glass-pill">
          <span className="pulse-dot-small"></span>
          <span className="status-text">{statusText}</span>
        </div>
      </div>

      {/* Optional micro detail */}
      <div className="loader-micro-detail">
        LITTO.DEV<br/>BUILD 2026
      </div>

      <style>{`
        .loader-container {
          position: fixed;
          inset: 0;
          background: #020810;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .loader-container.is-exiting {
          opacity: 0;
          transform: scale(1.02);
          pointer-events: none;
        }

        .loader-container.is-exiting .loader-brand {
          text-shadow: 0 0 20px rgba(255,255,255,0.8);
          transform: scale(1.05);
        }

        .loader-container.is-exiting .loader-light-sweep {
          opacity: 1;
          background: radial-gradient(circle, rgba(79, 172, 254, 0.4) 0%, transparent 60%);
          width: 200%;
          height: 200%;
          top: -50%;
          left: -50%;
        }

        /* Stars */
        .loader-stars {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(1px 1px at 20px 30px, rgba(255,255,255,0.8), rgba(0,0,0,0)),
            radial-gradient(1px 1px at 40px 70px, rgba(255,255,255,0.6), rgba(0,0,0,0)),
            radial-gradient(1.5px 1.5px at 90px 40px, rgba(255,255,255,0.9), rgba(0,0,0,0)),
            radial-gradient(2px 2px at 160px 120px, rgba(255,255,255,0.4), rgba(0,0,0,0));
          background-size: 200px 200px;
          opacity: 0;
          transition: opacity 2s ease;
        }
        
        .loader-stars.is-visible {
          opacity: 0.4;
        }

        /* Books Silhouettes */
        .loader-books {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          height: 40vh;
          display: flex;
          justify-content: center;
          align-items: flex-end;
          gap: 1rem;
          opacity: 0;
          transition: opacity 1.5s ease;
          pointer-events: none;
          mask-image: linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%);
          -webkit-mask-image: linear-gradient(to top, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%);
        }

        .loader-books.is-visible {
          opacity: 0.15;
        }

        .book {
          background: linear-gradient(to top, rgba(79, 172, 254, 0.2), transparent);
          border-left: 1px solid rgba(255,255,255,0.05);
          border-top: 1px solid rgba(255,255,255,0.05);
          border-right: 1px solid rgba(255,255,255,0.02);
          border-top-left-radius: 4px;
          border-top-right-radius: 4px;
        }

        .book-1 { width: 40px; height: 120px; transform: rotate(-5deg); transform-origin: bottom right; }
        .book-2 { width: 50px; height: 160px; }
        .book-3 { width: 35px; height: 140px; }
        .book-4 { width: 60px; height: 150px; transform: rotate(3deg); transform-origin: bottom left; }

        /* Light Sweep */
        .loader-light-sweep {
          position: absolute;
          top: 0;
          bottom: 0;
          width: 1px;
          left: -10%;
          background: linear-gradient(to bottom, transparent, rgba(79, 172, 254, 0.8), transparent);
          box-shadow: 0 0 20px 5px rgba(79, 172, 254, 0.4);
          opacity: 0;
          pointer-events: none;
          transition: width 0.8s ease, height 0.8s ease, top 0.8s ease, left 0.8s ease, background 0.8s ease;
        }

        .loader-light-sweep.is-sweeping {
          animation: sweep 1.5s ease-in-out forwards;
        }

        @keyframes sweep {
          0% { left: -10%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { left: 110%; opacity: 0; }
        }

        /* Content */
        .loader-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          position: relative;
          z-index: 10;
        }

        .loader-brand-wrapper {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .loader-ring {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 1px solid rgba(79, 172, 254, 0.1);
          border-top-color: rgba(79, 172, 254, 0.8);
          animation: spin 3s linear infinite;
          opacity: 0.5;
          transition: border-color 0.5s ease, opacity 0.5s ease, box-shadow 0.5s ease;
        }

        .loader-ring.is-complete {
          border-color: rgba(79, 172, 254, 0.8);
          opacity: 1;
          box-shadow: 0 0 15px rgba(79, 172, 254, 0.3), inset 0 0 15px rgba(79, 172, 254, 0.3);
          animation-play-state: paused;
          transform: rotate(0deg);
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .loader-brand {
          font-family: 'Instrument Serif', serif;
          font-size: 2.5rem;
          color: #fff;
          margin: 0;
          letter-spacing: -0.02em;
          transition: text-shadow 0.5s ease, transform 0.5s ease;
        }

        .loader-title {
          font-size: 0.75rem;
          letter-spacing: 0.3em;
          color: rgba(255,255,255,0.5);
          margin-top: 1rem;
          margin-bottom: 3rem;
        }

        /* Liquid Glass Pill */
        .liquid-glass-pill {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 0.6rem 1.2rem;
          border-radius: 9999px;
          background: linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.15);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.1), 0 4px 12px rgba(0,0,0,0.2);
        }

        .pulse-dot-small {
          width: 6px;
          height: 6px;
          background: #4facfe;
          border-radius: 50%;
          box-shadow: 0 0 6px #4facfe;
        }

        .status-text {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.8);
          font-family: monospace;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        /* Micro detail */
        .loader-micro-detail {
          position: absolute;
          bottom: 1.5rem;
          right: 2rem;
          font-family: monospace;
          font-size: 0.65rem;
          color: rgba(255,255,255,0.2);
          text-align: right;
          letter-spacing: 0.1em;
          line-height: 1.4;
        }

        /* Reduced Motion */
        @media (prefers-reduced-motion: reduce) {
          .loader-container {
            transition: opacity 0.5s ease;
          }
          .loader-container.is-exiting {
            transform: none;
          }
          .loader-container.is-exiting .loader-brand {
            transform: none;
          }
          .loader-ring {
            animation: none;
            border-color: rgba(79, 172, 254, 0.4);
          }
          .loader-light-sweep {
            display: none;
          }
          .loader-stars, .loader-books {
            transition: none;
          }
        }

        @media (max-width: 768px) {
          .loader-brand {
            font-size: 2rem;
          }
          .loader-title {
            font-size: 0.65rem;
          }
          .liquid-glass-pill {
            padding: 0.5rem 1rem;
          }
          .status-text {
            font-size: 0.65rem;
          }
          .loader-books {
            height: 30vh;
          }
          .loader-micro-detail {
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
