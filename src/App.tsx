import { useState } from 'react';
import { Layout } from './components/Layout';
import { UploadSection } from './components/UploadSection';
import { AnalysisConsole } from './components/AnalysisConsole';
import { CandidateCard } from './components/CandidateCard';
import { ROIDashboard } from './components/ROIDashboard';
import { AnimatePresence, motion } from 'framer-motion';
import { X, BrainCircuit } from 'lucide-react'; // Updated lucide-react imports based on usage
import './index.css';

function App() {
  const [status, setStatus] = useState<'idle' | 'analyzing' | 'complete'>('idle');
  const [showReasoning, setShowReasoning] = useState(false);

  const startAnalysis = () => {
    setStatus('analyzing');
  };

  const completeAnalysis = () => {
    setStatus('complete');
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto space-y-12 pb-20">

        {/* Header Section */}
        <div className="text-center space-y-4 pt-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-extrabold tracking-tight text-white"
          >
            SmartFilter <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">AI</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-zinc-400 max-w-2xl mx-auto"
          >
            El sistema de triaje inteligente que reduce tu tiempo de contratación en un <span className="text-white font-bold">98%</span>.
          </motion.p>
        </div>

        {/* Main Interaction Area */}
        <div className="min-h-[400px] relative">
          <AnimatePresence mode="wait">
            {status === 'idle' && (
              <motion.div
                key="upload"
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <UploadSection onUpload={startAnalysis} />
              </motion.div>
            )}

            {status === 'analyzing' && (
              <motion.div
                key="console"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -20 }}
              >
                <AnalysisConsole onComplete={completeAnalysis} />
              </motion.div>
            )}

            {status === 'complete' && (
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-3 gap-8"
              >
                <div className="lg:col-span-2">
                  <CandidateCard onShowReasoning={() => setShowReasoning(true)} />
                </div>
                <div className="lg:col-span-1">
                  <ROIDashboard />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* Reasoning Modal */}
      <AnimatePresence>
        {showReasoning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowReasoning(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-white/10 p-8 rounded-2xl max-w-lg w-full shadow-2xl relative"
            >
              <button
                onClick={() => setShowReasoning(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <div className="flex items-center gap-3 mb-6">
                <BrainCircuit size={18} className="group-hover/btn:text-blue-400 transition-colors" />
                <h3 className="text-2xl font-bold text-white">Razonamiento de la IA</h3>
              </div>

              <div className="space-y-4">
                <div className="bg-blue-500/10 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <p className="text-blue-200 font-medium">Score Total: 92/100 (Excelente Match)</p>
                </div>

                <ul className="space-y-3">
                  <li className="flex gap-3 text-zinc-300">
                    <span className="text-green-500">✓</span>
                    Experiencia en React supera el requerimiento mínimo (8 años vs 5 requeridos).
                  </li>
                  <li className="flex gap-3 text-zinc-300">
                    <span className="text-green-500">✓</span>
                    Historial probado en arquitecturas AWS escalables.
                  </li>
                  <li className="flex gap-3 text-zinc-300">
                    <span className="text-green-500">✓</span>
                    Rango salarial ($4.5k) se ajusta perfectamente al presupuesto ($4k-$6k).
                  </li>
                  <li className="flex gap-3 text-zinc-300">
                    <span className="text-green-500">✓</span>
                    Perfil de liderazgo técnico detectado en sección de "Logros".
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
                <button
                  onClick={() => setShowReasoning(false)}
                  className="w-full py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}

export default App;
