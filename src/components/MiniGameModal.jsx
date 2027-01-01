import React, { useEffect, useState, useRef } from 'react';

const GRID_SIZE = 12;
const ROUND_SECONDS = 20;
const BEST_SCORE_KEY = 'litto_spark_pop_best_2027';

const MiniGameModal = ({ onClose }) => {
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'playing' | 'finished'
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(ROUND_SECONDS);
  const [bestScore, setBestScore] = useState(() => {
    try {
      return Number(localStorage.getItem(BEST_SCORE_KEY) || 0);
    } catch {
      return 0;
    }
  });
  const [activeSlot, setActiveSlot] = useState(null); // { index, type: 'spark' | 'star' }
  const [popEffect, setPopEffect] = useState(null); // { index, points }
  const spawnTimerRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  useEffect(() => {
    if (gameState !== 'playing') return undefined;

    const countdown = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(countdown);
          setGameState('finished');
          setActiveSlot(null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => window.clearInterval(countdown);
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'playing') {
      if (spawnTimerRef.current) window.clearTimeout(spawnTimerRef.current);
      return undefined;
    }

    const spawnNext = () => {
      const nextIndex = Math.floor(Math.random() * GRID_SIZE);
      const isStar = Math.random() < 0.22;
      setActiveSlot({ index: nextIndex, type: isStar ? 'star' : 'spark' });

      const stayMs = isStar ? 850 : 1050;
      spawnTimerRef.current = window.setTimeout(() => {
        setActiveSlot((curr) => {
          if (curr && curr.index === nextIndex) {
            setCombo(0);
            return null;
          }
          return curr;
        });
        spawnNext();
      }, stayMs);
    };

    spawnNext();

    return () => {
      if (spawnTimerRef.current) window.clearTimeout(spawnTimerRef.current);
    };
  }, [gameState]);

  const startGame = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(ROUND_SECONDS);
    setPopEffect(null);
    setGameState('playing');
  };

  const handleTileClick = (index) => {
    if (gameState !== 'playing') return;

    if (activeSlot && activeSlot.index === index) {
      const base = activeSlot.type === 'star' ? 25 : 10;
      const nextCombo = combo + 1;
      const bonus = nextCombo >= 3 ? Math.min(20, (nextCombo - 2) * 5) : 0;
      const gained = base + bonus;

      const nextScore = score + gained;
      setScore(nextScore);
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        try {
          localStorage.setItem(BEST_SCORE_KEY, String(nextScore));
        } catch {
          // Ignore storage errors
        }
      }
      setCombo(nextCombo);
      setPopEffect({ index, points: gained });
      setActiveSlot(null);

      if (spawnTimerRef.current) window.clearTimeout(spawnTimerRef.current);
      spawnTimerRef.current = window.setTimeout(() => {
        const nextIndex = Math.floor(Math.random() * GRID_SIZE);
        const isStar = Math.random() < 0.22;
        setActiveSlot({ index: nextIndex, type: isStar ? 'star' : 'spark' });
      }, 140);
    } else {
      setCombo(0);
    }
  };

  return (
    <div className="minigame-backdrop" onClick={onClose}>
      <div
        className="minigame-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="2027 Spark Pop Mini Game"
      >
        <div className="minigame-header">
          <div>
            <div className="minigame-kicker">✦ SECRET EASTER EGG ✦</div>
            <h2 className="minigame-title">
              2027 <span className="minigame-cursive">Spark Pop</span>
            </h2>
          </div>
          <button
            type="button"
            className="minigame-close"
            onClick={onClose}
            aria-label="Close mini game"
          >
            ×
          </button>
        </div>

        <div className="minigame-stats">
          <div className="stat-pill">
            <span className="stat-label">Score</span>
            <span className="stat-val">{score}</span>
          </div>
          <div className="stat-pill">
            <span className="stat-label">Time</span>
            <span className="stat-val">{timeLeft}s</span>
          </div>
          <div className="stat-pill">
            <span className="stat-label">Combo</span>
            <span className="stat-val">{combo}x</span>
          </div>
          <div className="stat-pill">
            <span className="stat-label">Best</span>
            <span className="stat-val">{bestScore}</span>
          </div>
        </div>

        <div className="minigame-board">
          {Array.from({ length: GRID_SIZE }).map((_, idx) => {
            const isActive = activeSlot?.index === idx;
            const isStar = isActive && activeSlot.type === 'star';
            const showPop = popEffect?.index === idx;

            return (
              <button
                key={idx}
                type="button"
                className={`spark-tile ${isActive ? 'is-active' : ''} ${isStar ? 'is-star' : ''}`}
                onClick={() => handleTileClick(idx)}
                aria-label={`Tile ${idx + 1}`}
              >
                {isActive && (
                  <span className="spark-token">
                    {isStar ? '2027' : '✦'}
                  </span>
                )}
                {showPop && (
                  <span className="spark-float-pts">+{popEffect.points}</span>
                )}
              </button>
            );
          })}
        </div>

        <div className="minigame-footer">
          {gameState === 'idle' && (
            <button type="button" className="minigame-start-btn" onClick={startGame}>
              Start 20s Round ✦
            </button>
          )}
          {gameState === 'playing' && (
            <p className="minigame-hint">
              Tap the golden <strong>✦</strong> (+10) &amp; rare <strong>2027</strong> (+25) sparks!
            </p>
          )}
          {gameState === 'finished' && (
            <div className="minigame-done">
              <p className="minigame-result">
                Final Score: <strong>{score}</strong> {score >= bestScore && score > 0 ? '— New Best!' : ''}
              </p>
              <button type="button" className="minigame-start-btn" onClick={startGame}>
                Play Again ↻
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        .minigame-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(36, 31, 27, 0.72);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          z-index: 10002;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }

        .minigame-card {
          width: min(440px, 100%);
          background: linear-gradient(165deg, #fffcf6 0%, #f1eade 100%);
          border: 1px solid rgba(166, 124, 55, 0.35);
          border-radius: 26px;
          padding: 1.5rem;
          box-shadow: 0 28px 70px rgba(36, 31, 27, 0.28);
          color: #241f1b;
          animation: fade-rise 0.25s cubic-bezier(0.16, 1, 0.3, 1) both;
        }

        .minigame-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }

        .minigame-kicker {
          font-size: 0.68rem;
          letter-spacing: 0.2em;
          color: #9a6f29;
          font-weight: 600;
          margin-bottom: 0.2rem;
        }

        .minigame-title {
          font-family: var(--font-display);
          font-size: 1.85rem;
          font-weight: 600;
          margin: 0;
          line-height: 1.1;
        }

        .minigame-cursive {
          font-family: var(--font-cursive);
          font-weight: 400;
          font-size: 1.25em;
          color: #9a6f29;
        }

        .minigame-close {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid rgba(140, 112, 74, 0.25);
          background: rgba(166, 124, 55, 0.1);
          color: #241f1b;
          font-size: 1.35rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .minigame-close:hover {
          background: rgba(166, 124, 55, 0.24);
        }

        .minigame-stats {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .stat-pill {
          background: rgba(255, 252, 246, 0.85);
          border: 1px solid rgba(140, 112, 74, 0.18);
          border-radius: 12px;
          padding: 0.45rem 0.5rem;
          text-align: center;
        }

        .stat-label {
          display: block;
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: #7a6f63;
        }

        .stat-val {
          font-family: monospace;
          font-size: 1rem;
          font-weight: 700;
          color: #241f1b;
        }

        .minigame-board {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0.65rem;
          margin-bottom: 1.25rem;
        }

        .spark-tile {
          position: relative;
          aspect-ratio: 1 / 1;
          border-radius: 14px;
          border: 1px solid rgba(140, 112, 74, 0.2);
          background: rgba(235, 226, 211, 0.65);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: transform 0.12s ease, background 0.18s ease, border-color 0.18s ease;
          user-select: none;
        }

        .spark-tile:active {
          transform: scale(0.94);
        }

        .spark-tile.is-active {
          background: #3f2518;
          border-color: #d99b43;
          box-shadow: 0 8px 20px rgba(63, 37, 24, 0.22);
        }

        .spark-tile.is-star {
          background: linear-gradient(135deg, #a67c37, #d99b43);
          border-color: #fffcf6;
        }

        .spark-token {
          color: #f6ece0;
          font-size: 1.35rem;
          font-weight: 700;
          animation: sparkPopIn 0.18s cubic-bezier(0.34, 1.56, 0.64, 1) both;
        }

        .spark-tile.is-star .spark-token {
          font-family: var(--font-display);
          font-size: 1.05rem;
          letter-spacing: 0.04em;
        }

        @keyframes sparkPopIn {
          from {
            transform: scale(0.2);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .spark-float-pts {
          position: absolute;
          font-family: monospace;
          font-size: 0.85rem;
          font-weight: 700;
          color: #9a6f29;
          animation: ptsFloat 0.45s ease-out forwards;
          pointer-events: none;
        }

        @keyframes ptsFloat {
          from {
            opacity: 1;
            transform: translateY(0);
          }
          to {
            opacity: 0;
            transform: translateY(-18px);
          }
        }

        .minigame-footer {
          text-align: center;
        }

        .minigame-start-btn {
          border-radius: 9999px;
          padding: 0.75rem 1.75rem;
          font-size: 0.92rem;
          font-weight: 600;
          border: none;
          background: #241f1b;
          color: #fffcf6;
          cursor: pointer;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .minigame-start-btn:hover {
          background: #a67c37;
          transform: translateY(-1px);
        }

        .minigame-hint {
          font-size: 0.85rem;
          color: #6b6156;
          margin: 0;
        }

        .minigame-done {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .minigame-result {
          font-size: 0.95rem;
          color: #241f1b;
          margin: 0;
        }
      `}</style>
    </div>
  );
};

export default MiniGameModal;
