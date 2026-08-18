import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import useMediaQuery, { ENHANCED_UI_QUERY } from './hooks/useMediaQuery';
import './index.css';

const About = lazy(() => import('./pages/About'));
const Project = lazy(() => import('./pages/Project'));
const Certificate = lazy(() => import('./pages/Certificate'));
const Lab = lazy(() => import('./pages/Lab'));
const Experience = lazy(() => import('./pages/Experience'));
import Cursor from './components/Cursor';
import BackgroundScene from './components/BackgroundScene';
import Loader from './components/Loader';

const App = () => {
    const canUseDesktopEffects = useMediaQuery(ENHANCED_UI_QUERY);
    const [isLoading, setIsLoading] = React.useState(true);

    const handleLoaderComplete = () => {
        setIsLoading(false);
        document.body.classList.add('is-loaded');
    };

    return (
        <Router>
            {isLoading && <Loader onComplete={handleLoaderComplete} />}
            {canUseDesktopEffects ? (
                <>
                    <BackgroundScene />
                    <Cursor />
                </>
            ) : null}
            <Suspense fallback={<div className="route-fallback" aria-hidden="true" />}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/projects" element={<Project />} />
                    <Route path="/certificates" element={<Certificate />} />
                    <Route path="/lab" element={<Lab />} />
                    <Route path="/experience" element={<Experience />} />
                </Routes>
            </Suspense>
        </Router>
    );
};

export default App;
