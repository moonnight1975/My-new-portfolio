import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useMediaQuery, { ENHANCED_UI_QUERY } from '../hooks/useMediaQuery';
import Navbar from '../components/Navbar';
import { projects } from '../data/projects';
import ProjectModal from '../components/ProjectModal';
import Seo from '../components/Seo';

gsap.registerPlugin(ScrollTrigger);

const FILTERS = ['All', 'AI/ML', 'Full Stack', 'Systems', 'AR/VR', 'Experiments'];

const Project = () => {
    const cardsRef = useRef([]);
    const canUseDesktopEffects = useMediaQuery(ENHANCED_UI_QUERY);
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);

    const filteredProjects = projects.filter(p => {
        if (activeFilter === 'All') return true;
        if (activeFilter === 'Experiments') return p.status === 'Experiment';
        if (activeFilter === 'AI/ML') return p.category.includes('AI') || p.category.includes('ML');
        if (activeFilter === 'Full Stack') return p.category.includes('Full Stack') || p.category.includes('Frontend');
        if (activeFilter === 'Systems') return p.category.includes('Systems') || p.category.includes('Python / PostgreSQL');
        if (activeFilter === 'AR/VR') return p.category.includes('AR') || p.category.includes('VR');
        return true;
    });

    useEffect(() => {
        if (!canUseDesktopEffects) return;

        const context = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                gsap.fromTo(card, 
                    { opacity: 0, y: 30 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.5,
                        ease: 'power2.out',
                        delay: (i % 3) * 0.1,
                        scrollTrigger: {
                            trigger: card,
                            start: 'top 90%',
                            toggleActions: 'play none none none',
                        }
                    }
                );
            });
        });

        return () => context.revert();
    }, [canUseDesktopEffects, activeFilter]);

    return (
        <div className="page-wrapper" style={{ minHeight: '100vh', background: 'transparent' }}>
            <Seo
                title="Projects — Litto.dev | AI/ML, Full Stack & AR/VR"
                description="Explore software, AI/ML, computer vision, and AR/VR projects built by Litto Biju Pappachan including TrustLens, AR Book, and Health Assist Avatar."
                path="/projects"
            />
            <Navbar />
            
            <section className="projects-section">
                <div className="projects-header text-center">
                    <h1 className="page-title">Selected Work</h1>
                    <p className="projects-subtitle">A collection of systems, experiments and applications I've built while learning how things work under the hood.</p>
                </div>

                <div className="filter-container">
                    {FILTERS.map(filter => (
                        <button
                            key={filter}
                            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filteredProjects.map((project, i) => (
                        <div
                            key={project.id}
                            className="v2-project-card glass-card"
                            ref={el => cardsRef.current[i] = el}
                            onClick={() => setSelectedProject(project)}
                        >
                            <div className="card-top">
                                <div className="project-category">{project.category}</div>
                                <div className="project-status-dot" title={project.status}>
                                    {project.status === 'In Progress' ? '●' : ''}
                                </div>
                            </div>
                            
                            <h2 className="project-title">{project.emoji} {project.title}</h2>
                            <p className="project-description">{project.description}</p>
                            
                            <div className="tech-line">
                                Tech: {project.technologies?.join(' · ')}
                            </div>

                            <div className="card-bottom">
                                <span className="view-case-study">View Case Study →</span>
                                <div className="card-links" onClick={e => e.stopPropagation()}>
                                    {project.github && (
                                        <a href={project.github} target="_blank" rel="noreferrer" className="icon-link">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                                            </svg>
                                        </a>
                                    )}
                                    {project.demo && (
                                        <a href={project.demo} target="_blank" rel="noreferrer" className="icon-link">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                                                <polyline points="15 3 21 3 21 9"/>
                                                <line x1="10" y1="14" x2="21" y2="3"/>
                                            </svg>
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {selectedProject && (
                <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
            )}

            <style>{`
                .projects-section {
                    padding: 6rem 1.5rem 80px;
                    max-width: 1200px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 1;
                }
                .projects-subtitle {
                    color: hsl(var(--muted-foreground));
                    font-size: 1.1rem;
                    max-width: 600px;
                    margin: 0 auto 3rem;
                    text-align: center;
                }
                .text-center {
                    text-align: center;
                }
                .filter-container {
                    display: flex;
                    justify-content: center;
                    flex-wrap: wrap;
                    gap: 0.75rem;
                    margin-bottom: 3rem;
                }
                .filter-btn {
                    background: rgba(255, 252, 246, 0.7);
                    border: 1px solid rgba(140, 112, 74, 0.2);
                    color: var(--text-muted);
                    padding: 0.5rem 1.25rem;
                    border-radius: 9999px;
                    font-size: 0.9rem;
                    cursor: pointer;
                    transition: all 0.2s;
                }
                .filter-btn:hover {
                    color: var(--text-main);
                    background: rgba(255, 252, 246, 0.95);
                    border-color: rgba(166, 124, 55, 0.45);
                }
                .filter-btn.active {
                    background: #241f1b;
                    color: #fffcf6;
                    border-color: #241f1b;
                    font-weight: 500;
                }
                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(1, 1fr);
                    gap: 2rem;
                }
                @media (min-width: 768px) {
                    .projects-grid {
                        grid-template-columns: repeat(2, 1fr);
                    }
                }
                @media (min-width: 1024px) {
                    .projects-grid {
                        grid-template-columns: repeat(3, 1fr);
                    }
                }
                .v2-project-card {
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                    padding: 2rem;
                }
                .card-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 1rem;
                }
                .project-category {
                    font-size: 0.75rem;
                    color: #9a6f29;
                    text-transform: uppercase;
                    letter-spacing: 0.05em;
                    font-weight: 600;
                }
                .project-status-dot {
                    color: #a67c37;
                    font-size: 0.8rem;
                }
                .project-title {
                    font-family: var(--font-display);
                    font-size: 1.6rem;
                    color: var(--text-main);
                    margin-bottom: 0.75rem;
                    font-weight: 600;
                }
                .project-description {
                    color: var(--text-muted);
                    font-size: 0.95rem;
                    line-height: 1.6;
                    margin-bottom: 1.5rem;
                    flex-grow: 1;
                }
                .v2-project-card .tech-line {
                    font-size: 0.8rem;
                    color: #8b7e70;
                    font-family: monospace;
                    margin-bottom: 1.5rem;
                }
                .card-bottom {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-top: auto;
                    padding-top: 1rem;
                    border-top: 1px solid rgba(140, 112, 74, 0.16);
                }
                .view-case-study {
                    font-size: 0.85rem;
                    color: var(--text-main);
                    font-weight: 500;
                    opacity: 0.75;
                    transition: opacity 0.2s, color 0.2s;
                }
                .v2-project-card:hover .view-case-study {
                    opacity: 1;
                    color: #9a6f29;
                }
                .card-links {
                    display: flex;
                    gap: 0.75rem;
                }
                .icon-link {
                    color: var(--text-muted);
                    transition: color 0.2s, transform 0.2s;
                }
                .icon-link:hover {
                    color: #9a6f29;
                    transform: scale(1.1);
                }
            `}</style>
        </div>
    );
};

export default Project;
