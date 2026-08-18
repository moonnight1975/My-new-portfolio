import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useMediaQuery, { ENHANCED_UI_QUERY } from '../hooks/useMediaQuery';
import Navbar from '../components/Navbar';
import { labExperiments } from '../data/lab';

gsap.registerPlugin(ScrollTrigger);

const Lab = () => {
    const cardsRef = useRef([]);
    const canUseDesktopEffects = useMediaQuery(ENHANCED_UI_QUERY);

    useEffect(() => {
        if (!canUseDesktopEffects) return;

        const context = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                gsap.fromTo(card,
                    { opacity: 0, y: 20 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'power2.out',
                        delay: i * 0.1,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                        }
                    }
                );
            });
        });

        return () => context.revert();
    }, [canUseDesktopEffects]);

    return (
        <div className="page-wrapper" style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            
            <section className="lab-section">
                <div className="lab-header text-center">
                    <h1 className="page-title">Engineering Lab</h1>
                    <p className="lab-subtitle">Experiments, prototypes and technical rabbit holes.</p>
                </div>

                <div className="lab-grid">
                    {labExperiments.map((experiment, i) => (
                        <div
                            key={experiment.id}
                            className="lab-card glass-card"
                            ref={el => cardsRef.current[i] = el}
                        >
                            <h2 className="lab-title">{experiment.title}</h2>
                            <p className="lab-description">{experiment.description}</p>
                            
                            <div className="lab-bottom">
                                <div className="tech-tags">
                                    {experiment.technologies.map((tech, j) => (
                                        <span key={j} className="lab-tech-tag">{tech}</span>
                                    ))}
                                </div>
                                <div className="lab-arrow">→</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <style>{`
                .lab-section {
                    padding: 6rem 1.5rem 80px;
                    max-width: 1000px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 1;
                }
                .lab-subtitle {
                    color: hsl(var(--muted-foreground));
                    font-size: 1.1rem;
                    max-width: 600px;
                    margin: 0 auto 3rem;
                    text-align: center;
                }
                .text-center {
                    text-align: center;
                }
                .lab-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 1.5rem;
                }
                @media (min-width: 768px) {
                    .lab-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                .lab-card {
                    padding: 2rem;
                    display: flex;
                    flex-direction: column;
                    cursor: crosshair;
                }
                .lab-title {
                    font-size: 1.25rem;
                    color: #fff;
                    margin-bottom: 0.5rem;
                    font-weight: 500;
                }
                .lab-description {
                    color: hsl(var(--muted-foreground));
                    font-size: 0.95rem;
                    line-height: 1.5;
                    margin-bottom: 1.5rem;
                    flex-grow: 1;
                }
                .lab-bottom {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-end;
                }
                .tech-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }
                .lab-tech-tag {
                    font-size: 0.75rem;
                    color: rgba(255,255,255,0.6);
                    background: rgba(255,255,255,0.05);
                    padding: 0.25rem 0.5rem;
                    border-radius: 4px;
                }
                .lab-arrow {
                    color: #4facfe;
                    font-size: 1.25rem;
                    transition: transform 0.2s;
                }
                .lab-card:hover .lab-arrow {
                    transform: translateX(4px) scale(1.1);
                }
            `}</style>
        </div>
    );
};

export default Lab;
