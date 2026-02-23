import React, { useEffect, useState } from 'react';

const Navbar = ({ currentPage, navigate }) => {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close search on Escape
    useEffect(() => {
        const handleKey = (e) => { if (e.key === 'Escape') { setSearchOpen(false); setSearchQuery(''); } };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, []);

    const navLinks = ['Home', 'Services', 'Portfolio', 'FAQ', 'Contact'];

    return (
        <>
            {/* NAVBAR */}
            <nav
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || currentPage !== 'home'
                    ? 'bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-lg'
                    : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                    {/* Logo */}
                    <div
                        className="flex items-center gap-2 cursor-pointer"
                        onClick={() => navigate && navigate('home')}
                    >
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center"
                            style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)' }}
                        >
                            <span className="text-[#0a0f2e] font-black text-sm">P</span>
                        </div>
                        <span className="text-white font-bold tracking-wide text-lg">
                            Ptr.<span style={{ color: '#c9a84c' }}>NusantaraDesign</span>
                        </span>
                    </div>

                    {/* Nav Links — Desktop */}
                    {currentPage === 'home' && (
                        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                            {navLinks.map((link) => {
                                const pageMap = { Portfolio: 'portfolio', Services: 'services' };
                                const targetPage = pageMap[link];
                                return (
                                    <a
                                        key={link}
                                        href={targetPage ? `#${link.toLowerCase()}` : `#${link.toLowerCase()}`}
                                        onClick={targetPage ? (e) => { e.preventDefault(); navigate(targetPage); } : undefined}
                                        className="relative transition-colors duration-200 group"
                                        style={{ color: 'rgba(255,255,255,0.6)' }}
                                        onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                                        onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                                    >
                                        {link}
                                        <span
                                            className="absolute -bottom-1 left-0 w-0 group-hover:w-full h-px transition-all duration-300"
                                            style={{ background: '#c9a84c' }}
                                        />
                                    </a>
                                );
                            })}
                        </div>
                    )}

                    {/* Right Side */}
                    <div className="flex items-center gap-3">
                        {/* Search Icon */}
                        {currentPage === 'home' && (
                            <button
                                onClick={() => setSearchOpen(true)}
                                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-200"
                                style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}
                                onMouseEnter={e => (e.currentTarget.style.background = 'rgba(201,168,76,0.1)')}
                                onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.05)')}
                                aria-label="Search"
                            >
                                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                            </button>
                        )}

                        {/* CTA Button */}
                        {currentPage === 'home' && (
                            <button
                                onClick={() => navigate && navigate('order')}
                                className="hidden sm:flex px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300"
                                style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)', color: '#0a0f2e' }}
                                onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                                onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                            >
                                Mulai Sekarang
                            </button>
                        )}

                        {/* Mobile hamburger */}
                        {currentPage === 'home' && (
                            <button
                                className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            >
                                <span className={`block w-5 h-0.5 bg-white transition-transform ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                                <span className={`block w-5 h-0.5 bg-white transition-opacity ${mobileMenuOpen ? 'opacity-0' : ''}`} />
                                <span className={`block w-5 h-0.5 bg-white transition-transform ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                            </button>
                        )}

                        {/* Kembali button when ordering */}
                        {currentPage !== 'home' && (
                            <button
                                onClick={() => navigate && navigate('home')}
                                className="text-sm font-medium transition-colors"
                                style={{ color: 'rgba(255,255,255,0.5)' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}
                            >
                                ← Beranda
                            </button>
                        )}
                    </div>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && currentPage === 'home' && (
                    <div
                        className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4 border-t"
                        style={{ background: 'rgba(10,15,46,0.95)', borderColor: 'rgba(255,255,255,0.08)' }}
                    >
                        {navLinks.map((link) => {
                            const pageMap = { Portfolio: 'portfolio', Services: 'services' };
                            const targetPage = pageMap[link];
                            return (
                                <a
                                    key={link}
                                    href={`#${link.toLowerCase()}`}
                                    onClick={(e) => {
                                        if (targetPage) { e.preventDefault(); navigate(targetPage); }
                                        setMobileMenuOpen(false);
                                    }}
                                    className="text-sm font-medium py-2"
                                    style={{ color: 'rgba(255,255,255,0.7)' }}
                                >
                                    {link}
                                </a>
                            );
                        })}
                        <button
                            onClick={() => { navigate('order'); setMobileMenuOpen(false); }}
                            className="w-full py-3 rounded-full text-sm font-bold mt-2"
                            style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)', color: '#0a0f2e' }}
                        >
                            Mulai Sekarang
                        </button>
                    </div>
                )}
            </nav>

            {/* SEARCH MODAL */}
            {searchOpen && (
                <div
                    className="fixed inset-0 z-[100] flex items-start justify-center pt-32 px-6"
                    style={{ background: 'rgba(10,15,46,0.85)', backdropFilter: 'blur(16px)' }}
                    onClick={(e) => { if (e.target === e.currentTarget) { setSearchOpen(false); setSearchQuery(''); } }}
                >
                    <div
                        className="w-full max-w-xl rounded-2xl overflow-hidden"
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid rgba(201,168,76,0.2)',
                            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
                        }}
                    >
                        <div className="flex items-center gap-4 px-6 py-5">
                            <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="#c9a84c" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"
                                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <input
                                autoFocus
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Cari layanan, produk, atau informasi..."
                                className="flex-1 bg-transparent outline-none text-white text-lg placeholder-white/30"
                            />
                            <button
                                onClick={() => { setSearchOpen(false); setSearchQuery(''); }}
                                className="text-xs uppercase tracking-widest transition-colors"
                                style={{ color: 'rgba(255,255,255,0.4)' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
                            >
                                Esc
                            </button>
                        </div>

                        {/* Suggestion pills */}
                        <div
                            className="px-6 pb-5 flex flex-wrap gap-2 border-t"
                            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                        >
                            <p className="w-full text-xs pt-4 mb-1 uppercase tracking-widest" style={{ color: 'rgba(255,255,255,0.3)' }}>
                                Saran Pencarian
                            </p>
                            {['Desain Ruang Tamu', 'Konsultasi Interior', 'Custom Furniture', 'FAQ Harga'].map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setSearchQuery(s)}
                                    className="px-3 py-1.5 rounded-full text-xs transition-all"
                                    style={{
                                        background: 'rgba(201,168,76,0.08)',
                                        border: '1px solid rgba(201,168,76,0.2)',
                                        color: 'rgba(255,255,255,0.6)',
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                                >
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Navbar;
