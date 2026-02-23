import React, { useEffect, useRef, useState } from 'react';

const ContentSection = () => {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.15 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const services = [
        { icon: '💻', title: 'Custom Web Development', desc: 'Bukan template biasa. Kami bangun website dari nol — cepat, scalable, dan dioptimalkan untuk konversi.' },
        { icon: '🗄️', title: 'Database Integration', desc: 'Sistem backend yang solid: Firebase, Supabase, atau custom API. Data Anda terstruktur, aman, dan real-time.' },
        { icon: '📣', title: 'Meta Ads Setup & Strategy', desc: 'Iklan yang bukan bakar uang — kami setup targeting, creative, dan funnel yang terbukti menghasilkan leads.' },
    ];

    return (
        <section
            id="services"
            ref={sectionRef}
            className="relative py-24 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0d1a3a 0%, #0a1628 100%)' }}
        >
            {/* Decorative background elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-5"
                style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', transform: 'translate(30%, -30%)' }} />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-5"
                style={{ background: 'radial-gradient(circle, #c9a84c, transparent)', transform: 'translate(-30%, 30%)' }} />

            <div className="max-w-7xl mx-auto">
                {/* ─── SPLIT LAYOUT ─── */}
                <div
                    className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                        }`}
                >
                    {/* RIGHT: Image — comes first on mobile */}
                    <div className="order-1 lg:order-2">
                        <div
                            className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden"
                            style={{
                                boxShadow: '0 30px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(201,168,76,0.1)',
                            }}
                        >
                            {/* Gradient image placeholder with glass effect */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: 'linear-gradient(135deg, #0d1a3a 0%, #1a2a5e 40%, #0a1628 100%)',
                                }}
                            />
                            {/* Decorative interior scene */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-8xl mb-4 opacity-30">🌐</div>
                                    <div className="flex gap-4 justify-center opacity-20">
                                        <span className="text-5xl">⚡</span>
                                        <span className="text-5xl">📊</span>
                                        <span className="text-5xl">🚀</span>
                                    </div>
                                </div>
                            </div>
                            {/* Gold shimmer overlay */}
                            <div
                                className="absolute inset-0"
                                style={{
                                    background: 'linear-gradient(135deg, rgba(201,168,76,0.03) 0%, transparent 60%, rgba(201,168,76,0.05) 100%)',
                                }}
                            />
                            {/* Corner badge */}
                            <div
                                className="absolute top-6 right-6 px-3 py-1.5 rounded-full text-xs font-bold"
                                style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c' }}
                            >
                                ✦ Premium
                            </div>
                        </div>
                    </div>

                    {/* LEFT: Text Content */}
                    <div className="order-2 lg:order-1">
                        <div
                            className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                            style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}
                        >
                            ✦ Tentang Kami
                        </div>

                        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight text-white mb-6">
                            Building Brands
                            <br />
                            <span style={{ background: 'linear-gradient(to right, #c9a84c, #e2c060)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                That Convert
                            </span>
                        </h2>

                        <p className="text-base leading-relaxed mb-4" style={{ color: 'rgba(255,255,255,0.55)' }}>
                            Kami adalah tim digital kreatif yang obsesif soal satu hal: pertumbuhan bisnis klien. Setiap pixel, setiap baris kode, setiap iklan — semua punya tujuan yang jelas.
                        </p>
                        <p className="text-base leading-relaxed mb-10" style={{ color: 'rgba(255,255,255,0.4)' }}>
                            Dengan track record 150+ website yang sukses diluncurkan, kami tahu persis apa yang membuat bisnis digital tumbuh — dan kami siap terapkan untuk Anda.
                        </p>

                        <button
                            className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full text-sm font-bold transition-all duration-300"
                            style={{
                                border: '1px solid rgba(201,168,76,0.4)',
                                color: '#c9a84c',
                                background: 'rgba(201,168,76,0.05)',
                            }}
                            onMouseEnter={e => {
                                e.currentTarget.style.background = 'rgba(201,168,76,0.15)';
                                e.currentTarget.style.borderColor = 'rgba(201,168,76,0.8)';
                            }}
                            onMouseLeave={e => {
                                e.currentTarget.style.background = 'rgba(201,168,76,0.05)';
                                e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)';
                            }}
                        >
                            Learn More
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* ─── SERVICE CARDS ─── */}
                <div
                    className={`transition-all duration-1000 delay-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
                        }`}
                >
                    <div className="text-center mb-12">
                        <div
                            className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                            style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}
                        >
                            ✦ Layanan Kami
                        </div>
                        <h3 className="text-2xl md:text-3xl font-extrabold text-white">What We Build For You</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {services.map((s, i) => (
                            <div
                                key={s.title}
                                className="group p-7 rounded-2xl transition-all duration-300 cursor-default"
                                style={{
                                    background: 'rgba(255,255,255,0.03)',
                                    border: '1px solid rgba(255,255,255,0.06)',
                                    transitionDelay: `${i * 100}ms`,
                                }}
                                onMouseEnter={e => {
                                    e.currentTarget.style.background = 'rgba(201,168,76,0.06)';
                                    e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)';
                                    e.currentTarget.style.transform = 'translateY(-4px)';
                                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.3)';
                                }}
                                onMouseLeave={e => {
                                    e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
                                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                            >
                                <div className="text-4xl mb-4">{s.icon}</div>
                                <h4 className="text-base font-bold text-white mb-2">{s.title}</h4>
                                <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.45)' }}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContentSection;
