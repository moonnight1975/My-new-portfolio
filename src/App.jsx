import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import useMediaQuery, { ENHANCED_UI_QUERY } from './hooks/useMediaQuery';
import './index.css';

const About = lazy(() => import('./pages/About'));
const Project = lazy(() => import('./pages/Project'));
const Certificate = lazy(() => import('./pages/Certificate'));
const Experience = lazy(() => import('./pages/Experience'));
const Cursor = lazy(() => import('./components/Cursor'));
const BackgroundScene = lazy(() => import('./components/BackgroundScene'));
const Loader = lazy(() => import('./components/Loader'));

const LOADER_SEEN_KEY = 'litto_loader_seen_2027';

const App = () => {
    const canUseDesktopEffects = useMediaQuery(ENHANCED_UI_QUERY);
    const [isLoading, setIsLoading] = useState(() => {
        if (typeof window === 'undefined') return false;
        return !sessionStorage.getItem(LOADER_SEEN_KEY);
    });

    useEffect(() => {
        if (!isLoading) {
            document.body.classList.add('is-loaded');
        }
    }, [isLoading]);

    const handleLoaderComplete = () => {
        try {
            sessionStorage.setItem(LOADER_SEEN_KEY, '1');
        } catch {
            // Ignore storage errors in private browsing
        }
        setIsLoading(false);
        document.body.classList.add('is-loaded');
    };

    return (
        <Router>
            {isLoading && (
                <Suspense fallback={null}>
                    <Loader onComplete={handleLoaderComplete} />
                </Suspense>
            )}
            {canUseDesktopEffects ? (
                <Suspense fallback={null}>
                    <BackgroundScene />
                    <Cursor />
                </Suspense>
            ) : null}
            <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Project />} />
                    <Route path="/certificates" element={<Certificate />} />
                    <Route path="/experience" element={<Experience />} />
                </Routes>
            </Suspense>
        </Router>
    );
};

export default App;
