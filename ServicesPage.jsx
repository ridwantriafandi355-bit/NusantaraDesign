import React, { useState, useEffect, useRef } from 'react';

const packages = [
    {
        name: 'Starter',
        price: '1.5 Jt',
        tagline: 'Tampil Profesional Sejak Awal',
        description: 'Cocok untuk Anda yang baru mulai dan butuh online presence yang kuat dengan desain visual premium.',
        features: [
            'Landing Page Visual',
            'Fokus Estetika & Branding',
            '1 Halaman Full Design',
            'Responsive Mobile & Desktop',
            'Revisi 2×',
        ],
        accent: '#c9a84c',
        popular: false,
    },
    {
        name: 'Premium',
        price: '4.5 Jt',
        tagline: 'Full System, Full Power',
        description: 'Solusi lengkap untuk bisnis yang butuh sistem digital serius — database, automasi, dan multi-halaman.',
        features: [
            'Full System Website',
            'Firebase Realtime Database',
            'WhatsApp Automation',
            'Multi-page (hingga 5 halaman)',
            'Custom Domain Setup',
            'Revisi Unlimited',
        ],
        accent: '#e2c060',
        popular: true,
    },
    {
        name: 'Elite',
        price: '8 Jt',
        tagline: 'Scale Beyond Limits',
        description: 'Paket ultimate — sistem lengkap ditambah strategi Meta Ads dan maintenance penuh selama 1 bulan.',
        features: [
            'Full System + Semua Fitur Premium',
            'Meta Ads Strategy & Setup',
            'Audience Targeting Optimization',
            'Maintenance 1 Bulan Penuh',
            'Priority Support 24/7',
            'Monthly Performance Report',
        ],
        accent: '#f5d87a',
        popular: false,
    },
];

const ServicesPage = ({ onSelectPackage, onBack }) => {
    const [visible, setVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <section
            id="services"
            ref={sectionRef}
            className="relative min-h-screen flex flex-col items-center justify-center px-6 py-28 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0d1a3a 0%, #0a0f2e 100%)' }}
        >
            {/* Decorative glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-[0.07]"
                    style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />
                <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-[0.05]"
                    style={{ background: 'radial-gradient(circle, #e2c060, transparent)' }} />
            </div>

            {/* Header */}
            <div className={`text-center mb-16 relative z-10 transition-all duration-700 ${visible ? 'animate-fade-in' : 'opacity-0'}`}>
                <div className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                    style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}>
                    ✦ Layanan Kami
                </div>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
                    Pilih Paket yang{' '}
                    <span style={{ background: 'linear-gradient(to right, #c9a84c, #e2c060)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Tepat untuk Anda
                    </span>
                </h2>
                <p className="text-sm md:text-base max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    Setiap bisnis punya kebutuhan berbeda. Pilih paket, klik, dan langsung mulai — tanpa drama.
                </p>
            </div>

            {/* Pricing Cards */}
            <div className={`w-full max-w-6xl relative z-10 flex flex-col lg:flex-row items-stretch gap-8 transition-all duration-700 delay-200 ${visible ? 'animate-slide-up' : 'opacity-0 translate-y-16'}`}>
                {packages.map((pkg, index) => (
                    <PricingCard
                        key={pkg.name}
                        pkg={pkg}
                        index={index}
                        onSelect={() => onSelectPackage(pkg.name)}
                    />
                ))}
            </div>

            {/* Back hint */}
            <button
                onClick={onBack}
                className="mt-14 text-sm font-medium transition-colors relative z-10"
                style={{ color: 'rgba(255,255,255,0.35)' }}
                onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.35)')}
            >
                ← Kembali ke Beranda
            </button>
        </section>
    );
};

const PricingCard = ({ pkg, index, onSelect }) => {
    const [hovered, setHovered] = useState(false);

    return (
        <div
            onClick={onSelect}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            className="flex-1 rounded-[2rem] p-8 flex flex-col cursor-pointer transition-all duration-400 relative"
            style={{
                background: pkg.popular
                    ? 'rgba(201,168,76,0.06)'
                    : 'rgba(255,255,255,0.04)',
                backdropFilter: 'blur(20px)',
                border: pkg.popular
                    ? '1.5px solid rgba(201,168,76,0.35)'
                    : '1px solid rgba(255,255,255,0.08)',
                boxShadow: hovered
                    ? '0 0 20px rgba(255,255,255,0.3)'
                    : '0 8px 32px rgba(0,0,0,0.3)',
                transform: hovered ? 'scale(1.05)' : 'scale(1)',
            }}
        >
            {/* Popular badge */}
            {pkg.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
                    style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)', color: '#0a0f2e' }}>
                    Most Popular
                </div>
            )}

            {/* Package name */}
            <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: pkg.accent }}>
                    {pkg.name}
                </p>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-1">
                    {pkg.price}
                </h3>
                <p className="text-sm font-medium" style={{ color: 'rgba(255,255,255,0.5)' }}>
                    {pkg.tagline}
                </p>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed mb-8" style={{ color: 'rgba(255,255,255,0.4)' }}>
                {pkg.description}
            </p>

            {/* Features */}
            <div className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                    <div key={f} className="flex items-start gap-3">
                        <span className="mt-0.5 text-xs" style={{ color: pkg.accent }}>✦</span>
                        <span className="text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>{f}</span>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <button
                className="w-full py-3.5 rounded-xl text-sm font-bold transition-all duration-300"
                style={{
                    background: pkg.popular
                        ? 'linear-gradient(135deg, #c9a84c, #e2c060)'
                        : 'rgba(255,255,255,0.06)',
                    color: pkg.popular ? '#0a0f2e' : 'rgba(255,255,255,0.7)',
                    border: pkg.popular ? 'none' : '1px solid rgba(255,255,255,0.1)',
                }}
            >
                Pilih {pkg.name} →
            </button>
        </div>
    );
};

export default ServicesPage;
