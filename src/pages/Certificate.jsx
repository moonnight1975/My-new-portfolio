import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { certificates } from '../data/certificates';

const Certificate = () => {
    const [selectedCert, setSelectedCert] = useState(null);

    return (
        <div className="page-wrapper" style={{ minHeight: '100vh', background: 'var(--background)' }}>
            <Navbar />
            
            <section className="certificates-section">
                <div className="text-center">
                    <h1 className="page-title">Experience & Recognition</h1>
                    <p className="cert-subtitle">Formal training, achievements, and technical certifications.</p>
                </div>

                <div className="cert-category-section">
                    <h2 className="category-title">Internship</h2>
                    <div className="internship-featured glass-card">
                        <div className="internship-content">
                            <h3>Wiserli Vision Technology Internship</h3>
                            <p>Completed a hands-on computer vision internship focused on deploying YOLOvX for real-world AI applications.</p>
                            <button className="hero-cta-btn" onClick={() => setSelectedCert({ image: '/wiserli_preview.png', title: 'Wiserli Internship' })} style={{ marginTop: '1.5rem', padding: '0.75rem 1.5rem', fontSize: '0.9rem' }}>
                                View Certificate Preview
                            </button>
                        </div>
                        <div className="internship-image" onClick={() => setSelectedCert({ image: '/wiserli_preview.png', title: 'Wiserli Internship' })}>
                            <img src="/wiserli_preview.png" alt="Wiserli Internship Preview" />
                        </div>
                    </div>
                </div>

                <div className="cert-category-section">
                    <h2 className="category-title">Certifications</h2>
                    <div className="cert-grid">
                        {certificates.map((cert, i) => (
                            <div key={i} className="cert-card glass-card" onClick={() => setSelectedCert(cert)}>
                                <div className="cert-image-wrapper">
                                    <img src={cert.image} alt={cert.alt} className="cert-image" loading="lazy" />
                                </div>
                                <div className="cert-info">
                                    <h3 className="cert-name">{cert.title}</h3>
                                    <div className="cert-org">{cert.organization} · {cert.year}</div>
                                    <span className="view-cert-link">View Certificate →</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {selectedCert && (
                <div className="cert-modal-backdrop" onClick={() => setSelectedCert(null)}>
                    <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
                        <button className="cert-modal-close" onClick={() => setSelectedCert(null)}>×</button>
                        <img src={selectedCert.image} alt={selectedCert.title || selectedCert.alt} className="cert-full-image" />
                    </div>
                </div>
            )}

            <style>{`
                .certificates-section {
                    padding: 6rem 1.5rem 80px;
                    max-width: 1200px;
                    margin: 0 auto;
                    position: relative;
                    z-index: 1;
                }
                .text-center {
                    text-align: center;
                    margin-bottom: 4rem;
                }
                .cert-subtitle {
                    color: hsl(var(--muted-foreground));
                    font-size: 1.1rem;
                }
                .cert-category-section {
                    margin-bottom: 5rem;
                }
                .category-title {
                    font-family: var(--font-display);
                    font-size: 2.5rem;
                    color: #fff;
                    margin-bottom: 2rem;
                    border-bottom: 1px solid rgba(255,255,255,0.1);
                    padding-bottom: 1rem;
                }
                .internship-featured {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                    align-items: center;
                }
                @media (min-width: 768px) {
                    .internship-featured {
                        grid-template-columns: 1fr 1fr;
                    }
                }
                .internship-content h3 {
                    font-size: 1.75rem;
                    color: #fff;
                    margin-bottom: 1rem;
                }
                .internship-content p {
                    color: hsl(var(--muted-foreground));
                    line-height: 1.6;
                    font-size: 1.05rem;
                }
                .internship-image {
                    cursor: pointer;
                    border-radius: 12px;
                    overflow: hidden;
                    border: 1px solid rgba(255,255,255,0.1);
                    transition: transform 0.3s, box-shadow 0.3s;
                }
                .internship-image:hover {
                    transform: scale(1.02);
                    box-shadow: 0 12px 30px rgba(0,0,0,0.3);
                }
                .cert-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
                    gap: 2rem;
                }
                .cert-card {
                    padding: 0;
                    overflow: hidden;
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                }
                .cert-image-wrapper {
                    aspect-ratio: 1.4 / 1;
                    overflow: hidden;
                    background: rgba(0,0,0,0.2);
                    border-bottom: 1px solid rgba(255,255,255,0.05);
                }
                .cert-image {
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    padding: 1rem;
                    transition: transform 0.3s;
                }
                .cert-card:hover .cert-image {
                    transform: scale(1.05);
                }
                .cert-info {
                    padding: 1.5rem;
                    display: flex;
                    flex-direction: column;
                    flex-grow: 1;
                }
                .cert-name {
                    color: #fff;
                    font-size: 1.1rem;
                    font-weight: 500;
                    margin-bottom: 0.5rem;
                }
                .cert-org {
                    color: hsl(var(--muted-foreground));
                    font-size: 0.85rem;
                    margin-bottom: 1.5rem;
                }
                .view-cert-link {
                    margin-top: auto;
                    color: #4facfe;
                    font-size: 0.85rem;
                    font-weight: 500;
                }
                
                /* Modal */
                .cert-modal-backdrop {
                    position: fixed;
                    inset: 0;
                    background: rgba(0, 0, 0, 0.9);
                    backdrop-filter: blur(8px);
                    -webkit-backdrop-filter: blur(8px);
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
                }
                .cert-full-image {
                    max-width: 100%;
                    max-height: 90vh;
                    object-fit: contain;
                    border-radius: 8px;
                    box-shadow: 0 20px 50px rgba(0,0,0,0.5);
                }
                .cert-modal-close {
                    position: absolute;
                    top: -40px;
                    right: 0;
                    background: transparent;
                    border: none;
                    color: #fff;
                    font-size: 2rem;
                    cursor: pointer;
                    opacity: 0.7;
                    transition: opacity 0.2s;
                }
                .cert-modal-close:hover {
                    opacity: 1;
                }
            `}</style>
        </div>
    );
};

export default Certificate;
