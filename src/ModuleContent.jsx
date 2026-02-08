import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, CheckCircle, Info, Zap, ChevronRight, List } from 'lucide-react'
import InteractiveExercise from './InteractiveExercise'
import { interactiveExercises } from './exerciseData'
import './InteractiveExercise.css'
import './CollapsibleExercise.css'

import SimulationVisualizer from './SimulationVisualizer'

const ModuleContent = ({ module }) => {
    const [isSpeaking, setIsSpeaking] = React.useState(false);
    const [isDeepDive, setIsDeepDive] = React.useState(false);
    const [isExerciseExpanded, setIsExerciseExpanded] = React.useState(true); // Starts expanded so user sees it immediately
    const synth = window.speechSynthesis;

    React.useEffect(() => {
        return () => synth.cancel(); // Stop speaking if component unmounts
    }, [module.id]); // Reset when module changes

    const toggleSpeech = () => {
        if (isSpeaking) {
            synth.cancel();
            setIsSpeaking(false);
        } else {
            const textToSpeak = isDeepDive ? module.techNarrative : module.narration;
            const utterance = new SpeechSynthesisUtterance(textToSpeak);
            utterance.rate = 1.0;
            utterance.onend = () => setIsSpeaking(false);
            synth.speak(utterance);
            setIsSpeaking(true);
        }
    };

    if (!module) return null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="module-container"
        >
            <header className="module-header">
                <div className="header-top">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="module-badge"
                    >
                        AWS DevOps Mastery • Module {module.id}
                    </motion.div>
                    <div className="mode-toggle">
                        <button
                            className={`toggle-btn ${!isDeepDive ? 'active' : ''}`}
                            onClick={() => { setIsDeepDive(false); synth.cancel(); setIsSpeaking(false); }}
                        >
                            Intro
                        </button>
                        <button
                            className={`toggle-btn ${isDeepDive ? 'active' : ''}`}
                            onClick={() => { setIsDeepDive(true); synth.cancel(); setIsSpeaking(false); }}
                        >
                            Tech Deep Dive
                        </button>
                    </div>
                </div>
                <h1>{module.title}</h1>
            </header>

            <section className={`narration-section ${isDeepDive ? 'deep-dive-active' : ''}`}>
                <div className="narration-layout">
                    <div className="narration-player">
                        <div className="waveform">
                            {[...Array(20)].map((_, i) => (
                                <motion.span
                                    key={i}
                                    animate={isSpeaking ? { height: [10, Math.random() * 40 + 10, 10] } : { height: 10 }}
                                    transition={{ repeat: Infinity, duration: 1 + Math.random(), ease: "easeInOut" }}
                                />
                            ))}
                        </div>
                        <motion.div
                            className={`play-btn ${isSpeaking ? 'active' : ''}`}
                            onClick={toggleSpeech}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            {isSpeaking ? (
                                <motion.div animate={{ opacity: [1, 0.5, 1] }} transition={{ repeat: Infinity }}>
                                    <div className="stop-icon" />
                                </motion.div>
                            ) : (
                                <Play size={24} fill="currentColor" />
                            )}
                        </motion.div>
                    </div>
                    <div className="narration-text">
                        <motion.p
                            key={isDeepDive ? 'tech' : 'intro'}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                        >
                            "{isDeepDive ? module.techNarrative : module.narration}"
                        </motion.p>
                    </div>
                </div>
            </section>

            <div className="module-content-grid">
                <section className="visual-section">
                    <div className="section-header">
                        <Zap size={22} className="text-orange" />
                        <h3>{isDeepDive ? 'Low-Level Architecture' : 'Architecture Simulation'}</h3>
                    </div>
                    <p className="section-intro">{module.simulation.description}</p>
                    <SimulationVisualizer steps={module.simulation.steps} />
                </section>

                <section className="exercise-section-collapsible">
                    <div className="section-header">
                        <List size={22} className="text-orange" />
                        <h3>Hands-On Exercise</h3>
                        <span className="exercise-badge">Interactive Lab</span>
                    </div>

                    <div className="exercise-steps">
                        {module.exercise.steps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.1 }}
                                className="exercise-step-card"
                            >
                                <div className="step-num">{i + 1}</div>
                                <div className="step-text">{step}</div>
                            </motion.div>
                        ))}
                    </div>

                    <InteractiveExercise
                        exercise={interactiveExercises[`module${module.id}`]}
                        moduleId={module.id}
                    />

                    <div className="pro-tip-box">
                        <Info size={20} />
                        <span><strong>AWS Pro Tip:</strong> {isDeepDive ? "Use KMS key rotation policies for data-at-rest in CodeCommit repositories." : "Use 'Wait Stations' in your pipelines for critical manual reviews."}</span>
                    </div>
                </section>
            </div>

            <div className="completion-bar">
                <span>Completion Progress</span>
                <div className="progress-bg">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(module.id / 12) * 100}%` }}
                        className="progress-fill"
                    />
                </div>
            </div>
        </motion.div>
    )
}

export default ModuleContent
