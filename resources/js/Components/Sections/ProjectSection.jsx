import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/Components/data/projects';

export default function ProjectSection() {
    const [selectedId, setSelectedId] = useState(null);
    const selectedProject = projects.find(p => p.id === selectedId);

    return (
        <section id="projects" className="min-h-screen py-32 px-6 bg-transparent relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#7FFFD4]/5 blur-[150px] rounded-full -mr-64 -mt-64" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header Section */}
                <div className="text-center mb-24">
                    <motion.p className="text-[#7FFFD4] font-mono text-xs tracking-[0.5em] uppercase mb-4">
                        Portfolio Gallery
                    </motion.p>
                    <h2 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase italic">
                        My <span className="text-transparent" style={{ WebkitTextStroke: '1px #7FFFD4' }}>Works.</span>
                    </h2>
                </div>

                {/* Grid Layout - CUMA UNTUK KARTU */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project) => (
                        <motion.div 
                            key={project.id}
                            layoutId={`card-${project.id}`}
                            onClick={() => setSelectedId(project.id)}
                            className="group relative bg-[#0A0A0A] border border-white/10 rounded-[32px] overflow-hidden hover:border-[#7FFFD4]/50 transition-all duration-500 shadow-2xl cursor-pointer"
                        >
                            <div className="h-56 w-full overflow-hidden relative">
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                                <div className="absolute top-4 right-4 z-40">
                                    <span className="text-[9px] px-3 py-1 bg-black/80 backdrop-blur-md border border-[#7FFFD4]/30 rounded-full text-[#7FFFD4] font-mono tracking-widest italic">{project.date}</span>
                                </div>
                            </div>

                            <div className="p-8 space-y-5 relative z-10">
                                <span className="text-[#7FFFD4] font-mono text-[10px] tracking-[0.2em] uppercase bg-[#7FFFD4]/5 px-2 py-1 rounded">
                                    {project.category}
                                </span>
                                <h3 className="text-2xl font-bold text-white group-hover:text-[#7FFFD4] transition-colors">{project.title}</h3>
                                <p className="text-gray-400 text-sm line-clamp-2 italic font-light">"{project.desc}"</p>
                                <div className="pt-4 flex justify-end">
                                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-[#7FFFD4] group-hover:text-black transition-all">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17l9.2-9.2M17 17V7H7"/></svg>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* --- SECTION EXPERIENCE --- */}
<div className="max-w-7xl mx-auto mt-40 px-6"> {/* max-w-7xl biar lebarnya sama persis kyk grid project */}
    <div className="flex items-center gap-4 mb-16">
        <span className="text-[#7FFFD4] font-bold text-3xl tracking-tighter italic">//</span>
        <h2 className="text-4xl font-black text-white uppercase tracking-widest italic">Experience</h2>
    </div>

    <div className="space-y-24">
        {/* Puskesmas Babatan Item */}
        <div className="group relative border-b border-white/5 pb-16 transition-all duration-500">
            {/* Header: Title & Date nempel kiri-kanan secara proporsional */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
                <div className="space-y-2">
                    <h3 className="text-4xl md:text-5xl font-black text-white group-hover:text-[#7FFFD4] transition-colors uppercase italic tracking-tighter">
                        Data Entry
                    </h3>
                    <p className="text-[#7FFFD4] font-mono text-sm md:text-base uppercase tracking-[0.3em] opacity-90">
                        MUTU FASYANKES — Tangerang, Indonesia
                    </p>
                </div>
                
                {/* Status & Date di sisi kanan */}
                <div className="flex flex-col md:items-end gap-3">
                    <span className="px-3 py-1 border border-[#7FFFD4]/40 rounded-full text-[#7FFFD4] font-mono text-xs uppercase tracking-widest bg-[#7FFFD4]/5">
                        Freelance
                    </span>
                    <span className="text-gray-500 font-mono text-sm uppercase tracking-widest">
                        April — Desember 2025
                    </span>
                </div>
            </div>
            
            {/* Deskripsi: Dibuat lebih lebar biar seimbang sama judul yang gede */}
            <div className="max-w-5xl"> {/* Lebar deskripsi ditambahin biar gak kopong */}
                <p className="text-gray-400 text-base md:text-lg leading-relaxed font-light italic opacity-70 group-hover:opacity-100 transition-all duration-700 border-l-2 border-white/5 pl-8 group-hover:border-[#7FFFD4]/50">
                    Dalam menangani 3.100 data kepatuhan tenaga medis, saya membiasakan proses pengecekan dua kali sebelum final submission untuk memastikan setiap entri benar-benar akurat. Saya meninjau kembali kelengkapan dan konsistensi data agar sesuai dengan standar validasi portal Mutufasyankes, sehingga proses pelaporan berjalan lancar tanpa revisi dan selalu selesai tepat waktu.
                </p>
            </div>
        </div>
    </div>
</div>

            {/* --- MODAL DETAIL (DI LUAR GRID) --- */}
            <AnimatePresence>
                {selectedId && selectedProject && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6">
                        {/* Overlay Backdrop */}
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedId(null)}
                            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
                        />

                        {/* Modal Container */}
                        <motion.div 
                            layoutId={`card-${selectedId}`}
                            className="relative w-full max-w-5xl bg-[#0D0D0D] border border-white/10 rounded-[40px] overflow-hidden max-h-[90vh] flex flex-col shadow-[0_0_100px_rgba(0,0,0,1)] z-[110]"
                        >
                            {/* Close Button */}
                            <button 
                                onClick={() => setSelectedId(null)} 
                                className="absolute top-6 right-6 z-[120] w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white flex items-center justify-center hover:bg-[#7FFFD4] hover:text-black transition-all text-xl"
                            >
                                ✕
                            </button>

                                {/* SCROLLABLE AREA */}
<div className="overflow-y-auto no-scrollbar flex-1 pt-12 md:pt-16"> {/* Tambah padding atas di sini */}
    
    {/* 1. MEDIA HEADER (DOKUMEN / VIDEO / GAMBAR) */}
<div className="w-full bg-[#050505] flex items-center justify-center relative border-b border-white/5">
    {selectedProject.file ? (
        /* KONDISI 1: JIKA PDF */
        <div className="w-full h-[50vh] p-4 md:p-6">
            <iframe
                src={`${selectedProject.file}#toolbar=0&navpanes=0&view=FitH`}
                className="w-full h-full rounded-2xl border border-white/10 shadow-2xl bg-white"
                title={selectedProject.title}
            />
        </div>
    ) : selectedProject.video ? (
        /* KONDISI 2: JIKA VIDEO (Buat Prototype Figma lu) */
        <div className="w-full h-[50vh] p-4 md:p-6 flex items-center justify-center">
            <video 
                src={selectedProject.video}
                className="w-full h-full object-contain rounded-2xl shadow-2xl border border-white/10"
                autoPlay 
                loop 
                muted 
                playsInline
            />
        </div>
    ) : (
        /* KONDISI 3: FALLBACK KE GAMBAR BIASA */
        <div className="p-10">
            <img 
                src={selectedProject.image} 
                className="w-full h-auto max-h-[45vh] object-contain rounded-2xl shadow-2xl border border-white/5" 
                alt={selectedProject.title} 
            />
        </div>
    )}
</div>

                                {/* 2. INSIGHT PANEL (PENJELASAN) */}
                                <div className="p-8 md:p-16 space-y-16 bg-gradient-to-b from-[#0D0D0D] to-black">
                                    
                                    {/* Title Section */}
                                    <div className="space-y-6">
                                        <div className="flex items-center gap-4">
                                            <span className="text-[#7FFFD4] font-mono text-[11px] uppercase tracking-[0.4em] font-bold bg-[#7FFFD4]/10 px-4 py-1.5 rounded-full border border-[#7FFFD4]/20">
                                                {selectedProject.category}
                                            </span>
                                            <span className="text-white/20 font-mono text-xs uppercase tracking-widest">{selectedProject.date}</span>
                                        </div>
                                        <h3 className="text-5xl md:text-7xl font-black text-white leading-[0.85] uppercase italic tracking-tighter">
                                            {selectedProject.title}
                                        </h3>
                                        <div className="flex flex-wrap gap-3 pt-4">
                                            {selectedProject.tech?.map(t => (
                                                <span key={t} className="text-[10px] font-mono text-gray-500 border border-white/10 px-3 py-1 rounded-lg">
                                                    {t}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Bento Grid: Challenge & Solution */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                        <div className="p-8 rounded-[40px] bg-red-500/[0.03] border border-red-500/10 space-y-4">
                                            <h4 className="text-red-400 font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-3">
                                                <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" /> The Challenge
                                            </h4>
                                            <p className="text-white/80 text-lg leading-relaxed italic font-light">"{selectedProject.challenge}"</p>
                                        </div>
                                        <div className="p-8 rounded-[40px] bg-[#7FFFD4]/[0.03] border border-[#7FFFD4]/10 space-y-4">
                                            <h4 className="text-[#7FFFD4] font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-3">
                                                <span className="w-2 h-2 bg-[#7FFFD4] rounded-full animate-pulse" /> The Magic Solution
                                            </h4>
                                            <p className="text-white/80 text-lg leading-relaxed italic font-light">"{selectedProject.solution}"</p>
                                        </div>
                                    </div>

                                    {/* Achievements List */}
                                    <div className="space-y-8">
                                        <h4 className="text-white/30 font-mono text-xs uppercase tracking-[0.5em] flex items-center gap-4">
                                            <span className="text-2xl">⚡</span> Key Achievements
                                        </h4>
                                        <div className="grid gap-4">
                                            {selectedProject.achievements?.map((item, i) => (
                                                <div key={i} className="flex gap-8 p-8 rounded-[32px] bg-white/[0.02] border border-white/5 items-center hover:bg-white/[0.05] transition-all group">
                                                    <span className="text-[#7FFFD4] font-mono text-lg opacity-30 group-hover:opacity-100">0{i+1}</span>
                                                    <p className="text-white/80 text-lg leading-snug group-hover:text-white transition-colors">{item}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Footer Recap */}
                                    <div className="flex flex-col md:flex-row gap-12 pt-16 border-t border-white/5 items-center">
                                        <div className="md:w-2/3">
                                            <h4 className="text-white/30 font-mono text-xs uppercase mb-4 tracking-widest">Project Summary</h4>
                                            <p className="text-gray-500 text-base italic leading-relaxed pl-6 border-l-2 border-[#7FFFD4]/20">
                                                {selectedProject.fullDesc || selectedProject.desc}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    );
}