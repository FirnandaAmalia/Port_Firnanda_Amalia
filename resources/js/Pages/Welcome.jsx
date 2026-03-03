import { Head } from '@inertiajs/react';
import React, { useRef, useMemo, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { motion, useSpring, AnimatePresence } from 'framer-motion';
import AboutSection from '../Components/Sections/AboutSection';
import ProjectSection from '../Components/Sections/ProjectSection'; // Tambahin Section satu lagi di sini
import OrganizationSection from '../Components/Sections/OrganizationSection'; 
import CertificateSection from '../Components/Sections/CertificateSection';
import Navbar from '../Components/Navbar';

// Import Komponen yang sudah dipindah ke folder Components
import ProfileCard from '../Components/ProfileCard';

export default function Welcome() {
    return (
        // Ganti overflow-hidden jadi overflow-x-hidden biar BISA SCROLL ke bawah
        <div className="bg-[#050505] min-h-screen text-white selection:bg-[#7FFFD4] selection:text-black overflow-x-hidden relative scroll-smooth">
            <Head title="Firnanda Amalia - Portfolio" />
            
            <FilmGrain />
            <CustomCursor />
            <RippleEffect />

            {/* TAMBAHKAN NAVBAR DI SINI */}
            <Navbar />
            
            {/* Background 3D - Tetap Fixed di belakang */}
            <div className="fixed inset-0 z-0 bg-[#050505]">
                <Canvas dpr={[1, 2]}>
                    <PerspectiveCamera makeDefault position={[0, 0, 12]} fov={50} />
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} intensity={2} color="#7FFFD4" />
                    <Suspense fallback={null}>
                        <ParticleSystem />
                        <FloatingShapes />
                        <HeroSphere />
                        <CustomGrid />
                    </Suspense>
                </Canvas>
            </div>

            {/* Content Layer - Semua Section ditaro di sini */}
            <div className="relative z-10">
                
                {/* 1. HERO SECTION (Konten Firnanda Amalia) */}
                <section id="home" className="min-h-screen w-full flex items-center justify-center px-6 py-20 lg:py-0">
                    <div className="flex flex-col lg:flex-row items-center justify-center max-w-[1400px] mx-auto gap-12 md:gap-16 lg:gap-32 mt-10">
                        <div className="w-full lg:w-auto flex flex-col items-center lg:items-start text-center lg:text-left z-30">
                            <motion.div className="font-mono text-[#7FFFD4] text-[10px] md:text-xs tracking-[0.5em] mb-4 uppercase opacity-80">
                                PORTFOLIO
                            </motion.div>
                            <motion.h1 className="text-[10vw] lg:text-[6vw] xl:text-[7vw] font-black leading-[0.9] tracking-tighter mix-blend-difference px-4 lg:px-0">
                                <TypewriterText text="FIRNANDA" delay={0.5} />
                                <br className="hidden lg:block" />
                                <span className="text-[#7FFFD4] drop-shadow-[0_0_30px_rgba(127,255,212,0.3)]">
                                    <TypewriterText text="AMALIA." delay={1.8} />
                                </span>
                            </motion.h1>
                            <div className="mt-8 flex items-center gap-4">
                                <span className="hidden lg:block w-12 h-[1px] bg-[#7FFFD4]/50"></span>
                                <p className="text-gray-400 font-mono text-[10px] md:text-xs tracking-[0.2em] uppercase">
                                    SCROLL TO DECODE MY JOURNEY
                                </p>
                            </div>
                        </div>

                        <motion.div className="w-full lg:w-auto flex justify-center items-center z-20">
                            <ProfileCard 
                                name="FIRNANDA AMALIA"
                                title="Profile Card"
                                handle="+62 853-1157-2582" 
                                avatarUrl="/img/cantik.jpeg" 
                                onContactClick={() => window.open('https://www.linkedin.com/in/firnandaamalia', '_blank')}
                            />
                        </motion.div>
                    </div>
                </section>

                {/* 2. SECTION LAINNYA (DARI IMPORT) */}
                <section id="home"> ... </section>
                <AboutSection />
    <ProjectSection />
    <OrganizationSection />
    <CertificateSection />
</div>
        </div>
    );
}

const COLORS = {
    bg: "#050505",
    text: "#FFFFFF",
    accent: "#7FFFD4",
    grid: "#112222"
};

// --- FILM GRAIN OVERLAY ---
const FilmGrain = () => (
    <div className="fixed inset-0 pointer-events-none z-[99] opacity-[0.04]">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <filter id="noiseFilter">
                <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
    </div>
);

// --- PARTICLE SYSTEM (SWARM MODE) ---
function ParticleSystem() {
    const { mouse, viewport } = useThree();
    const points = useRef();
    
    // KUNCI jumlah partikel di angka yang aman buat HP & Desktop (misal 8000)
    // Jangan pake isMobile ? 5000 : 10000 karena bakal bikin error pas resize
    const count = 8000; 

    const [particles, velocities] = useMemo(() => {
        const p = new Float32Array(count * 3);
        const v = new Float32Array(count * 3);
        for (let i = 0; i < count; i++) {
            p[i * 3] = (Math.random() - 0.5) * 40;
            p[i * 3 + 1] = (Math.random() - 0.5) * 40;
            p[i * 3 + 2] = (Math.random() - 0.5) * 20;

            v[i * 3] = (Math.random() - 0.5) * 0.02;
            v[i * 3 + 1] = (Math.random() - 0.5) * 0.02;
            v[i * 3 + 2] = (Math.random() - 0.5) * 0.02;
        }
        return [p, v];
    }, []); // Array kosong biar cuma di-render SEKALI pas load

    const lastMouse = useRef({ x: 0, y: 0 });
    const isMoving = useRef(false);
    const timeoutRef = useRef();

    useFrame((state) => {
        const time = state.clock.getElapsedTime();
        if (!points.current) return;
        
        const positions = points.current.geometry.attributes.position.array;
        
        if (Math.abs(mouse.x - lastMouse.current.x) > 0.001 || Math.abs(mouse.y - lastMouse.current.y) > 0.001) {
            isMoving.current = true;
            clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => { isMoving.current = false; }, 500);
        }
        lastMouse.current = { x: mouse.x, y: mouse.y };

        const targetX = mouse.x * (viewport.width / 2);
        const targetY = mouse.y * (viewport.height / 2);

        for (let i = 0; i < count; i++) {
            const i3 = i * 3;
            if (isMoving.current) {
                const offsetIdx = i * 0.1;
                const localTargetX = targetX + Math.sin(offsetIdx) * 2;
                const localTargetY = targetY + Math.cos(offsetIdx) * 2;

                positions[i3] += (localTargetX - positions[i3]) * 0.05;
                positions[i3 + 1] += (localTargetY - positions[i3 + 1]) * 0.05;
                positions[i3 + 2] += (0 - positions[i3 + 2]) * 0.05;
            } else {
                positions[i3] += velocities[i3] + Math.sin(time + i) * 0.005;
                positions[i3 + 1] += velocities[i3 + 1] + Math.cos(time + i) * 0.005;
                positions[i3 + 2] += velocities[i3 + 2];

                if (Math.abs(positions[i3]) > 30) positions[i3] *= -0.9;
                if (Math.abs(positions[i3 + 1]) > 30) positions[i3 + 1] *= -0.9;
            }
        }
        points.current.geometry.attributes.position.needsUpdate = true;
        points.current.rotation.z = time * 0.05;
    });

    return (
        <points ref={points}>
            <bufferGeometry>
                <bufferAttribute
                    attach="attributes-position"
                    count={count}
                    array={particles}
                    itemSize={3}
                />
            </bufferGeometry>
            <pointsMaterial
                size={viewport.width < 5 ? 0.04 : 0.03} // Ukuran boleh beda, jumlah titik JANGAN
                color={COLORS.accent}
                transparent
                opacity={0.8}
                sizeAttenuation
                blending={THREE.AdditiveBlending}
            />
        </points>
    );
}

// --- WIREFRAME FLOATERS ---
function FloatingShapes() {
    const { mouse, viewport } = useThree();
    const group = useRef();
    const isMobile = viewport.width < 5;

    const shapes = useMemo(() => [
        { geo: new THREE.IcosahedronGeometry(1, 0), pos: [-6, 4, -2], speed: 0.5 },
        { geo: new THREE.OctahedronGeometry(1, 0), pos: [7, -3, -4], speed: 0.8 },
        { geo: new THREE.TorusGeometry(0.7, 0.2, 16, 32), pos: [-9, -5, -1], speed: 0.3 },
        { geo: new THREE.TetrahedronGeometry(1, 0), pos: [5, 5, -3], speed: 1.2 },
        { geo: new THREE.DodecahedronGeometry(1, 0), pos: [-3, -7, -5], speed: 0.6 },
        { geo: new THREE.TorusKnotGeometry(0.5, 0.15, 64, 8), pos: [9, 6, -2], speed: 0.9 },
        { geo: new THREE.CylinderGeometry(0.5, 0.5, 1.2, 3), pos: [-8, 7, -4], speed: 1.5 },
        { geo: new THREE.BoxGeometry(0.8, 0.8, 0.8), pos: [3, -6, -3], speed: 0.4 }
    ], []);

    useFrame((state) => {
        if (!group.current) return;
        const t = state.clock.getElapsedTime();

        group.current.children.forEach((child, i) => {
            const factor = shapes[i].speed;
            const multiplier = isMobile ? 1.5 : 3;
            
            // Gerakan bebas (floating) saat kursor diam
            const floatingX = Math.sin(t * factor) * 0.5;
            const floatingY = Math.cos(t * factor) * 0.5;

            child.position.x = THREE.MathUtils.lerp(child.position.x, shapes[i].pos[0] + (mouse.x * multiplier * factor) + floatingX, 0.05);
            child.position.y = THREE.MathUtils.lerp(child.position.y, shapes[i].pos[1] + (mouse.y * multiplier * factor) + floatingY, 0.05);
            child.rotation.x += 0.005;
            child.rotation.y += 0.005;
        });
    });

    return (
        <group ref={group}>
            {shapes.map((item, i) => (
                <mesh key={i} geometry={item.geo} position={item.pos} scale={isMobile ? 0.6 : 1}>
                    <meshBasicMaterial color={COLORS.accent} wireframe transparent opacity={0.1} />
                </mesh>
            ))}
        </group>
    );
}

// --- HERO PULSE SPHERE ---
function HeroSphere() {
    const mesh = useRef();
    const { mouse, viewport } = useThree();
    const isMobile = viewport.width < 5;

    useFrame((state) => {
        if (!mesh.current) return;
        const t = state.clock.getElapsedTime();
        
        const idleX = Math.sin(t * 0.5) * 0.3;
        const idleY = Math.cos(t * 0.5) * 0.3;

        // --- POSISI IDEAL: KANAN BAWAH KARTU ---
        // Desktop: X (+8) pas di sisi kanan kartu, Y (-3.5) naikin dikit dari sebelumnya
        // Mobile: X (+1.5), Y (-7.5) biar gak nabrak footer
        const targetX = isMobile ? (mouse.x * 1.5) + 1.5 : (mouse.x * 2) + 8; 
        const targetY = isMobile ? (mouse.y * 1.5) - 7.5 : (mouse.y * 2) - 3.5; 
        
        mesh.current.position.x = THREE.MathUtils.lerp(mesh.current.position.x, targetX + idleX, 0.05);
        mesh.current.position.y = THREE.MathUtils.lerp(mesh.current.position.y, targetY + idleY, 0.05);
        
        mesh.current.rotation.z = t * 0.1;
    });

    return (
        <Sphere ref={mesh} args={[isMobile ? 0.8 : 1.1, 64, 64]}>
            <MeshDistortMaterial 
                color={COLORS.accent} 
                speed={2} // Gue pelanin dikit lagi biar lebih "deep"
                distort={0.4} 
                radius={1} 
                wireframe 
                opacity={0.15} 
                transparent 
            />
        </Sphere>
    );
}

// --- CUSTOM HORIZON GRID ---
function CustomGrid() {
    const gridRef = useRef();
    const lines = useMemo(() => {
        const l = [];
        for (let i = -50; i <= 50; i += 2) {
            l.push(new THREE.Vector3(i, 0, -50), new THREE.Vector3(i, 0, 50));
            l.push(new THREE.Vector3(-50, 0, i), new THREE.Vector3(50, 0, i));
        }
        return new THREE.BufferGeometry().setFromPoints(l);
    }, []);
    useFrame((state) => { 
        if (gridRef.current) gridRef.current.position.z = (state.clock.getElapsedTime() % 2); 
    });
    return (
        <lineSegments ref={gridRef} geometry={lines} position={[0, -7, 0]}>
            <lineBasicMaterial color={COLORS.accent} transparent opacity={0.05} />
        </lineSegments>
    );
}

// Welcome.jsx
const handleContact = () => {
    // Format WA: https://wa.me/kode_negara_nomor
    // Contoh: 628123456789 (Jangan pake + atau 0 di depan)
    const whatsappUrl = "https://wa.me/+6285311572582";
    window.open(whatsappUrl, '_blank');
};

// --- UI HELPERS ---
const RippleEffect = () => {
    const [ripples, setRipples] = useState([]);
    useEffect(() => {
        const handleClick = (e) => {
            const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
            setRipples(prev => [...prev, newRipple]);
            setTimeout(() => setRipples(prev => prev.filter(r => r.id !== newRipple.id)), 800);
        };
        window.addEventListener('mousedown', handleClick);
        return () => window.removeEventListener('mousedown', handleClick);
    }, []);
    return (
        <div className="fixed inset-0 pointer-events-none z-[100]">
            <AnimatePresence>
                {ripples.map(r => (
                    <motion.div key={r.id} initial={{ width: 0, height: 0, opacity: 0.8 }} animate={{ width: 300, height: 300, opacity: 0 }} exit={{ opacity: 0 }} style={{ left: r.x, top: r.y, translateX: '-50%', translateY: '-50%' }} className="absolute border border-[#7FFFD4] rounded-full shadow-[0_0_20px_rgba(127,255,212,0.3)]" transition={{ duration: 0.8 }} />
                ))}
            </AnimatePresence>
        </div>
    );
};

const CustomCursor = () => {
    const mouseX = useSpring(0, { stiffness: 1000, damping: 50 }); // Stiffness naikin dikit biar makin nempel
    const mouseY = useSpring(0, { stiffness: 1000, damping: 50 });
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        // Hanya tampilkan jika pakai mouse (bukan touch)
        const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;
        if (!isTouchDevice) setIsVisible(true);

        const move = (e) => {
            // Kita pake requestAnimationFrame biar posisinya super akurat sama refresh rate monitor
            requestAnimationFrame(() => {
                mouseX.set(e.clientX);
                mouseY.set(e.clientY);
            });
        };

        window.addEventListener('mousemove', move);
        // Tambahin listener resize biar kursor reset posisi pas layar ditarik-tarik (split screen)
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 1024) setIsVisible(false);
            else setIsVisible(true);
        });

        return () => {
            window.removeEventListener('mousemove', move);
            window.removeEventListener('resize', move);
        };
    }, [mouseX, mouseY]);

    if (!isVisible) return null;

    return (
        <>
            {/* Pake x dan y (transform) alih-alih top/left biar dapet hardware acceleration (GPU) */}
            <motion.div 
                style={{ x: mouseX, y: mouseY }} 
                className="fixed top-0 left-0 w-2 h-2 bg-[#7FFFD4] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 shadow-[0_0_15px_#7FFFD4]" 
            />
            <motion.div 
                style={{ x: mouseX, y: mouseY }} 
                className="fixed top-0 left-0 w-10 h-10 border border-[#7FFFD4] opacity-20 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2" 
            />
        </>
    );
};

const TypewriterText = ({ text, delay = 0, onComplete }) => {
    const [displayText, setDisplayText] = useState("");
    const [started, setStarted] = useState(false);

    useEffect(() => {
        // Timer buat nunggu giliran (delay)
        const startTimeout = setTimeout(() => {
            setStarted(true);
        }, delay * 1000);

        return () => clearTimeout(startTimeout);
    }, [delay]);

    useEffect(() => {
        if (!started) return;

        let i = 0;
        const timer = setInterval(() => {
            setDisplayText(text.substring(0, i));
            i++;
            if (i > text.length) {
                clearInterval(timer);
                if (onComplete) onComplete(); // Kasih tau kalau udah beres
            }
        }, 100); // Kecepatan ngetik per huruf

        return () => clearInterval(timer);
    }, [started, text, onComplete]);

    return (
        <span>
            {displayText}
            {/* Kursor kedip cuma muncul kalau lagi ngetik atau nunggu */}
            {(!started || displayText.length < text.length) && (
                <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="text-[#7FFFD4] ml-1"
                >
                    _
                </motion.span>
            )}
        </span>
    );
};
