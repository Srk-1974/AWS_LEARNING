import React from 'react'
import { motion } from 'framer-motion'

const SimulationVisualizer = ({ steps }) => {
    return (
        <div className="sim-canvas">
            <div className="nodes-container">
                {steps.map((step, i) => (
                    <React.Fragment key={i}>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.3 }}
                            className="node-wrapper"
                        >
                            <div className="node-glow"></div>
                            <div className="node">
                                <div className="node-label">{step.label}</div>
                                <div className="node-detail">{step.detail}</div>
                            </div>
                        </motion.div>
                        {i < steps.length - 1 && (
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: 60 }}
                                transition={{ delay: i * 0.3 + 0.15, duration: 0.5 }}
                                className="connector-line"
                            >
                                <div className="pulse-dot"></div>
                            </motion.div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
    )
}

export default SimulationVisualizer
