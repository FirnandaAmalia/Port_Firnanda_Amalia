import React from 'react';
import { motion } from 'framer-motion';

const organizations = [
    {
        id: "01",
        role: "Internship Organisasi Humanis",
        name: "Staff Divisi Pendidikan dan Pengembangan Wawasan",
        period: "Juni - November 2024",
        tags: ["Leadership", "Program Coordination", "Data Documentation"],
        description: "Selama periode magang, saya berperan aktif dalam menyusun laporan administrasi kegiatan dan notulensi rapat untuk mendukung efisiensi program kerja divisi.",
        // TAMBAHIN ARRAY FOTO DISINI BRAY
        photos: [
            "/img/ggg.jpeg", 
            "/img/stud.jpeg",
            "/img/adlaah.jpeg",
            "/img/humanis.jpeg",
            "/img/hhh.jpeg"
        ]
    },
    {
        id: "02",
        role: "CodeHub",
        name: "Staff Divisi Pendidikan dan Pengembangan Wawasan",
        period: "2022 — 2023",
        tags: ["Networking", "Communication", "Event Management"],
        description: "Bertugas sebagai Koordinator Divisi Acara dalam kegiatan Seminar Code Summit dengan tema Menuju Masa Depan Kolaboratif: AI Sebagai Pendukung, Bukan Ancaman yang diselenggarakan di Universitas Esa Unggul Kampus Tangerang pada tanggal 9 Juli 2025, memimpin tim dalam perencanaan konsep dan eksekusi teknis seminar hybrid dengan lebih dari 100 peserta, memastikan koordinasi tim, kesiapan teknis, dan kelancaran operasional acara.",
        photos: [
            "/img/codesummit.jpeg",
            "/img/peserta.jpeg",
            "/img/ms.jpeg",
            "/img/anu.jpeg",
        ]
    },
    {
        id: "03",
        role: "Badan Eksekutif Mahasiswa (BEM)",
        name: "Staff Minat Bakat Departemen Pengembangan Kapasitas Mahasiswa BEM FASILKOM",
        period: "202",
        tags: ["Networking", "Communication", "Event Planning"],
        description: "Staff Acara Leadership Training Program dengan tema Katalisator Aksi: Gerakan Gagasan, Wujudkan Perubahan pada tanggal 14 - 15 November 2025: menyusun rundown, merancang games yang efektif, membantu persiapan teknis sebelum acara, serta mendukung koordinasi dan kelancaran pelaksanaan kegiatan yang berjumlah 90 peserta.",
        photos: [
            "/img/ltppp.jpeg",
            "/img/ltp.jpeg",
            "/img/ltpp.jpeg"
        ]
    }
];

export default function OrganizationSection() {
    return (
        <section id="organization" className="py-32 px-6 bg-transparent relative overflow-hidden">
            <div className="absolute top-1/4 -right-20 w-96 h-96 bg-[#7FFFD4]/5 blur-[120px] rounded-full" />
            
            <div className="max-w-6xl mx-auto relative z-10">
                <div className="flex flex-col mb-20">
                    <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="flex items-center gap-4 mb-4">
                        <span className="text-[#7FFFD4] font-mono text-lg font-bold">//</span>
                        <h2 className="text-sm font-mono text-[#7FFFD4] uppercase tracking-[0.5em]">Affiliations</h2>
                    </motion.div>
                    <h2 className="text-5xl md:text-7xl font-black text-white uppercase italic tracking-tighter">
                        Organization<span className="text-[#7FFFD4]">.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 gap-16">
                    {organizations.map((org, index) => (
                        <motion.div 
                            key={org.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="group relative"
                        >
                            <span className="absolute -left-4 -top-12 text-[140px] font-black text-white/[0.02] select-none group-hover:text-[#7FFFD4]/5 transition-all duration-700">
                                {org.id}
                            </span>

                            <div className="relative p-8 md:p-12 rounded-[40px] bg-white/[0.01] border border-white/5 backdrop-blur-md hover:bg-white/[0.02] transition-all duration-500 shadow-2xl">
                                
                                {/* Info Utama */}
                                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
                                    <div className="lg:col-span-5 space-y-4">
                                        <span className="text-[#7FFFD4] font-mono text-xs font-bold tracking-widest uppercase bg-[#7FFFD4]/10 px-4 py-1 rounded-full">
                                            {org.period}
                                        </span>
                                        <h3 className="text-4xl font-black text-white uppercase italic tracking-tight group-hover:text-[#7FFFD4] transition-colors">
                                            {org.role}
                                        </h3>
                                        <p className="text-gray-500 font-mono text-xs uppercase tracking-[0.2em]">
                                            {org.name}
                                        </p>
                                    </div>
                                    <div className="lg:col-span-7">
                                        <p className="text-gray-400 text-lg font-light italic leading-relaxed border-l border-white/10 pl-8">
                                            "{org.description}"
                                        </p>
                                    </div>
                                </div>

                                {/* --- HORIZONTAL SCROLL DOCUMENTATION (Versi Compact) --- */}
<div className="relative mt-12 overflow-hidden">
    <div className="flex items-center gap-3 mb-6">
        <div className="h-[1px] w-8 bg-[#7FFFD4]/50"></div>
        <span className="text-[10px] font-mono text-[#7FFFD4] uppercase tracking-[0.4em] font-bold">
            Archive // Photo_Doc
        </span>
    </div>
    
    {/* Container Scroll - min-w gue set ke 280px biar gak kegedean bray */}
    <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide snap-x cursor-grab active:cursor-grabbing">
        {org.photos.map((photo, i) => (
            <motion.div 
                key={i}
                whileHover={{ y: -5, scale: 1.02 }}
                className="min-w-[240px] md:min-w-[280px] h-[160px] md:h-[180px] rounded-xl overflow-hidden bg-white/5 border border-white/10 snap-center relative group/img shadow-lg"
            >
                <img 
                    src={photo} 
                    alt="documentation" 
                    className="w-full h-full object-cover grayscale opacity-60 group-hover/img:grayscale-0 group-hover/img:opacity-100 transition-all duration-500"
                />
                
                {/* Overlay Text Tipis */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-0 group-hover/img:opacity-100 transition-all duration-300 p-4 flex flex-col justify-end">
                    <p className="text-[#7FFFD4] font-mono text-[9px] uppercase tracking-tighter italic">
                        View Doc_{org.id}.{i+1}
                    </p>
                </div>
            </motion.div>
        ))}
        
        {/* Spacer di akhir biar scrollnya gak kepentok */}
        <div className="min-w-[20px] h-full"></div>
    </div>

    {/* Custom Scroll Indicator yang lebih tipis */}
    <div className="absolute bottom-4 left-0 h-[1px] bg-white/5 w-full">
        <motion.div 
            className="h-[1.5px] bg-[#7FFFD4]/40"
            initial={{ width: "10%" }}
            whileInView={{ width: "30%" }}
            transition={{ duration: 1.5 }}
        />
    </div>
</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}