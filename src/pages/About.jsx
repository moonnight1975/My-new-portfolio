import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useMediaQuery, { ENHANCED_UI_QUERY } from '../hooks/useMediaQuery';
import Navbar from '../components/Navbar';
import { skills } from '../data/skills';
import { journey } from '../data/experience';
import Seo from '../components/Seo';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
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
                title="About — Litto.dev | Computer Science Engineer & Co-Founder"
                description="Learn about Litto Biju Pappachan — Computer Science Engineering student, technical stack, engineering journey, and contact details."
                path="/about"
            />
            <Navbar />
            
            <section className="about-section" ref={sectionRef}>
                <div className="about-header text-center">
                    <h1 className="page-title">About Me</h1>
                </div>

                <div className="about-bio glass-card">
                    <p>
                        I'm Litto — a Computer Science Engineering student who enjoys taking an idea apart, understanding how it works, and then building my own version of it.
                    </p>
                    <p>
                        I work across software development, AI/ML and immersive technologies, with projects ranging from full-stack systems and databases to computer vision and AR/VR.
                    </p>
                    <p>
                        I'm particularly interested in understanding what happens underneath the interface — and turning that understanding into useful software.
                    </p>
                </div>

                <div className="about-grid">
                    <div className="about-column">
                        <h2 className="section-subtitle">Technical Stack</h2>
                        <div className="skills-container">
                            <div className="skill-category">
                                <h3>Languages</h3>
                                <div className="skill-tags">
                                    {skills.languages.map((skill, i) => <span key={i} className="skill-tag">{skill}</span>)}
                                </div>
                            </div>
                            <div className="skill-category">
                                <h3>Full Stack</h3>
                                <div className="skill-tags">
                                    {skills.fullStack.map((skill, i) => <span key={i} className="skill-tag">{skill}</span>)}
                                </div>
                            </div>
                            <div className="skill-category">
                                <h3>AI / ML</h3>
                                <div className="skill-tags">
                                    {skills.aiMl.map((skill, i) => <span key={i} className="skill-tag">{skill}</span>)}
                                </div>
                            </div>
                            <div className="skill-category">
                                <h3>Mobile / Immersive</h3>
                                <div className="skill-tags">
                                    {skills.immersive.map((skill, i) => <span key={i} className="skill-tag">{skill}</span>)}
                                </div>
                            </div>
                            <div className="skill-category">
                                <h3>Tools</h3>
                                <div className="skill-tags">
                                    {skills.tools.map((skill, i) => <span key={i} className="skill-tag">{skill}</span>)}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="about-column">
                        <h2 className="section-subtitle">The Journey</h2>
                        <div className="timeline-container">
                            {journey.map((item, i) => (
                                <div key={i} className="timeline-item">
                                    <div className="timeline-marker"></div>
                                    <div className="timeline-content">
                                        <div className="timeline-year">{item.year}</div>
                                        <h3 className="timeline-title">{item.title}</h3>
                                        <p className="timeline-desc">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="open-source-section glass-card text-center" style={{ marginTop: '4rem' }}>
                    <h2 className="section-subtitle" style={{ marginBottom: '0.5rem' }}>Open Source & Code</h2>
                    <p style={{ color: 'hsl(var(--muted-foreground))', marginBottom: '2rem' }}>Most of the interesting stuff starts in a repository.</p>
                    <a href="https://github.com/moonnight1975" target="_blank" rel="noreferrer" className="hero-cta-btn">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{ marginRight: '10px' }}>
                            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                        </svg>
                        View GitHub Profile
                    </a>
                </div>

                <div className="contact-section text-center" style={{ marginTop: '6rem' }}>
                    <h2 className="section-title">Have an idea worth building?</h2>
                    <p className="contact-subtitle">I'm always interested in interesting problems, ambitious projects and opportunities to build something useful.</p>
                    <div className="contact-links">
                        <a href="https://github.com/moonnight1975" target="_blank" rel="noreferrer" className="hero-cta-secondary">GitHub</a>
                        <a href="https://linkedin.com/in/litto-biju-pappachan-081079289" target="_blank" rel="noreferrer" className="hero-cta-secondary">LinkedIn</a>
                        <a href="mailto:sibijacob69@gmail.com" className="hero-cta-btn">Email Me</a>
                    </div>
                </div>
            </section>

            <footer className="footer">
                <div className="footer-content">
                    <div className="footer-brand">Litto.dev</div>
                    <div className="footer-tagline">Built with curiosity & too much coffee ☕</div>
                    <div className="footer-copyright">© 2027 Litto Biju Pappachan</div>
                </div>
            </footer>

            <style>{`
                .about-section {
                    padding: 6rem 1.5rem 4rem;
                    max-width: 1200px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 1;
                }
                .text-center {
                    text-align: center;
                }
                .about-bio {
                    max-width: 800px;
                    margin: 0 auto 4rem;
                }
                .about-bio p {
                    font-size: 1.15rem;
                    line-height: 1.8;
                    color: hsl(var(--muted-foreground));
                    margin-bottom: 1.5rem;
                }
                .about-bio p:last-child {
                    margin-bottom: 0;
                }
                .section-subtitle {
                    font-size: 2rem;
                    font-family: var(--font-display);
                    color: var(--text-main);
                    margin-bottom: 2rem;
                }
                .about-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 4rem;
                }
                @media (min-width: 900px) {
                    .about-grid {
                        grid-template-columns: 1fr 1fr;
                        gap: 4rem;
                    }
                }
                .skills-container {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }
                .skill-category h3 {
                    color: #9a6f29;
                    font-size: 1rem;
                    margin-bottom: 1rem;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                }
                .skill-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                }
                .skill-tag {
                    background: rgba(255, 252, 246, 0.75);
                    border: 1px solid rgba(140, 112, 74, 0.2);
                    padding: 0.5rem 1rem;
                    border-radius: 9999px;
                    font-size: 0.9rem;
                    color: var(--text-main);
                }
                .timeline-container {
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                    border-left: 2px solid rgba(166, 124, 55, 0.28);
                    padding-left: 2rem;
                    margin-left: 1rem;
                }
                .timeline-item {
                    position: relative;
                }
                .timeline-marker {
                    position: absolute;
                    left: -2.4rem;
                    top: 0.25rem;
                    width: 12px;
                    height: 12px;
                    background: #a67c37;
                    border-radius: 50%;
                    box-shadow: 0 0 10px rgba(166, 124, 55, 0.45);
                }
                .timeline-year {
                    font-family: monospace;
                    color: #9a6f29;
                    font-size: 0.9rem;
                    margin-bottom: 0.5rem;
                }
                .timeline-title {
                    color: var(--text-main);
                    font-size: 1.25rem;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }
                .timeline-desc {
                    color: hsl(var(--muted-foreground));
                    line-height: 1.6;
                    font-size: 0.95rem;
                }
                .contact-subtitle {
                    color: hsl(var(--muted-foreground));
                    font-size: 1.1rem;
                    max-width: 600px;
                    margin: 0 auto 3rem;
                }
                .contact-links {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    gap: 1.5rem;
                    flex-wrap: wrap;
                }
                .footer {
                    border-top: 1px solid rgba(140, 112, 74, 0.16);
                    padding: 3rem 1.5rem;
                    margin-top: 4rem;
                    text-align: center;
                }
                .footer-content {
                    max-width: 1200px;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    gap: 0.75rem;
                }
                .footer-brand {
                    font-family: var(--font-cursive);
                    font-size: 2.1rem;
                    color: var(--text-main);
                }
                .footer-tagline {
                    color: var(--text-muted);
                    font-size: 0.9rem;
                }
                .footer-copyright {
                    color: #8b7e70;
                    font-size: 0.8rem;
                }
            `}</style>
        </div>
    );
};

export default About;
