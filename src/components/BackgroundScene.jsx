import React from 'react';

const SPARKLES = [
  { top: '12%', left: '14%', size: 6, delay: '0s', duration: '7s' },
  { top: '22%', left: '82%', size: 8, delay: '1.2s', duration: '8.5s' },
  { top: '38%', left: '26%', size: 5, delay: '2.4s', duration: '6.5s' },
  { top: '46%', left: '72%', size: 7, delay: '0.8s', duration: '9s' },
  { top: '65%', left: '18%', size: 7, delay: '1.8s', duration: '7.5s' },
  { top: '74%', left: '86%', size: 5, delay: '3s', duration: '8s' },
  { top: '84%', left: '48%', size: 6, delay: '0.4s', duration: '7.2s' },
  { top: '18%', left: '54%', size: 4, delay: '2.1s', duration: '6.8s' },
];

const BackgroundScene = () => {
  return (
    <div className="beige-ambient-scene" aria-hidden="true">
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      {SPARKLES.map((s, idx) => (
        <span
          key={idx}
          className="ambient-sparkle"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}

      <style>{`
        .beige-ambient-scene {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .ambient-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.45;
        }

        .ambient-orb-1 {
          width: 460px;
          height: 460px;
          top: -120px;
          right: -80px;
          background: radial-gradient(circle, rgba(212, 175, 106, 0.38) 0%, transparent 70%);
        }

        .ambient-orb-2 {
          width: 520px;
          height: 520px;
          bottom: -160px;
          left: -100px;
          background: radial-gradient(circle, rgba(186, 145, 85, 0.25) 0%, transparent 70%);
        }

        .ambient-sparkle {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(184, 138, 58, 0.65) 0%, rgba(184, 138, 58, 0) 72%);
          animation-name: float-sparkle;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          opacity: 0.35;
        }

        @keyframes float-sparkle {
          0%, 100% {
            transform: translateY(0px) scale(1);
            opacity: 0.25;
          }
          50% {
            transform: translateY(-16px) scale(1.35);
            opacity: 0.65;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ambient-sparkle {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default BackgroundScene;
