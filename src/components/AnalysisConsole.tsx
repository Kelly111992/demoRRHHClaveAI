import { useState, useEffect } from 'react';
import { Bot, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { agentThoughts } from '../data/mockData';

interface AnalysisConsoleProps {
    onComplete: () => void;
}

export function AnalysisConsole({ onComplete }: AnalysisConsoleProps) {
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const [completedSteps, setCompletedSteps] = useState<number[]>([]);

    useEffect(() => {
        if (currentStepIndex < agentThoughts.length) {
            const timeout = setTimeout(() => {
                setCompletedSteps((prev) => [...prev, agentThoughts[currentStepIndex].id]);
                setCurrentStepIndex((prev) => prev + 1);
            }, 1500 + Math.random() * 1000); // 1.5s - 2.5s por paso para dar sensación de trabajo real

            return () => clearTimeout(timeout);
        } else {
            setTimeout(onComplete, 1000);
        }
    }, [currentStepIndex, onComplete]);

    const progress = (completedSteps.length / agentThoughts.length) * 100;

    return (
        <div className="w-full max-w-4xl mx-auto space-y-8 glass-card border-none bg-black/40 backdrop-blur-2xl p-8 rounded-3xl relative overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">

            {/* Background Grid Animation */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none opacity-20" />

            {/* Header */}
            <div className="flex items-center justify-between mb-8 relative z-10">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)] animate-pulse-slow">
                        <Bot className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-white tracking-tight">SmartFilter AI <span className="text-blue-500 text-sm font-normal ml-2">v2026.1</span></h2>
                        <p className="text-zinc-500 text-sm flex items-center gap-2">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                            Procesando Neural Engine
                        </p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="text-xs text-zinc-500 font-mono">THREADS: 12</p>
                    <p className="text-xs text-zinc-500 font-mono">LATENCY: 12ms</p>
                </div>
            </div>

            {/* Console Output */}
            <div className="relative font-mono text-sm bg-black/50 rounded-xl p-6 border border-white/10 h-[320px] overflow-hidden shadow-inner">
                {/* Scan line effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-500/5 to-transparent h-[10px] w-full animate-[scan_2s_linear_infinite]" style={{ top: '0%' }} />

                <div className="space-y-4 relative z-10">
                    <AnimatePresence mode='popLayout'>
                        {completedSteps.map((id) => {
                            const step = agentThoughts.find(t => t.id === id);
                            if (!step) return null;

                            return (
                                <motion.div
                                    key={step.id}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex items-center gap-3 text-green-400"
                                >
                                    <Check size={16} className="text-green-500" />
                                    <span className="text-zinc-300">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
                                    <span className="w-full truncate">{step.text}</span>
                                </motion.div>
                            );
                        })}

                        {currentStepIndex < agentThoughts.length && (
                            <motion.div
                                key="current"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex items-center gap-3 text-blue-400"
                            >
                                <Loader2 size={16} className="animate-spin" />
                                <span className="animate-pulse font-bold">{agentThoughts[currentStepIndex].text}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2 relative z-10">
                <div className="flex justify-between text-xs font-semibold text-zinc-400">
                    <span>PROGRESO DE ANÁLISIS</span>
                    <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden border border-white/5">
                    <motion.div
                        className="h-full bg-gradient-to-r from-blue-600 via-purple-500 to-indigo-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                        initial={{ width: "0%" }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                    />
                </div>
            </div>

        </div>
    );
}
