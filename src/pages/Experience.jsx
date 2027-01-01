import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useMediaQuery, { ENHANCED_UI_QUERY } from '../hooks/useMediaQuery';
import Navbar from '../components/Navbar';
import { experiences } from '../data/experience';
import Seo from '../components/Seo';

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
    const sectionRef = useRef(null);
    const canUseDesktopEffects = useMediaQuery(ENHANCED_UI_QUERY);

    useEffect(() => {
        if (!canUseDesktopEffects) return;

        const context = gsap.context(() => {
            gsap.fromTo(sectionRef.current,
                { opacity: 0, y: 30 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                }
            );
        });

        return () => context.revert();
    }, [canUseDesktopEffects]);

    return (
        <div className="page-wrapper" style={{ minHeight: '100vh', background: 'transparent' }}>
            <Seo
                title="Experience — Litto.dev | Internships & Engineering Roles"
                description="Software engineering and computer vision internship experience of Litto Biju Pappachan, including YOLOvX deployment at Wiserli."
                path="/experience"
            />
            <Navbar />
            
            <section className="experience-section" ref={sectionRef}>
                <div className="experience-header text-center">
                    <h1 className="page-title">Experience</h1>
                </div>

                <div className="experience-content">
                    {experiences.map(exp => (
                        <div key={exp.id} className="experience-card glass-card">
                            <div className="exp-top">
                                <h2 className="exp-company">{exp.company}</h2>
                                <span className="exp-date">{exp.date}</span>
                            </div>
                            <h3 className="exp-role">{exp.role}</h3>
                            <p className="exp-description">{exp.description}</p>
                            
                            <div className="exp-tech">
                                {exp.technologies.map((tech, idx) => (
                                    <span key={idx} className="tech-pill">{tech}</span>
                                ))}
                            </div>

                            <div className="exp-actions">
                                {exp.certificate && (
                                    <a href={exp.certificate} target="_blank" rel="noreferrer" className="hero-cta-btn" style={{ fontSize: '0.9rem', padding: '0.75rem 1.25rem' }}>
                                        View Certificate
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <style>{`
                .experience-section {
                    padding: 6rem 1.5rem 80px;
                    max-width: 800px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 1;
                }
                .text-center {
                    text-align: center;
                    margin-bottom: 3rem;
                }
                .experience-card {
                    padding: 3rem;
                }
                .exp-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: baseline;
                    margin-bottom: 0.5rem;
                }
                .exp-company {
                    font-size: 2rem;
                    color: var(--text-main);
                    font-family: var(--font-display);
                }
                .exp-date {
                    color: #9a6f29;
                    font-size: 0.9rem;
                    font-weight: 500;
                    letter-spacing: 0.05em;
                }
                .exp-role {
                    font-size: 1.25rem;
                    color: var(--text-main);
                    margin-bottom: 1.5rem;
                    font-weight: 500;
                }
                .exp-description {
                    color: var(--text-muted);
                    line-height: 1.7;
                    margin-bottom: 2rem;
                    font-size: 1.05rem;
                }
                .exp-tech {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                    margin-bottom: 2.5rem;
                }
                .tech-pill {
                    background: rgba(255, 252, 246, 0.75);
                    border: 1px solid rgba(140, 112, 74, 0.2);
                    color: var(--text-main);
                    padding: 0.4rem 1rem;
                    border-radius: 9999px;
                    font-size: 0.85rem;
                }
                .exp-actions {
                    display: flex;
                    gap: 1rem;
                }
            `}</style>
        </div>
    );
};

export default Experience;
