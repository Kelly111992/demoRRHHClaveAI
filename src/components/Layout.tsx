import React, { ReactNode } from 'react';
import { LayoutGrid, Users, BarChart3, Settings, Menu, Bell, Search, Bot } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

interface LayoutProps {
    children: ReactNode;
    brandName?: string;
}

export function Layout({ children, brandName = "Talentia Global Group" }: LayoutProps) {
    return (
        <div className="flex h-screen bg-[#09090b] text-zinc-100 overflow-hidden font-sans selection:bg-blue-500/30">
            {/* Sidebar Glassmorphism */}
            <aside className="w-20 lg:w-64 border-r border-white/5 bg-black/20 backdrop-blur-xl flex flex-col justify-between hidden md:flex transition-all duration-300">
                <div>
                    <div className="h-20 flex items-center px-6 border-b border-white/5">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className="absolute inset-0 bg-blue-500 blur-lg opacity-40 animate-pulse"></div>
                                <Bot className="w-8 h-8 text-blue-400 relative z-10" />
                            </div>
                            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent hidden lg:block">
                                SmartFilter
                                <span className="text-xs ml-1 text-blue-400 font-normal">AI</span>
                            </span>
                        </div>
                    </div>

                    <nav className="mt-8 px-4 space-y-2">
                        <NavItem icon={<LayoutGrid size={20} />} label="Dashboard" active />
                        <NavItem icon={<Users size={20} />} label="Candidatos" />
                        <NavItem icon={<BarChart3 size={20} />} label="Analíticas" />
                        <NavItem icon={<Settings size={20} />} label="Configuración" />
                    </nav>
                </div>

                <div className="p-4 border-t border-white/5">
                    <div className="glass-card p-3 rounded-xl bg-gradient-to-br from-white/5 to-transparent flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 flex items-center justify-center text-xs font-bold">
                            TG
                        </div>
                        <div className="hidden lg:block overflow-hidden">
                            <p className="text-sm font-medium truncate">{brandName}</p>
                            <p className="text-xs text-zinc-500">Enterprise Plan</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col overflow-hidden relative">
                {/* Top Header */}
                <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/20 backdrop-blur-sm z-10">
                    <div className="flex items-center gap-4 lg:hidden">
                        <Menu className="text-zinc-400" />
                        <span className="font-bold">SmartFilter AI</span>
                    </div>

                    <div className="hidden lg:flex items-center gap-2 text-sm text-zinc-400 bg-white/5 px-3 py-1.5 rounded-full border border-white/5 w-96">
                        <Search size={14} />
                        <span className="opacity-50">Buscar candidato, skill o ID...</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative cursor-pointer hover:bg-white/5 p-2 rounded-full transition-colors">
                            <Bell size={20} className="text-zinc-400" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 overflow-hidden">
                            <img src="https://ui-avatars.com/api/?name=HR+Manager&background=random" alt="User" />
                        </div>
                    </div>
                </header>

                {/* Scrollable Area */}
                <div className="flex-1 overflow-y-auto p-4 lg:p-8 space-y-8 relative">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavItem({ icon, label, active = false }: { icon: ReactNode, label: string, active?: boolean }) {
    return (
        <button
            className={cn(
                "flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm font-medium transition-all group",
                active
                    ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.1)]"
                    : "text-zinc-400 hover:text-white hover:bg-white/5"
            )}
        >
            <span className={cn("group-hover:scale-110 transition-transform duration-300", active && "text-blue-400")}>{icon}</span>
            <span className="hidden lg:block">{label}</span>
            {active && <motion.div layoutId="active-pill" className="absolute right-0 w-1 h-6 bg-blue-500 rounded-l-full" />}
        </button>
    );
}
