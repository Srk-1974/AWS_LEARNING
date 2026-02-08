import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Play, Terminal, Code, ChevronRight, Lightbulb, FileQuestion, Award, RefreshCcw } from 'lucide-react'

const InteractiveExercise = ({ exercise, moduleId }) => {
    // Lab State
    const [currentStep, setCurrentStep] = useState(0)
    const [userInput, setUserInput] = useState('')
    const [stepResults, setStepResults] = useState([])
    const [isSimulating, setIsSimulating] = useState(false)
    const [showHint, setShowHint] = useState(false)

    // Quiz State
    const [activeTab, setActiveTab] = useState('lab') // 'lab' or 'quiz'
    const [quizAnswers, setQuizAnswers] = useState({}) // { questionId: selectedOptionIndex }
    const [isQuizSubmitted, setIsQuizSubmitted] = useState(false)
    const [quizScore, setQuizScore] = useState(0)

    if (!exercise) return null

    // --- Lab Logic ---
    const validateStep = () => {
        const step = exercise.interactiveSteps[currentStep]
        const isCorrect = step.validation(userInput)

        setStepResults([...stepResults, { step: currentStep, correct: isCorrect }])

        if (isCorrect && currentStep < exercise.interactiveSteps.length - 1) {
            setTimeout(() => {
                setCurrentStep(currentStep + 1)
                setUserInput('')
                setShowHint(false)
            }, 1500)
        }

        return isCorrect
    }

    const runSimulation = () => {
        setIsSimulating(true)
        setTimeout(() => {
            setIsSimulating(false)
            validateStep()
        }, 3000)
    }

    const currentExercise = exercise.interactiveSteps ? exercise.interactiveSteps[currentStep] : null
    const progress = exercise.interactiveSteps ? ((currentStep + 1) / exercise.interactiveSteps.length) * 100 : 0
    const isLabCompleted = exercise.interactiveSteps && currentStep === exercise.interactiveSteps.length - 1 && stepResults[currentStep]?.correct

    // --- Quiz Logic ---
    const handleQuizSelect = (questionId, optionIndex) => {
        if (isQuizSubmitted) return
        setQuizAnswers(prev => ({ ...prev, [questionId]: optionIndex }))
    }

    const submitQuiz = () => {
        let score = 0
        exercise.quiz.questions.forEach(q => {
            if (quizAnswers[q.id] === q.correctAnswer) {
                score++
            }
        })
        setQuizScore(score)
        setIsQuizSubmitted(true)
    }

    const resetQuiz = () => {
        setQuizAnswers({})
        setIsQuizSubmitted(false)
        setQuizScore(0)
    }

    return (
        <div className="interactive-exercise-wrapper">
            {/* Header with Tabs */}
            <div className="exercise-header-new">
                <div className="header-left">
                    <div className="lab-icon">🎯</div>
                    <div className="header-text-group">
                        <h3>Interactive Hands-On Lab</h3>
                        <div className="exercise-tabs">
                            <button
                                className={`tab-btn ${activeTab === 'lab' ? 'active' : ''}`}
                                onClick={() => setActiveTab('lab')}
                            >
                                <Terminal size={14} /> Practice
                            </button>
                            {exercise.quiz && (
                                <button
                                    className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
                                    onClick={() => setActiveTab('quiz')}
                                >
                                    <FileQuestion size={14} /> Quiz
                                </button>
                            )}
                        </div>
                    </div>
                </div>

                {activeTab === 'lab' && exercise.interactiveSteps && (
                    <div className="progress-badge">
                        <span className="step-counter">{currentStep + 1}/{exercise.interactiveSteps.length}</span>
                        <div className="mini-progress-bar">
                            <motion.div
                                className="mini-progress-fill"
                                animate={{ width: `${progress}%` }}
                                transition={{ duration: 0.3 }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="exercise-content-area">
                <AnimatePresence mode="wait">
                    {activeTab === 'lab' && exercise.interactiveSteps ? (
                        <motion.div
                            key="lab"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            transition={{ duration: 0.3 }}
                            className="lab-container"
                        >
                            {!isLabCompleted ? (
                                <div className="exercise-body">
                                    <div className="instruction-section">
                                        <div className="instruction-header">
                                            <Terminal size={20} />
                                            <span>Task {currentStep + 1}</span>
                                        </div>
                                        <p className="instruction-text">{currentExercise.instruction}</p>
                                    </div>

                                    {currentExercise.type === 'code' && (
                                        <div className="code-workspace">
                                            <div className="workspace-header">
                                                <Code size={18} />
                                                <span>{currentExercise.filename || 'editor.yml'}</span>
                                                <div className="file-badge">EDITOR</div>
                                            </div>
                                            <textarea
                                                value={userInput}
                                                onChange={(e) => setUserInput(e.target.value)}
                                                placeholder={currentExercise.placeholder}
                                                className="code-textarea"
                                                spellCheck={false}
                                                rows={8}
                                            />
                                            <div className="editor-footer">
                                                <button
                                                    className="hint-button"
                                                    onClick={() => setShowHint(!showHint)}
                                                >
                                                    <Lightbulb size={16} />
                                                    {showHint ? 'Hide Hint' : 'Need Help?'}
                                                </button>
                                            </div>

                                            <AnimatePresence>
                                                {showHint && currentExercise.hint && (
                                                    <motion.div
                                                        initial={{ opacity: 0, height: 0 }}
                                                        animate={{ opacity: 1, height: 'auto' }}
                                                        exit={{ opacity: 0, height: 0 }}
                                                        className="hint-box"
                                                    >
                                                        <Lightbulb size={18} />
                                                        <span>{currentExercise.hint}</span>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}

                                    {currentExercise.type === 'simulation' && (
                                        <div className="simulation-workspace">
                                            <button
                                                className="run-simulation-btn"
                                                onClick={runSimulation}
                                                disabled={isSimulating}
                                            >
                                                <Play size={20} fill={isSimulating ? 'transparent' : 'currentColor'} />
                                                {isSimulating ? 'Running Simulation...' : 'Run Simulation'}
                                            </button>

                                            <AnimatePresence>
                                                {isSimulating && (
                                                    <motion.div
                                                        className="terminal-window"
                                                        initial={{ opacity: 0, scale: 0.95 }}
                                                        animate={{ opacity: 1, scale: 1 }}
                                                        exit={{ opacity: 0, scale: 0.95 }}
                                                    >
                                                        <div className="terminal-header">
                                                            <div className="terminal-dots">
                                                                <span></span><span></span><span></span>
                                                            </div>
                                                            <span>AWS DevOps Simulator</span>
                                                        </div>
                                                        <div className="terminal-body">
                                                            {currentExercise.simulationSteps.map((step, i) => (
                                                                <motion.div
                                                                    key={i}
                                                                    initial={{ opacity: 0, x: -10 }}
                                                                    animate={{ opacity: 1, x: 0 }}
                                                                    transition={{ delay: i * 0.5 }}
                                                                    className="terminal-line"
                                                                >
                                                                    <CheckCircle size={16} className="success-icon" />
                                                                    <span>{step}</span>
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    )}

                                    <div className="action-section">
                                        {currentExercise.type === 'code' && (
                                            <button
                                                className="primary-action-btn"
                                                onClick={validateStep}
                                            >
                                                {currentStep === exercise.interactiveSteps.length - 1 ? 'Complete Lab' : 'Check Answer'}
                                                <ChevronRight size={20} />
                                            </button>
                                        )}
                                    </div>

                                    <AnimatePresence>
                                        {stepResults[currentStep] !== undefined && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0 }}
                                                className={`result-banner ${stepResults[currentStep].correct ? 'success-banner' : 'error-banner'}`}
                                            >
                                                {stepResults[currentStep].correct ? (
                                                    <>
                                                        <CheckCircle size={22} />
                                                        <div>
                                                            <strong>Perfect!</strong>
                                                            <p>{currentStep < exercise.interactiveSteps.length - 1 ? 'Moving to next step...' : 'Lab completed!'}</p>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <>
                                                        <XCircle size={22} />
                                                        <div>
                                                            <strong>Not quite right</strong>
                                                            <p>{currentExercise.hint || 'Try again! Check the syntax and format.'}</p>
                                                        </div>
                                                    </>
                                                )}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="completion-card"
                                >
                                    <div className="completion-icon">
                                        <CheckCircle size={60} />
                                    </div>
                                    <h3>🎉 Lab Completed!</h3>
                                    <p>Excellent work! You've successfully completed the hands-on exercise for Module {moduleId}.</p>
                                    <div className="completion-stats">
                                        <div className="stat">
                                            <span className="stat-value">{exercise.interactiveSteps.length}</span>
                                            <span className="stat-label">Steps Completed</span>
                                        </div>
                                        <div className="stat">
                                            <span className="stat-value">100%</span>
                                            <span className="stat-label">Accuracy</span>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="quiz"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="quiz-container"
                        >
                            {!isQuizSubmitted ? (
                                <div className="quiz-questions">
                                    {exercise.quiz.questions.map((q, index) => (
                                        <div key={q.id} className="question-card">
                                            <div className="question-header">
                                                <span className="question-number">{index + 1}</span>
                                                <h4>{q.question}</h4>
                                            </div>
                                            <div className="options-grid">
                                                {q.options.map((option, optIndex) => (
                                                    <div
                                                        key={optIndex}
                                                        className={`option-card ${quizAnswers[q.id] === optIndex ? 'selected' : ''}`}
                                                        onClick={() => handleQuizSelect(q.id, optIndex)}
                                                    >
                                                        <div className="radio-circle">
                                                            {quizAnswers[q.id] === optIndex && <div className="radio-dot" />}
                                                        </div>
                                                        <span>{option}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                    <div className="quiz-footer">
                                        <button
                                            className="submit-quiz-btn"
                                            onClick={submitQuiz}
                                            disabled={Object.keys(quizAnswers).length !== exercise.quiz.questions.length}
                                        >
                                            Submit Answers <Award size={18} />
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="quiz-results">
                                    <div className="score-card">
                                        <div className="score-circle">
                                            <span className="score-value">{Math.round((quizScore / exercise.quiz.questions.length) * 100)}%</span>
                                            <span className="score-label">Score</span>
                                        </div>
                                        <div className="score-details">
                                            <h3>{quizScore === exercise.quiz.questions.length ? 'Perfect Score! 🏆' : 'Good Effort!'}</h3>
                                            <p>You got {quizScore} out of {exercise.quiz.questions.length} questions correct.</p>
                                            <button className="retry-btn" onClick={resetQuiz}>
                                                <RefreshCcw size={16} /> Retry Quiz
                                            </button>
                                        </div>
                                    </div>

                                    <div className="answers-review">
                                        {exercise.quiz.questions.map((q, index) => (
                                            <div key={q.id} className={`review-card ${quizAnswers[q.id] === q.correctAnswer ? 'correct' : 'incorrect'}`}>
                                                <div className="review-header">
                                                    <span className="review-icon">
                                                        {quizAnswers[q.id] === q.correctAnswer ? <CheckCircle size={20} /> : <XCircle size={20} />}
                                                    </span>
                                                    <h4>{q.question}</h4>
                                                </div>
                                                <div className="review-explanation">
                                                    <p><strong>Correct Answer:</strong> {q.options[q.correctAnswer]}</p>
                                                    <p className="explanation-text"><Lightbulb size={14} /> {q.explanation}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}

export default InteractiveExercise

