import React from 'react';

// ── portfolioData: sumber kebenaran tunggal ──────────────────────────────────
// Cukup edit array ini untuk mengganti gambar dan judul proyek.
// Path gambar mengikuti pola /portofolio-N.jpg (taruh di folder /public)
const portfolioData = Array.from({ length: 10 }, (_, i) => ({
    id: i + 1,
    title: [
        'E-Commerce Fashion Store',
        'SaaS Dashboard UI',
        'Restaurant Booking App',
        'Digital Agency Website',
        'Property Landing Page',
        'Fintech Mobile UI',
        'Startup Branding Kit',
        'Portfolio Architect',
        'Online Course Platform',
        'Brand Identity System',
    ][i],
    image: `/portofolio-${i + 1}.jpg`,
}));

// Metadata bento (ukuran grid + kategori + gradient fallback saat gambar kosong)
const bentoMeta = [
    { size: 'featured', category: 'E-Commerce', gradient: 'linear-gradient(135deg, #0a0f2e 0%, #1a2a5e 50%, #0f3460 100%)', icon: '🛒' },
    { size: 'tall', category: 'SaaS / UI', gradient: 'linear-gradient(160deg, #2d1b69 0%, #11998e 100%)', icon: '📊' },
    { size: 'std', category: 'F&B App', gradient: 'linear-gradient(135deg, #0a1628 0%, #1a3a2e 100%)', icon: '🍽️' },
    { size: 'wide', category: 'Agency Site', gradient: 'linear-gradient(135deg, #1e3c72 0%, #2a5298 100%)', icon: '🚀' },
    { size: 'std', category: 'Property', gradient: 'linear-gradient(135deg, #3d0c02 0%, #6d1a0a 100%)', icon: '🏠' },
    { size: 'std', category: 'Fintech', gradient: 'linear-gradient(135deg, #004d40 0%, #00695c 100%)', icon: '💳' },
    { size: 'wide', category: 'Branding', gradient: 'linear-gradient(135deg, #1a237e 0%, #283593 100%)', icon: '🎨' },
    { size: 'std', category: 'Portfolio', gradient: 'linear-gradient(135deg, #4a148c 0%, #6a1b9a 100%)', icon: '💼' },
    { size: 'tall', category: 'Ed-Tech', gradient: 'linear-gradient(160deg, #1b5e20 0%, #2e7d32 100%)', icon: '📚' },
    { size: 'std', category: 'Branding', gradient: 'linear-gradient(135deg, #b71c1c 0%, #7f0000 100%)', icon: '✨' },
];

// Gabungkan portfolioData + bentoMeta → array lengkap yang di-render
const projects = portfolioData.map((item, i) => ({ ...item, ...bentoMeta[i] }));

// Map size → Tailwind grid span classes
const spanMap = {
    featured: 'col-span-2 row-span-2',
    wide: 'col-span-2 row-span-1',
    tall: 'col-span-1 row-span-2',
    std: 'col-span-1 row-span-1',
};

// Min-height per row (so tall/featured cards look good)
const heightMap = {
    featured: 'min-h-[400px]',
    wide: 'min-h-[190px]',
    tall: 'min-h-[400px]',
    std: 'min-h-[190px]',
};

const BentoCard = ({ project }) => {
    const isBig = project.size === 'featured' || project.size === 'tall';

    return (
        <div
            data-cursor="view"
            className={`group relative rounded-2xl overflow-hidden ${spanMap[project.size]} ${heightMap[project.size]}`}
            style={{
                // Gambar dari portfolioData.image, gradient sebagai fallback
                backgroundImage: `url(${project.image}), ${project.gradient}`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                border: '1px solid rgba(255,255,255,0.07)',
                transition: 'transform 0.35s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.35s ease',
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'scale(1.02) translateY(-3px)';
                e.currentTarget.style.boxShadow = '0 0 50px rgba(201,168,76,0.2), 0 20px 60px rgba(0,0,0,0.5)';
                e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)';
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'scale(1) translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)';
            }}
        >
            {/* Background decorative radial */}
            <div className="absolute top-0 right-0 w-40 h-40 rounded-full opacity-10 pointer-events-none"
                style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />

            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className={`opacity-10 group-hover:opacity-20 transition-opacity duration-500 ${isBig ? 'text-[120px]' : 'text-7xl'}`}>
                    {project.icon}
                </span>
            </div>

            {/* Hover overlay */}
            <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none"
                style={{ background: 'rgba(201,168,76,0.07)', backdropFilter: 'blur(2px)' }}
            >
                <div
                    className="px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
                    style={{ background: 'rgba(201,168,76,0.2)', border: '1px solid rgba(201,168,76,0.5)', color: '#e2c060' }}
                >
                    Lihat Detail →
                </div>
            </div>

            {/* Gold sheen line at top */}
            <div className="absolute top-0 left-0 right-0 h-px opacity-20 pointer-events-none"
                style={{ background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }} />

            {/* Bottom info bar */}
            <div
                className="absolute bottom-0 left-0 right-0 p-4"
                style={{ background: 'linear-gradient(to top, rgba(10,15,46,0.95) 0%, rgba(10,15,46,0) 100%)' }}
            >
                <p className={`text-white font-bold leading-tight mb-1 ${isBig ? 'text-xl' : 'text-sm'}`}>
                    {project.title}   {/* ← dari portfolioData.title */}
                </p>
                <span
                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(201,168,76,0.12)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.25)' }}
                >
                    {project.category}
                </span>
            </div>

            {/* Featured badge */}
            {project.size === 'featured' && (
                <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest flex items-center gap-1"
                    style={{ background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.35)', color: '#c9a84c' }}
                >
                    ✦ Featured
                </div>
            )}
        </div>
    );
};

const PortfolioPage = ({ onBack }) => (
    <section
        className="min-h-screen relative pt-28 pb-20 px-6"
        style={{ background: '#0a0f2e' }}
    >
        {/* ── LAYER 1: Fixed parallax background image at 40% opacity ── */}
        <div
            className="absolute inset-0 pointer-events-none"
            style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1920&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                opacity: 0.4,
            }}
        />

        {/* ── LAYER 2: Dark overlay for contrast ── */}
        <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'linear-gradient(135deg, rgba(10,15,46,0.75) 0%, rgba(10,22,40,0.8) 100%)' }}
        />

        {/* ── LAYER 3: Gold radial blobs (subtle) ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.08), transparent)', filter: 'blur(80px)', transform: 'translate(30%,-20%)' }} />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
                style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.06), transparent)', filter: 'blur(80px)', transform: 'translate(-30%,20%)' }} />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
            {/* Header */}
            <div className="text-center mb-12 animate-fade-in">
                <div
                    className="inline-flex items-center gap-2 mb-5 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                    style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}
                >
                    ✦ Digital Portfolio
                </div>
                <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4">
                    Curated{' '}
                    <span style={{ background: 'linear-gradient(to right, #c9a84c, #e2c060)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                        Digital Masterpiece
                    </span>
                </h1>
                <p className="text-sm max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.45)' }}>
                    Setiap proyek adalah bukti nyata. Dari landing page yang convert hingga platform yang scale — ini adalah karya terbaik kami.
                </p>

                {/* Stats */}
                <div className="flex items-center justify-center gap-10 mt-8">
                    {[['150+', 'Website Live'], ['98%', 'Klien Retain'], ['3×', 'Avg. ROI'], ['12+', 'Niche']].map(([num, label]) => (
                        <div key={label} className="text-center">
                            <p className="text-xl font-extrabold" style={{ color: '#c9a84c' }}>{num}</p>
                            <p className="text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>{label}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Filter tabs */}
            <div className="flex flex-wrap gap-2 justify-center mb-10">
                {['Semua', 'E-Commerce', 'SaaS / UI', 'Branding', 'Agency Site', 'Ed-Tech'].map((tab, i) => (
                    <button
                        key={tab}
                        className="px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200"
                        style={i === 0
                            ? { background: 'linear-gradient(135deg, #c9a84c, #e2c060)', color: '#0a0f2e' }
                            : { background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.5)' }
                        }
                        onMouseEnter={e => { if (i !== 0) { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.4)'; e.currentTarget.style.color = '#c9a84c'; } }}
                        onMouseLeave={e => { if (i !== 0) { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; } }}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            {/* ── BENTO GRID ── */}
            <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[190px] gap-4">
                {projects.map(project => (
                    <BentoCard key={project.id} project={project} />
                ))}

                {/* Bonus "Coming Soon" bento cell */}
                <div
                    className="relative rounded-2xl overflow-hidden flex flex-col items-center justify-center text-center p-6 col-span-1 row-span-1"
                    style={{
                        background: 'rgba(255,255,255,0.02)',
                        border: '1px dashed rgba(201,168,76,0.2)',
                        backdropFilter: 'blur(8px)',
                        minHeight: '190px',
                    }}
                >
                    <div className="text-3xl mb-2 opacity-20">✦</div>
                    <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.2)' }}>Coming Soon</p>
                </div>
            </div>

            {/* Back button */}
            <div className="flex justify-center mt-14">
                <button
                    onClick={onBack}
                    className="flex items-center gap-3 px-8 py-4 rounded-full text-sm font-semibold transition-all duration-300"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.3)', color: '#c9a84c' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.15)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.7)'; e.currentTarget.style.transform = 'translateX(-4px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; e.currentTarget.style.transform = 'translateX(0)'; }}
                >
                    ← Back to Home
                </button>
            </div>
        </div>
    </section>
);

export default PortfolioPage;
