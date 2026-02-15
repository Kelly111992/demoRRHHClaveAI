import React, { useRef, useState } from 'react';
import { UploadCloud } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface UploadSectionProps {
    onUpload: () => void;
}

export function UploadSection({ onUpload }: UploadSectionProps) {
    const [isDragOver, setIsDragOver] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(true);
    };

    const handleDragLeave = () => {
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragOver(false);
        onUpload();
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-2xl mx-auto"
        >
            <div
                className={cn(
                    "relative border-2 border-dashed rounded-3xl p-12 transition-all duration-500 cursor-pointer group overflow-hidden",
                    isDragOver
                        ? "border-blue-500 bg-blue-500/10 scale-[1.02] shadow-[0_0_30px_rgba(59,130,246,0.2)]"
                        : "border-zinc-800 hover:border-zinc-700 bg-black/20 hover:bg-black/40"
                )}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                {/* Fondo animado sutil */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl" />

                <input
                    type="file"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={onUpload}
                    accept=".pdf,.docx,.txt"
                />

                <div className="flex flex-col items-center justify-center text-center relative z-10">
                    <div className={cn(
                        "w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center mb-6 shadow-2xl transition-transform duration-500 group-hover:scale-110 group-hover:border-blue-500/30",
                        isDragOver && "animate-bounce"
                    )}>
                        <UploadCloud className={cn("w-10 h-10 text-zinc-400 group-hover:text-blue-400 transition-colors", isDragOver && "text-blue-500")} />
                    </div>

                    <h3 className="text-2xl font-bold mb-3 text-white tracking-tight">
                        Sube el CV del Candidato
                    </h3>
                    <p className="text-zinc-500 max-w-sm mx-auto mb-8">
                        Arrastra el archivo PDF o DOCX aquí para analizarlo con <span className="text-blue-400 font-semibold">SmartFilter AI</span>.
                    </p>

                    <div className="flex gap-4">
                        <button className="bg-white text-black px-6 py-2.5 rounded-full font-semibold hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5 active:scale-95">
                            Seleccionar Archivo
                        </button>
                        <button
                            onClick={(e) => { e.stopPropagation(); }}
                            className="px-6 py-2.5 rounded-full border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors font-medium"
                        >
                            Usar Demo CV
                        </button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
