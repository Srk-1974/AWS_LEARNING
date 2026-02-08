import React, { useState } from 'react'
import './App.css'
import './SubNav.css'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, Play, BookOpen, Shield, Box, Activity, Terminal, Cloud, List, FlaskConical, Target } from 'lucide-react'
import { moduleData } from './data.jsx'
import { interactiveExercises } from './exerciseData'
import ModuleContent from './ModuleContent'
import PopoutWindow from './PopoutWindow'
import InteractiveExercise from './InteractiveExercise'
import SimulationVisualizer from './SimulationVisualizer'

function App() {
    const [activeModule, setActiveModule] = useState(null)
    const [popoutModuleId, setPopoutModuleId] = useState(null)
    const [popoutWindow, setPopoutWindow] = useState(null)

    const modules = moduleData.map(m => ({
        id: m.id,
        title: m.title.split(' (')[0], // Shorten title for sidebar
        icon: m.icon
    }))

    const handlePopoutOpen = (moduleId) => {
        // Open window synchronously to avoid popup blockers
        const newWindow = window.open('', '', 'width=1200,height=900,left=150,top=50,resizable=yes,scrollbars=yes');

        if (!newWindow) {
            alert('Please allow popups to open the exercise window.');
            return;
        }

        setPopoutModuleId(moduleId);
        setPopoutWindow(newWindow);
    };

    const handlePopoutClose = () => {
        setPopoutModuleId(null);
        setPopoutWindow(null);
    };

    // Helper to get module data for popout
    const currentPopoutModule = popoutModuleId ? moduleData.find(m => m.id === popoutModuleId) : null;

    return (
        <div className="layout">
            <nav className="sidebar">
                <div className="logo" style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem' }}>
                    <div className="logo-icon" style={{ width: '40px', height: '40px', background: '#FFD700', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <img src="/logo.jpg" alt="Bhadradri Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                        <span style={{ fontSize: '1.1rem', lineHeight: '1' }}>Bhadradri</span>
                        <span style={{ fontSize: '0.8rem', opacity: 0.7 }}>Technologies © Inc..</span>
                    </div>
                </div>
                <div className="nav-links">
                    {modules.map(mod => (
                        <div key={mod.id} className="nav-group">
                            <button
                                className={`nav-item ${activeModule === mod.id ? 'active' : ''}`}
                                onClick={() => setActiveModule(mod.id)}
                            >
                                <span className="icon">{mod.icon}</span>
                                <span className="label">Module {mod.id}: {mod.title}</span>
                            </button>

                            {activeModule === mod.id && (
                                <div className="sub-nav">
                                    <button
                                        className="sub-nav-item"
                                        onClick={() => handlePopoutOpen(mod.id)}
                                    >
                                        <div className="sub-nav-line"></div>
                                        <FlaskConical size={16} />
                                        <span className="sub-label">Hands-On Exercise</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </nav>

            <main className="content">
                <div className="copyright-header">
                    <div style={{ background: '#FFD700', width: '24px', height: '24px', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 10px rgba(255, 215, 0, 0.4)' }}>
                        <img src="/logo.jpg" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span style={{ fontStyle: 'italic' }}>Bhadradri Technologies Inc. © 2026 copyright reserve</span>
                </div>
                <AnimatePresence mode="wait">
                    {!activeModule ? (
                        <motion.div
                            key="hero"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="hero"
                        >
                            <h1>Master AWS DevOps <span className="gradient-text">End-to-End</span></h1>
                            <p>From foundational culture to advanced automated resilience. Your journey starts here.</p>
                            <button className="primary-btn" onClick={() => setActiveModule(1)}>
                                Start Learning <ChevronRight size={20} />
                            </button>
                        </motion.div>
                    ) : (
                        <div key="module" className="module-view">
                            <button className="back-link" onClick={() => setActiveModule(null)}>← Home</button>
                            <ModuleContent module={moduleData.find(m => m.id === activeModule)} />
                        </div>
                    )}
                </AnimatePresence>
                <div className="copyright-footer">
                    <div style={{ background: '#FFD700', width: '24px', height: '24px', borderRadius: '50%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 0 10px rgba(255, 215, 0, 0.4)' }}>
                        <img src="/logo.jpg" alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <span style={{ fontStyle: 'italic' }}>Bhadradri Technologies Inc. © 2026 copyright reserve</span>
                </div>
            </main>

            {/* Popout Window */}
            {popoutModuleId && popoutWindow && currentPopoutModule && (
                <PopoutWindow
                    title={`Module ${popoutModuleId}: ${currentPopoutModule.title}`}
                    windowInstance={popoutWindow}
                    onClose={handlePopoutClose}
                >
                    <div style={{ padding: '3rem', background: 'radial-gradient(circle at 10% 10%, #1a1a2e 0%, #050508 50%)', minHeight: '100vh' }}>

                        {/* Header */}
                        <div style={{ marginBottom: '3rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '2rem' }}>
                            <h2 style={{ fontSize: '2rem', display: 'flex', alignItems: 'center', gap: '1rem', margin: 0 }}>
                                <FlaskConical size={32} color="#ff9900" />
                                Module {popoutModuleId}: Hands-On Lab
                            </h2>
                            <p style={{ marginTop: '0.5rem', color: 'rgba(255,255,255,0.6)' }}>
                                {currentPopoutModule.title}
                            </p>
                        </div>

                        {/* Architecture Visualization */}
                        {currentPopoutModule.simulation && (
                            <section style={{ marginBottom: '4rem' }}>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', color: '#00f2ff' }}>
                                    Architecture Visualization
                                </h3>
                                <div style={{ background: 'rgba(0,0,0,0.3)', padding: '2rem', borderRadius: '24px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                    <div style={{ marginBottom: '2rem' }}>
                                        <h4 style={{ margin: '0 0 0.5rem 0', color: 'white' }}>{currentPopoutModule.simulation.title}</h4>
                                        <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)' }}>{currentPopoutModule.simulation.description}</p>
                                    </div>
                                    <SimulationVisualizer steps={currentPopoutModule.simulation.steps} />
                                </div>
                            </section>
                        )}

                        {/* Interactive Exercises (Labs + Quiz) */}
                        <InteractiveExercise
                            exercise={interactiveExercises[`module${popoutModuleId}`]}
                            moduleId={popoutModuleId}
                        />
                    </div>
                </PopoutWindow>
            )}
        </div>
    )
}

export default App
