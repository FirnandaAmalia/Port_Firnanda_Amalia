import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');

    const menuItems = [
        { name: 'HOME', id: 'home' },
        { name: 'ABOUT', id: 'about' },
        { name: 'PROJECTS', id: 'projects' },
        { name: 'ORGANIZATION', id: 'organization' },
        { name: 'CERTIFICATE', id: 'certificates' },
    ];

    // --- LOGIC SCROLL SPY ---
    useEffect(() => {
        const observerOptions = {
            root: null,
            rootMargin: '-40% 0px -40% 0px', // Aktif pas section di tengah layar
            threshold: 0
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);
        
        // Ambil semua section yang punya ID sesuai menu
        menuItems.forEach((item) => {
            const el = document.getElementById(item.id);
            if (el) observer.observe(el);
        });

        return () => observer.disconnect();
    }, []);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* --- DESKTOP NAVBAR --- */}
<motion.nav 
    initial={{ y: -100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, delay: 1 }}
    // KUNCI TENGAH: fixed, top, inset-x-0 (left & right 0), mx-auto, w-max
    className="fixed top-10 inset-x-0 mx-auto z-[100] hidden md:block w-max"
>
    <div className="flex items-center justify-center gap-6 px-12 py-6 bg-black/80 backdrop-blur-3xl border border-[#7FFFD4]/30 rounded-full shadow-[0_0_60px_rgba(0,0,0,1)] min-w-[800px]">
        {menuItems.map((item) => (
            <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                // text-base (16px) biar GEDE beneran
                className={`flex-1 px-6 py-2 text-[16px] font-black font-mono tracking-[0.5em] transition-all duration-500 relative group uppercase text-center
                    ${activeSection === item.id ? 'text-[#7FFFD4]' : 'text-gray-400 hover:text-white'}`}
            >
                <span className="relative z-10">{item.name}</span>
                
                {/* Efek Cahaya Belakang (Glow) */}
                {activeSection === item.id && (
                    <motion.span 
                        layoutId="activeGlow"
                        className="absolute inset-0 bg-[#7FFFD4]/20 rounded-full -z-10 shadow-[0_0_30px_rgba(127,255,212,0.4)]"
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                )}
                
                {/* Garis bawah neon tebal */}
                <span className={`absolute bottom-[-6px] left-1/2 -translate-x-1/2 h-[4px] bg-[#7FFFD4] shadow-[0_0_20px_#7FFFD4] transition-all duration-300 
                    ${activeSection === item.id ? 'w-full' : 'w-0 group-hover:w-full'}`} 
                />
            </button>
        ))}
    </div>
</motion.nav>

            {/* --- MOBILE TOGGLE --- */}
            <div className="fixed top-6 right-6 z-[110] md:hidden">
                <button 
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-12 h-12 flex flex-col items-center justify-center gap-1.5 bg-[#7FFFD4] rounded-full shadow-[0_0_20px_rgba(127,255,212,0.4)] transition-transform active:scale-90"
                >
                    <motion.span animate={isOpen ? { rotate: 45, y: 7.5 } : { rotate: 0, y: 0 }} className="w-6 h-[2px] bg-black" />
                    <motion.span animate={isOpen ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-[2px] bg-black" />
                    <motion.span animate={isOpen ? { rotate: -45, y: -7.5 } : { rotate: 0, y: 0 }} className="w-6 h-[2px] bg-black" />
                </button>
            </div>

            {/* --- MOBILE MENU SIDEBAR --- */}
<AnimatePresence mode="wait">
    {isOpen && (
        <>
            {/* Overlay Gelap di luar Sidebar */}
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsOpen(false)}
                className="fixed inset-0 z-[105] bg-black/60 backdrop-blur-sm md:hidden"
            />

            {/* Sidebar-nya bray */}
            <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="fixed top-0 right-0 bottom-0 w-[70%] z-[110] bg-[#050505]/95 backdrop-blur-3xl border-l border-[#7FFFD4]/10 md:hidden flex flex-col p-8 shadow-[-20px_0_40px_rgba(0,0,0,0.8)]"
            >
                <div className="mt-20 flex flex-col gap-8">
                    {menuItems.map((item, i) => (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            onClick={() => scrollToSection(item.id)}
                            // text-lg (18px) biar pas di jempol tapi gak menuhi layar
                            className={`text-left text-lg font-bold tracking-[0.2em] uppercase transition-all duration-300 relative py-2
                                ${activeSection === item.id ? 'text-[#7FFFD4]' : 'text-white/40'}`}
                        >
                            <span className="relative inline-block">
                                {item.name}
                                
                                {/* Indikator Aktif yang Smooth */}
                                <AnimatePresence>
                                    {activeSection === item.id && (
                                        <motion.span 
                                            layoutId="mobileActiveIndicator"
                                            initial={{ opacity: 0, scaleX: 0 }}
                                            animate={{ opacity: 1, scaleX: 1 }}
                                            exit={{ opacity: 0, scaleX: 0 }}
                                            className="absolute -bottom-1 left-0 w-full h-[2px] bg-[#7FFFD4] shadow-[0_0_10px_#7FFFD4] origin-left"
                                        />
                                    )}
                                </AnimatePresence>
                            </span>
                        </motion.button>
                    ))}
                </div>

                <div className="mt-auto border-t border-white/5 pt-6">
                    <p className="text-[10px] font-mono text-gray-600 tracking-[0.3em]">FIRNANDA AMALIA</p>
                </div>
            </motion.div>
        </>
    )}
</AnimatePresence>
        </>
    );
}