import React, { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = 'auto';
        };
    }, [onClose]);

    if (!project) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="modal-close" onClick={onClose} aria-label="Close modal">×</button>
                
                <div className="modal-header">
                    <span className="modal-category">{project.category}</span>
                    <h2 className="modal-title">{project.emoji} {project.title}</h2>
                    <p className="modal-status">Status: {project.status}</p>
                </div>

                <div className="modal-body">
                    {project.overview && (
                        <div className="modal-section">
                            <h3>Overview</h3>
                            <p>{project.overview}</p>
                        </div>
                    )}
                    
                    {project.problem && (
                        <div className="modal-section">
                            <h3>The Problem</h3>
                            <p>{project.problem}</p>
                        </div>
                    )}

                    {project.approach && (
                        <div className="modal-section">
                            <h3>Approach & Architecture</h3>
                            <p>{project.approach}</p>
                            {project.architecture && <p className="architecture-text">{project.architecture}</p>}
                        </div>
                    )}

                    {project.keyFeatures && (
                        <div className="modal-section">
                            <h3>Key Features</h3>
                            <ul>
                                {project.keyFeatures.map((feature, idx) => (
                                    <li key={idx}>{feature}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {project.challenges && (
                        <div className="modal-section">
                            <h3>Challenges</h3>
                            <p>{project.challenges}</p>
                        </div>
                    )}

                    {project.learnings && (
                        <div className="modal-section">
                            <h3>What I Learned</h3>
                            <p>{project.learnings}</p>
                        </div>
                    )}

                    {project.technologies && (
                        <div className="modal-section">
                            <h3>Technologies</h3>
                            <div className="tech-tags">
                                {project.technologies.map((tech, idx) => (
                                    <span key={idx} className="tech-tag">{tech}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="modal-footer">
                    {project.github && (
                        <a href={project.github} target="_blank" rel="noreferrer" className="modal-btn modal-btn-github">
                            GitHub
                        </a>
                    )}
                    {project.demo && (
                        <a href={project.demo} target="_blank" rel="noreferrer" className="modal-btn modal-btn-live">
                            Live Demo
                        </a>
                    )}
                </div>
            </div>

            <style>{`
                .modal-backdrop {
                    position: fixed;
                    inset: 0;
                    background: rgba(36, 31, 27, 0.55);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    z-index: 9999;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 1rem;
                }

                .modal-content {
                    background: #faf6ee;
                    border: 1px solid rgba(140, 112, 74, 0.22);
                    border-radius: 24px;
                    width: 100%;
                    max-width: 800px;
                    max-height: 90vh;
                    overflow-y: auto;
                    position: relative;
                    box-shadow: 0 24px 80px rgba(36, 31, 27, 0.22);
                    display: flex;
                    flex-direction: column;
                }

                .modal-close {
                    position: absolute;
                    top: 1.5rem;
                    right: 1.5rem;
                    background: rgba(166, 124, 55, 0.12);
                    border: 1px solid rgba(140, 112, 74, 0.2);
                    color: var(--text-main);
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    font-size: 1.5rem;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    transition: background 0.2s;
                }

                .modal-close:hover {
                    background: rgba(166, 124, 55, 0.24);
                }

                .modal-header {
                    padding: 2.5rem 2.5rem 1.5rem;
                    border-bottom: 1px solid rgba(140, 112, 74, 0.14);
                }

                .modal-category {
                    color: #9a6f29;
                    font-size: 0.85rem;
                    font-weight: 600;
                    letter-spacing: 0.05em;
                    text-transform: uppercase;
                }

                .modal-title {
                    font-size: 2.25rem;
                    color: var(--text-main);
                    margin: 0.5rem 0;
                    font-family: var(--font-display);
                }

                .modal-status {
                    font-size: 0.9rem;
                    color: var(--text-muted);
                }

                .modal-body {
                    padding: 2.5rem;
                    display: flex;
                    flex-direction: column;
                    gap: 2rem;
                }

                .modal-section h3 {
                    font-family: var(--font-display);
                    font-size: 1.4rem;
                    color: var(--text-main);
                    margin-bottom: 0.75rem;
                    font-weight: 600;
                }

                .modal-section p, .modal-section li {
                    color: var(--text-muted);
                    line-height: 1.7;
                    font-size: 1rem;
                }

                .modal-section ul {
                    padding-left: 1.5rem;
                }

                .architecture-text {
                    margin-top: 0.5rem;
                    font-family: monospace;
                    background: rgba(241, 234, 222, 0.9);
                    border: 1px solid rgba(140, 112, 74, 0.16);
                    color: var(--text-main);
                    padding: 1rem;
                    border-radius: 8px;
                    font-size: 0.9rem !important;
                }

                .tech-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                }

                .tech-tag {
                    padding: 0.25rem 0.75rem;
                    background: rgba(255, 252, 246, 0.85);
                    border: 1px solid rgba(140, 112, 74, 0.2);
                    border-radius: 9999px;
                    font-size: 0.85rem;
                    color: var(--text-main);
                }

                .modal-footer {
                    padding: 1.5rem 2.5rem;
                    border-top: 1px solid rgba(140, 112, 74, 0.14);
                    display: flex;
                    gap: 1rem;
                    background: rgba(241, 234, 222, 0.55);
                }

                .modal-btn {
                    padding: 0.75rem 1.5rem;
                    border-radius: 9999px;
                    font-weight: 600;
                    font-size: 0.95rem;
                    text-decoration: none;
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    transition: all 0.2s;
                }

                .modal-btn-github {
                    background: rgba(255, 252, 246, 0.85);
                    color: var(--text-main);
                    border: 1px solid rgba(140, 112, 74, 0.25);
                }

                .modal-btn-github:hover {
                    background: #fffcf6;
                    border-color: #a67c37;
                }

                .modal-btn-live {
                    background: #241f1b;
                    color: #fffcf6;
                }

                .modal-btn-live:hover {
                    background: #a67c37;
                    box-shadow: 0 6px 18px rgba(166, 124, 55, 0.35);
                }

                @media (max-width: 768px) {
                    .modal-content {
                        border-radius: 16px;
                    }
                    .modal-header, .modal-body, .modal-footer {
                        padding: 1.5rem;
                    }
                    .modal-title {
                        font-size: 1.75rem;
                    }
                }
            `}</style>
        </div>
    );
};

export default ProjectModal;
