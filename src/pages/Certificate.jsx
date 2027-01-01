import React, { useState, useRef } from 'react';
import Navbar from '../components/Navbar';
import { certificates } from '../data/certificates';
import Seo from '../components/Seo';

const Showcase3DItem = ({ item, onInspect }) => {
    const stageRef = useRef(null);
    const [tilt, setTilt] = useState({
        rotateX: 0,
        rotateY: 0,
        glareX: 50,
        glareY: 50,
        isHovered: false,
    });

    const handleMouseMove = (e) => {
        if (!stageRef.current || e.pointerType === 'touch') return;
        const rect = stageRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateY = ((x - centerX) / centerX) * 9;
        const rotateX = -((y - centerY) / centerY) * 7;

        setTilt({
            rotateX: Number(rotateX.toFixed(2)),
            rotateY: Number(rotateY.toFixed(2)),
            glareX: (x / rect.width) * 100,
            glareY: (y / rect.height) * 100,
            isHovered: true,
        });
    };

    const handleMouseLeave = () => {
        setTilt({
            rotateX: 0,
            rotateY: 0,
            glareX: 50,
            glareY: 50,
            isHovered: false,
        });
    };

    const isPdf = item.image?.toLowerCase().endsWith('.pdf');
    const resolvedSrc = item.image?.startsWith('/') || item.image?.startsWith('http')
        ? item.image
        : `/${item.image}`;

    return (
        <article className="showcase-item">
            <div
                ref={stageRef}
                className={`showcase-stage ${tilt.isHovered ? 'is-hovered' : ''}`}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                onClick={() => onInspect({ ...item, resolvedSrc, isPdf })}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onInspect({ ...item, resolvedSrc, isPdf });
                    }
                }}
                aria-label={`Inspect ${item.title}`}
            >
                <div
                    className="showcase-3d-frame"
                    style={{
                        transform: tilt.isHovered
                            ? `perspective(1200px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) translateZ(18px) scale3d(1.02, 1.02, 1.02)`
                            : 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale3d(1, 1, 1)',
                    }}
                >
                    <div
                        className="showcase-3d-glare"
                        aria-hidden="true"
                        style={{
                            opacity: tilt.isHovered ? 1 : 0,
                            background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 252, 246, 0.45) 0%, rgba(212, 175, 106, 0.18) 38%, transparent 72%)`,
                        }}
                    />

                    {isPdf ? (
                        <div className="pdf-showcase-sheet">
                            <div className="pdf-sheet-top">
                                <span className="pdf-sheet-org">{item.organization}</span>
                                <span className="pdf-sheet-badge">PDF CREDENTIAL · {item.year}</span>
                            </div>
                            <div className="pdf-sheet-body">
                                <div className="pdf-sheet-cursive">Certificate of Completion</div>
                                <h3 className="pdf-sheet-title">{item.title}</h3>
                                <p className="pdf-sheet-desc">{item.description}</p>
                            </div>
                            <div className="pdf-sheet-footer">
                                <span>Click to view official document</span>
                                <span>↗</span>
                            </div>
                        </div>
                    ) : (
                        <img
                            src={resolvedSrc}
                            alt={item.alt || item.title}
                            className="showcase-cert-img"
                            loading="lazy"
                            decoding="async"
                        />
                    )}
                </div>
            </div>

            <div className="showcase-meta-row">
                <div className="showcase-meta-left">
                    <h2
                        className="showcase-title"
                        onClick={() => onInspect({ ...item, resolvedSrc, isPdf })}
                    >
                        {item.title}
                    </h2>
                    <p className="showcase-desc">{item.description}</p>
                    <div className="showcase-actions">
                        <button
                            type="button"
                            className="inspect-link-btn"
                            onClick={() => onInspect({ ...item, resolvedSrc, isPdf })}
                        >
                            Inspect certificate <span aria-hidden="true">↗</span>
                        </button>
                        <button
                            type="button"
                            className="verified-pill-btn"
                            onClick={() => onInspect({ ...item, resolvedSrc, isPdf })}
                        >
                            {item.badgeLabel || 'View Credential'} <span aria-hidden="true">↗</span>
                        </button>
                        <span className="showcase-micro-meta">
                            {item.microMeta || `VERIFIED · ${item.organization?.toUpperCase()}`}
                        </span>
                    </div>
                </div>

                <div className="showcase-meta-right">
                    {(item.tags || [item.organization, item.year, 'CERTIFIED']).map((tag, idx) => (
                        <span key={idx} className="showcase-tag">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>
        </article>
    );
};

const Certificate = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    const internshipItem = {
        image: '/wiserli_preview.png',
        alt: 'Wiserli Vision Technology Internship Certificate',
        title: 'Wiserli Vision Technology Internship',
        organization: 'Wiserli',
        year: '2026',
        badgeLabel: 'Internship Preview',
        microMeta: 'AI / VISION · INTERNSHIP',
        tags: ['COMPUTER VISION', 'YOLOVX', 'INTERNSHIP'],
        description:
            'Completed a hands-on computer vision internship focused on deploying YOLOvX for real-world AI applications and production inference pipelines.',
    };

    return (
        <div className="page-wrapper" style={{ minHeight: '100vh', background: 'transparent' }}>
            <Seo
                title="Certificates & Recognition — Litto.dev"
                description="Verified certifications and achievements of Litto Biju Pappachan across Google AI, ISRO/IIRS, Meta, Microsoft, SQL, and Wiserli Vision Technology."
                path="/certificates"
            />
            <Navbar />

            <section className="certificates-section">
                <div className="cert-header text-center">
                    <div className="cert-kicker">✦ 3D SHOWCASE · EDITION 2027 ✦</div>
                    <h1 className="page-title">
                        Experience &amp; <em className="cert-cursive-accent">Recognition</em>
                    </h1>
                    <p className="cert-subtitle">
                        Formal training, internship milestones, and technical certifications — hover any frame for 3D depth.
                    </p>
                </div>

                <div className="showcase-stack">
                    <Showcase3DItem item={internshipItem} onInspect={setSelectedCert} />

                    {certificates.map((cert, i) => (
                        <Showcase3DItem
                            key={i}
                            item={{
                                ...cert,
                                tags: [cert.organization, cert.year, 'CREDENTIAL'],
                            }}
                            onInspect={setSelectedCert}
                        />
                    ))}
                </div>
            </section>

            {selectedCert && (
                <div className="cert-modal-backdrop" onClick={() => setSelectedCert(null)}>
                    <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
                        <button
                            className="cert-modal-close"
                            onClick={() => setSelectedCert(null)}
                            aria-label="Close certificate preview"
                        >
                            ×
                        </button>
                        {selectedCert.isPdf ? (
                            <iframe
                                src={selectedCert.resolvedSrc}
                                title={selectedCert.title}
                                className="cert-full-pdf"
                            />
                        ) : (
                            <img
                                src={selectedCert.resolvedSrc || selectedCert.image}
                                alt={selectedCert.title || selectedCert.alt}
                                className="cert-full-image"
                            />
                        )}
                    </div>
                </div>
            )}

            <style>{`
                .certificates-section {
                    padding: 6.5rem 1.5rem 6rem;
                    max-width: 1080px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 1;
                }
                .text-center {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                .cert-kicker {
                    font-size: 0.72rem;
                    letter-spacing: 0.22em;
                    text-transform: uppercase;
                    color: #9a6f29;
                    font-weight: 600;
                    margin-bottom: 0.75rem;
                }
                .cert-cursive-accent {
                    font-family: var(--font-cursive);
                    font-style: normal;
                    font-weight: 400;
                    font-size: 1.15em;
                    color: #9a6f29;
                }
                .cert-subtitle {
                    color: var(--text-muted);
                    font-size: 1.05rem;
                    max-width: 40rem;
                    margin: 0 auto;
                }

                .showcase-stack {
                    display: flex;
                    flex-direction: column;
                    gap: 4.5rem;
                }

                .showcase-item {
                    display: flex;
                    flex-direction: column;
                    gap: 1.5rem;
                    content-visibility: auto;
                    contain-intrinsic-size: auto 540px;
                }

                /* Editorial 3D Stage */
                .showcase-stage {
                    background: linear-gradient(145deg, #ebe4d7 0%, #ddd5c5 100%);
                    border: 1px solid rgba(140, 112, 74, 0.16);
                    border-radius: 24px;
                    padding: clamp(1.75rem, 4.5vw, 3.75rem);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    perspective: 1200px;
                    transition: border-color 0.3s ease, box-shadow 0.3s ease;
                    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.6);
                }

                .showcase-stage.is-hovered {
                    border-color: rgba(166, 124, 55, 0.38);
                    box-shadow:
                        inset 0 1px 0 rgba(255, 255, 255, 0.75),
                        0 16px 40px rgba(46, 36, 24, 0.08);
                }

                .showcase-3d-frame {
                    position: relative;
                    width: min(100%, 660px);
                    border-radius: 14px;
                    overflow: hidden;
                    background: #fffcf6;
                    border: 1px solid rgba(255, 255, 255, 0.85);
                    box-shadow:
                        0 26px 60px rgba(36, 31, 27, 0.18),
                        0 6px 18px rgba(36, 31, 27, 0.08);
                    transform-style: preserve-3d;
                    transition: transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.38s ease;
                    will-change: transform;
                }

                .showcase-stage.is-hovered .showcase-3d-frame {
                    transition: transform 0.08s ease-out, box-shadow 0.25s ease;
                    box-shadow:
                        0 36px 80px rgba(36, 31, 27, 0.24),
                        0 10px 26px rgba(36, 31, 27, 0.12);
                }

                .showcase-3d-glare {
                    position: absolute;
                    inset: 0;
                    pointer-events: none;
                    z-index: 3;
                    transition: opacity 0.25s ease;
                }

                .showcase-cert-img {
                    width: 100%;
                    max-height: 430px;
                    object-fit: contain;
                    display: block;
                    background: #fffdf9;
                }

                /* Editorial PDF Sheet */
                .pdf-showcase-sheet {
                    padding: 2.5rem;
                    background: linear-gradient(160deg, #fffdf9 0%, #f7f1e6 100%);
                    color: var(--text-main);
                    display: flex;
                    flex-direction: column;
                    gap: 1.75rem;
                    min-height: 320px;
                    justify-content: space-between;
                }
                .pdf-sheet-top {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    gap: 1rem;
                    flex-wrap: wrap;
                }
                .pdf-sheet-org {
                    font-weight: 600;
                    font-size: 0.85rem;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    color: #9a6f29;
                }
                .pdf-sheet-badge {
                    font-family: monospace;
                    font-size: 0.72rem;
                    padding: 0.25rem 0.65rem;
                    border-radius: 9999px;
                    background: rgba(166, 124, 55, 0.12);
                    color: #8c6424;
                    border: 1px solid rgba(166, 124, 55, 0.28);
                }
                .pdf-sheet-cursive {
                    font-family: var(--font-cursive);
                    font-size: 2rem;
                    color: #a67c37;
                    margin-bottom: 0.25rem;
                }
                .pdf-sheet-title {
                    font-family: var(--font-display);
                    font-size: 1.9rem;
                    font-weight: 600;
                    color: var(--text-main);
                    margin-bottom: 0.75rem;
                }
                .pdf-sheet-desc {
                    color: var(--text-muted);
                    font-size: 0.95rem;
                    line-height: 1.6;
                }
                .pdf-sheet-footer {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    padding-top: 1rem;
                    border-top: 1px solid rgba(140, 112, 74, 0.16);
                    font-size: 0.82rem;
                    font-weight: 500;
                    color: #6b6156;
                }

                /* Editorial Metadata Row Below Stage */
                .showcase-meta-row {
                    display: flex;
                    justify-content: space-between;
                    align-items: flex-start;
                    gap: 2rem;
                    flex-wrap: wrap;
                    padding: 0 0.25rem;
                }

                .showcase-meta-left {
                    flex: 1 1 520px;
                    max-width: 640px;
                }

                .showcase-title {
                    font-family: var(--font-display);
                    font-size: clamp(1.55rem, 2.5vw, 1.95rem);
                    font-weight: 600;
                    color: #c25e36;
                    margin-bottom: 0.5rem;
                    cursor: pointer;
                    transition: color 0.2s ease;
                    line-height: 1.2;
                }

                .showcase-title:hover {
                    color: #9a6f29;
                }

                .showcase-desc {
                    color: var(--text-muted);
                    font-size: 0.96rem;
                    line-height: 1.65;
                    margin-bottom: 1.15rem;
                }

                .showcase-actions {
                    display: flex;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: 0.85rem 1.15rem;
                }

                .inspect-link-btn {
                    background: none;
                    border: none;
                    padding: 0;
                    font-family: var(--font-body);
                    font-size: 0.86rem;
                    font-weight: 600;
                    color: var(--text-main);
                    cursor: pointer;
                    display: inline-flex;
                    align-items: center;
                    gap: 0.3rem;
                    transition: color 0.2s ease, transform 0.2s ease;
                }

                .inspect-link-btn:hover {
                    color: #c25e36;
                    transform: translateX(2px);
                }

                .verified-pill-btn {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.3rem;
                    padding: 0.3rem 0.8rem;
                    border-radius: 9999px;
                    font-size: 0.78rem;
                    font-weight: 600;
                    color: #1f6b47;
                    background: #e6f4ec;
                    border: 1px solid rgba(31, 107, 71, 0.22);
                    cursor: pointer;
                    transition: all 0.2s ease;
                }

                .verified-pill-btn:hover {
                    background: #d7ede0;
                    border-color: rgba(31, 107, 71, 0.45);
                }

                .showcase-micro-meta {
                    font-family: monospace;
                    font-size: 0.75rem;
                    letter-spacing: 0.08em;
                    text-transform: uppercase;
                    color: #6b6156;
                }

                .showcase-meta-right {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                    justify-content: flex-end;
                    padding-top: 0.25rem;
                }

                .showcase-tag {
                    font-family: monospace;
                    font-size: 0.72rem;
                    letter-spacing: 0.06em;
                    text-transform: uppercase;
                    color: #5c5349;
                    background: rgba(255, 252, 246, 0.85);
                    border: 1px solid rgba(140, 112, 74, 0.22);
                    padding: 0.35rem 0.75rem;
                    border-radius: 9999px;
                }

                @media (max-width: 768px) {
                    .showcase-meta-right {
                        justify-content: flex-start;
                    }
                    .showcase-stack {
                        gap: 3.5rem;
                    }
                }

                /* Modal */
                .cert-modal-backdrop {
                    position: fixed;
                    inset: 0;
                    background: rgba(36, 31, 27, 0.78);
                    backdrop-filter: blur(10px);
                    -webkit-backdrop-filter: blur(10px);
                    z-index: 10000;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 2rem;
                }
                .cert-modal-content {
                    position: relative;
                    max-width: 90vw;
                    max-height: 90vh;
                    border-radius: 14px;
                }
                .cert-full-image {
                    max-width: 100%;
                    max-height: 85vh;
                    object-fit: contain;
                    border-radius: 12px;
                    box-shadow: 0 28px 64px rgba(0, 0, 0, 0.45);
                }
                .cert-full-pdf {
                    width: min(860px, 88vw);
                    height: 82vh;
                    border: none;
                    border-radius: 12px;
                    background: #fff;
                    box-shadow: 0 28px 64px rgba(0, 0, 0, 0.45);
                }
                .cert-modal-close {
                    position: absolute;
                    top: -42px;
                    right: 0;
                    background: rgba(255, 252, 246, 0.2);
                    border: 1px solid rgba(255, 252, 246, 0.35);
                    border-radius: 50%;
                    width: 36px;
                    height: 36px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #fffcf6;
                    font-size: 1.5rem;
                    cursor: pointer;
                    transition: background 0.2s;
                    z-index: 5;
                }
                .cert-modal-close:hover {
                    background: rgba(166, 124, 55, 0.85);
                }

                @media (prefers-reduced-motion: reduce) {
                    .showcase-3d-frame {
                        transform: none !important;
                        transition: none !important;
                    }
                }
            `}</style>
        </div>
    );
};

export default Certificate;
