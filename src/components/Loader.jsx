import React, { useEffect, useState } from 'react';

const POP_BOXES = [
  { top: '26%', left: '22%', size: 16, delay: '0.05s', duration: '0.85s', tone: 'gold' },
  { top: '20%', left: '38%', size: 12, delay: '0.28s', duration: '0.78s', tone: 'cream' },
  { top: '22%', left: '62%', size: 18, delay: '0.15s', duration: '0.92s', tone: 'outline' },
  { top: '28%', left: '76%', size: 14, delay: '0.42s', duration: '0.8s', tone: 'gold' },
  { top: '44%', left: '16%', size: 20, delay: '0.35s', duration: '0.95s', tone: 'outline' },
  { top: '48%', left: '82%', size: 16, delay: '0.18s', duration: '0.88s', tone: 'cream' },
  { top: '66%', left: '24%', size: 14, delay: '0.52s', duration: '0.82s', tone: 'cream' },
  { top: '68%', left: '44%', size: 12, delay: '0.22s', duration: '0.76s', tone: 'gold' },
  { top: '64%', left: '60%', size: 18, delay: '0.6s', duration: '0.9s', tone: 'outline' },
  { top: '62%', left: '75%', size: 14, delay: '0.32s', duration: '0.84s', tone: 'gold' },
];

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = prefersReducedMotion ? 300 : 1150;
    const startTime = performance.now();
    let rafId;
    let exitTimer;
    let completeTimer;

    const tick = (now) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / duration);
      // Smooth ease-in-out curve for organic loading feel
      const eased = raw < 0.5
        ? 2 * raw * raw
        : 1 - Math.pow(-2 * raw + 2, 2) / 2;

      const pct = Math.round(eased * 100);
      setProgress(pct);

      if (raw < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        exitTimer = window.setTimeout(() => {
          setExiting(true);
          completeTimer = window.setTimeout(() => {
            onComplete();
          }, prefersReducedMotion ? 200 : 580);
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (exitTimer) clearTimeout(exitTimer);
      if (completeTimer) clearTimeout(completeTimer);
    };
  }, [onComplete]);

  // Progressive reveal percentage for the cursive stroke layers
  const revealPct = Math.min(100, progress * 1.06);
  const goldLeadPct = Math.min(100, progress * 1.18);

  return (
    <div className={`spylt-loader ${exiting ? 'is-exiting' : ''}`} aria-label="Loading portfolio">
      {/* Small Pop & Disappear Boxes */}
      <div className="spylt-pop-boxes" aria-hidden="true">
        {POP_BOXES.map((box, idx) => (
          <span
            key={idx}
            className={`spylt-pop-box spylt-pop-box--${box.tone}`}
            style={{
              top: box.top,
              left: box.left,
              width: `${box.size}px`,
              height: `${box.size}px`,
              animationDelay: box.delay,
              animationDuration: box.duration,
            }}
          />
        ))}
      </div>

      {/* Centerpiece Cursive Wordmark */}
      <div className="spylt-center">
        <div className="spylt-wordmark-wrap">
          {/* Ghost / subtle guide */}
          <span className="spylt-wordmark spylt-wordmark-ghost" aria-hidden="true">
            Litto.dev
          </span>

          {/* Warm caramel/gold leading stroke layer */}
          <span
            className="spylt-wordmark spylt-wordmark-gold"
            aria-hidden="true"
            style={{
              clipPath: `inset(0 ${100 - goldLeadPct}% 0 0)`,
            }}
          >
            Litto.dev
          </span>

          {/* Crisp cream foreground layer */}
          <h1
            className="spylt-wordmark spylt-wordmark-cream"
            style={{
              clipPath: `inset(0 ${100 - revealPct}% 0 0)`,
            }}
          >
            Litto.dev
          </h1>
        </div>
      </div>

      {/* Bottom Band with Percentage & Progress Bar */}
      <div className="spylt-bottom-band">
        <div className="spylt-counter">
          {progress} <span className="spylt-pct-sign">%</span>
        </div>
        <div className="spylt-bar-track">
          <div
            className="spylt-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <style>{`
        .spylt-loader {
          position: fixed;
          inset: 0;
          background: #3f2518;
          z-index: 99999;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          overflow: hidden;
          transform: translateY(0);
          transition: transform 0.75s cubic-bezier(0.76, 0, 0.24, 1);
          will-change: transform;
        }

        .spylt-loader.is-exiting {
          transform: translateY(-100%);
          pointer-events: none;
        }

        .spylt-pop-boxes {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }

        .spylt-pop-box {
          position: absolute;
          border-radius: 5px;
          opacity: 0;
          animation-name: boxPopDisappear;
          animation-timing-function: cubic-bezier(0.34, 1.56, 0.64, 1);
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }

        .spylt-pop-box--gold {
          background: #d99b43;
          box-shadow: 0 4px 14px rgba(217, 155, 67, 0.35);
        }

        .spylt-pop-box--cream {
          background: #f6ece0;
          box-shadow: 0 4px 14px rgba(246, 236, 224, 0.25);
        }

        .spylt-pop-box--outline {
          background: rgba(246, 236, 224, 0.08);
          border: 1.5px solid rgba(246, 236, 224, 0.55);
        }

        @keyframes boxPopDisappear {
          0% {
            opacity: 0;
            transform: scale(0) rotate(-14deg);
          }
          28% {
            opacity: 1;
            transform: scale(1.2) rotate(4deg);
          }
          50% {
            opacity: 1;
            transform: scale(1) rotate(0deg);
          }
          78% {
            opacity: 0.85;
            transform: scale(1.06) rotate(8deg);
          }
          100% {
            opacity: 0;
            transform: scale(0) rotate(18deg);
          }
        }

        .spylt-center {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          padding: 2rem;
        }

        .spylt-wordmark-wrap {
          position: relative;
          display: inline-block;
          transform: rotate(-4deg);
          user-select: none;
        }

        .spylt-wordmark {
          font-family: var(--font-cursive);
          font-size: clamp(4.2rem, 12vw, 8.5rem);
          font-weight: 400;
          line-height: 1.15;
          letter-spacing: 0.01em;
          margin: 0;
          padding: 0.15em 0.25em;
          display: block;
          white-space: nowrap;
        }

        .spylt-wordmark-ghost {
          color: rgba(246, 236, 224, 0.05);
        }

        .spylt-wordmark-gold {
          position: absolute;
          inset: 0;
          color: #d99b43;
          pointer-events: none;
        }

        .spylt-wordmark-cream {
          position: absolute;
          inset: 0;
          color: #f6ece0;
        }

        /* Bottom band matching the reference video */
        .spylt-bottom-band {
          width: 100%;
          background: rgba(255, 255, 255, 0.04);
          padding: 2.25rem 1.5rem 2.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.65rem;
        }

        .spylt-counter {
          font-family: var(--font-display);
          font-size: clamp(1.75rem, 3.5vw, 2.35rem);
          font-weight: 600;
          color: #f6ece0;
          letter-spacing: 0.04em;
          font-variant-numeric: tabular-nums;
          line-height: 1;
        }

        .spylt-pct-sign {
          font-size: 0.9em;
          opacity: 0.92;
        }

        .spylt-bar-track {
          width: min(200px, 55vw);
          height: 3px;
          border-radius: 9999px;
          background: rgba(246, 236, 224, 0.22);
          overflow: hidden;
        }

        .spylt-bar-fill {
          height: 100%;
          background: #f6ece0;
          border-radius: 9999px;
          transition: width 0.04s linear;
        }

        @media (prefers-reduced-motion: reduce) {
          .spylt-loader {
            transition: opacity 0.35s ease;
          }
          .spylt-loader.is-exiting {
            transform: none;
            opacity: 0;
          }
          .spylt-pop-box {
            animation: none;
            display: none;
          }
        }
      `}</style>
    </div>
  );
};

export default Loader;
