import { motion } from 'framer-motion';
import { BrainCircuit, ExternalLink } from 'lucide-react';
import { candidateProfile } from '../data/mockData';

export function CandidateCard({ onShowReasoning }: { onShowReasoning: () => void }) {
    const { name, role, experience, stack, score, matchLevel, salary_expectation, cultural_fit } = candidateProfile;

    const scoreColor = score >= 90 ? 'text-green-400' : score >= 75 ? 'text-yellow-400' : 'text-red-400';
    const scoreBorder = score >= 90 ? 'border-green-500' : score >= 75 ? 'border-yellow-500' : 'border-red-500';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-8 relative overflow-hidden group hover:shadow-[0_0_40px_rgba(59,130,246,0.15)] transition-all duration-500"
        >
            <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                <ExternalLink size={20} className="text-zinc-500 hover:text-white cursor-pointer" />
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-start">
                {/* Avatar & Score */}
                <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                        <div className={`w-32 h-32 rounded-full border-4 ${scoreBorder} p-1 relative z-10 bg-zinc-900`}>
                            <img
                                src={`https://ui-avatars.com/api/?name=${name}&background=0D8ABC&color=fff&size=128`}
                                alt={name}
                                className="w-full h-full rounded-full object-cover"
                            />
                        </div>
                        {/* Glowing score ring effect */}
                        <div className={`absolute inset-0 rounded-full blur-xl opacity-40 ${scoreColor.replace('text-', 'bg-')}`} />

                        <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-zinc-900 px-3 py-1 rounded-full border border-zinc-700 shadow-lg z-20 whitespace-nowrap">
                            <span className={`font-bold ${scoreColor}`}>{score}/100</span>
                        </div>
                    </div>

                    <div className="text-center mt-2">
                        <h3 className="text-xl font-bold text-white">{name}</h3>
                        <p className="text-sm text-zinc-400">{role}</p>
                    </div>
                </div>

                {/* Details */}
                <div className="flex-1 space-y-6 w-full">
                    <div className="grid grid-cols-2 gap-4">
                        <DetailItem label="Experiencia" value={experience} />
                        <DetailItem label="Match Cultural" value={cultural_fit} highlight />
                        <DetailItem label="Expectativa Salarial" value={salary_expectation} />
                        <DetailItem label="Nivel Match" value={matchLevel} color={scoreColor} />
                    </div>

                    <div>
                        <label className="text-xs text-zinc-500 uppercase tracking-wider font-semibold mb-2 block">Tech Stack Detectado</label>
                        <div className="flex flex-wrap gap-2">
                            {stack.map((tech) => (
                                <span key={tech} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-300 hover:bg-white/10 transition-colors cursor-default">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>

                    <div className="pt-4 border-t border-white/5 flex gap-4">
                        <button
                            onClick={onShowReasoning}
                            className="flex-1 btn-glass flex items-center justify-center gap-2 group/btn"
                        >
                            <BrainCircuit size={18} className="group-hover/btn:text-blue-400 transition-colors" />
                            <span>Ver Razonamiento IA</span>
                        </button>

                        <button className="flex-1 btn-primary shadow-[0_0_20px_rgba(37,99,235,0.4)] animate-pulse-slow">
                            Agendar Entrevista
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function DetailItem({ label, value, highlight = false, color }: { label: string, value: string, highlight?: boolean, color?: string }) {
    return (
        <div className="bg-white/5 p-3 rounded-lg border border-white/5">
            <p className="text-xs text-zinc-500 mb-1">{label}</p>
            <p className={`font-semibold ${color ? color : highlight ? 'text-blue-400' : 'text-zinc-200'}`}>{value}</p>
        </div>
    )
}
