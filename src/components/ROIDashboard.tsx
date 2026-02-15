import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { Clock, TrendingUp, DollarSign } from 'lucide-react';
import { roiData } from '../data/mockData';

export function ROIDashboard() {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 border-blue-500/20 bg-gradient-to-br from-blue-900/10 to-transparent relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-4 bg-blue-500/10 rounded-bl-2xl border-l border-b border-blue-500/20">
                <TrendingUp size={20} className="text-blue-400" />
            </div>

            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <DollarSign size={20} className="text-green-500" />
                Impacto de Negocio (ROI)
            </h3>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-64">
                {/* Chart */}
                <div className="h-full w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={roiData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                            <CartesianGrid horizontal={false} stroke="#333" strokeDasharray="3 3" />
                            <XAxis type="number" hide />
                            <YAxis
                                dataKey="name"
                                type="category"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fill: '#a1a1aa', fontSize: 12 }}
                                width={80}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ backgroundColor: '#18181b', border: '1px solid #333', borderRadius: '8px' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={32}>
                                {roiData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.fill} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                {/* Stats */}
                <div className="flex flex-col justify-center gap-6 pl-4 border-l border-white/5">
                    <StatItem
                        label="Tiempo Ahorrado por CV"
                        value="44.5 min"
                        trend="+98%"
                        icon={<Clock size={16} className="text-blue-400" />}
                    />
                    <StatItem
                        label="Coste Operativo Reducido"
                        value="$15 / CV"
                        trend="-95%"
                        icon={<DollarSign size={16} className="text-green-400" />}
                    />

                    <div className="mt-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                        <p className="text-xs text-green-400 font-medium">
                            ✨ Proyección anual: $45,000 USD de ahorro.
                        </p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

function StatItem({ label, value, trend, icon }: { label: string, value: string, trend: string, icon: React.ReactNode }) {
    return (
        <div>
            <div className="flex items-center gap-2 mb-1">
                {icon}
                <span className="text-xs text-zinc-500 uppercase tracking-wide">{label}</span>
            </div>
            <div className="flex items-end gap-3">
                <span className="text-2xl font-bold text-white">{value}</span>
                <span className={`text-sm font-medium ${trend.startsWith('+') ? 'text-green-400' : 'text-blue-400'}`}>{trend}</span>
            </div>
        </div>
    )
}
