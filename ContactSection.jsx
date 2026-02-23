import React, { useEffect, useRef, useState } from 'react';

// SVG Icons (inline, no extra dependency needed)
const EmailIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);
const LocationIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);
const ClockIcon = () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5"
            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
const WhatsAppIcon = () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

const ContactSection = ({ onStart }) => {
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const contactItems = [
        {
            icon: <EmailIcon />,
            label: 'Email Profesional',
            value: 'ridwantriafandi1@gmail.com',
            link: 'mailto:ridwantriafandi1@gmail.com',
        },
        {
            icon: <LocationIcon />,
            label: 'Lokasi Studio',
            value: 'Jl. Sudirman No. 88, Jakarta Selatan',
            link: 'https://www.google.com/maps/place/Es+Tape+Bok+Begal/@-7.9161137,110.1716437,15.04z/data=!4m6!3m5!1s0x2e7afcf1906b2081:0xd1a279f55b350889!8m2!3d-7.9144088!4d110.1782172!16s%2Fg%2F11c6rxxswr?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D',
        },
        {
            icon: <ClockIcon />,
            label: 'Jam Operasional',
            value: 'Senin – Sabtu, 09:00 – 18:00 WIB',
            link: null,
        },
    ];

    const openWhatsApp = () => {
        const waNumber = '6289531820902';
        const msg = encodeURIComponent('Halo, saya tertarik dengan layanan Web Design & Digital Branding 🚀 Bisa jadwalkan konsultasi gratis?');
        window.open(`https://wa.me/${waNumber}?text=${msg}`, '_blank');
    };

    return (
        <section
            id="contact"
            ref={sectionRef}
            className="relative py-28 px-6 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0a0f2e 100%)' }}
        >
            {/* Blurred background blobs */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] rounded-full opacity-8"
                    style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.12), transparent)', filter: 'blur(80px)', transform: 'translate(-50%,-50%)' }} />
                <div className="absolute top-1/3 right-0 w-[400px] h-[400px] rounded-full opacity-8"
                    style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.08), transparent)', filter: 'blur(60px)' }} />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className={`text-center mb-16 transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                    <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                        style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}>
                        ✦ Hubungi Kami
                    </div>
                    <h2 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
                        Scale Your{' '}
                        <span style={{ background: 'linear-gradient(to right, #c9a84c, #e2c060)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Business Now.
                        </span>
                    </h2>
                    <p className="mt-4 text-sm max-w-md mx-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        Bisnis Anda layak tumbuh lebih cepat. Satu langkah kecil hari ini — hasil besar dalam 90 hari.
                    </p>
                </div>

                {/* Split Layout */}
                <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-start transition-all duration-1000 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>

                    {/* ── LEFT: Contact Info + WhatsApp ── */}
                    <div className="flex flex-col gap-6">
                        {/* Contact items */}
                        {contactItems.map((item) => (
                            <div
                                key={item.label}
                                className="flex items-start gap-4 p-5 rounded-2xl group transition-all duration-300"
                                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(201,168,76,0.2)'; e.currentTarget.style.background = 'rgba(201,168,76,0.04)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; }}
                            >
                                <div className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                                    style={{ background: 'rgba(201,168,76,0.1)', color: '#c9a84c' }}>
                                    {item.icon}
                                </div>
                                <div>
                                    <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: 'rgba(255,255,255,0.35)' }}>
                                        {item.label}
                                    </p>
                                    {item.link ? (
                                        <a href={item.link} target="_blank" rel="noreferrer"
                                            className="text-sm font-medium text-white hover:text-yellow-400 transition-colors">
                                            {item.value}
                                        </a>
                                    ) : (
                                        <p className="text-sm font-medium text-white">{item.value}</p>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* WhatsApp Pulse Button */}
                        <button
                            onClick={openWhatsApp}
                            className="group relative w-full flex items-center justify-center gap-3 py-5 rounded-2xl text-base font-bold transition-all duration-300 overflow-hidden"
                            style={{ background: '#25d366', color: '#fff' }}
                            onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = '0 0 40px rgba(37,211,102,0.5)'; }}
                            onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                            {/* Pulse rings */}
                            <span className="absolute inset-0 rounded-2xl animate-ping opacity-20" style={{ background: '#25d366' }} />
                            <WhatsAppIcon />
                            Konsultasi Gratis via WhatsApp
                        </button>

                        {/* Kirim Pesan → goes to Order Form */}
                        <button
                            onClick={onStart}
                            className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-sm font-semibold transition-all duration-300"
                            style={{
                                background: 'rgba(201,168,76,0.08)',
                                border: '1px solid rgba(201,168,76,0.3)',
                                color: '#c9a84c',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.15)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.7)'; }}
                            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(201,168,76,0.08)'; e.currentTarget.style.borderColor = 'rgba(201,168,76,0.3)'; }}
                        >
                            Kirim Pesan via Formulir
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>

                    {/* ── RIGHT: Digital Business Card (Glassmorphism) ── */}
                    <div className="flex items-center justify-center">
                        <div
                            className="relative w-full max-w-sm aspect-[1.6/1] rounded-3xl p-8 flex flex-col justify-between overflow-hidden"
                            style={{
                                background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
                                backdropFilter: 'blur(20px)',
                                border: '1px solid rgba(201,168,76,0.2)',
                                boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.1)',
                            }}
                        >
                            {/* Card sheen */}
                            <div className="absolute top-0 left-0 right-0 h-px opacity-30"
                                style={{ background: 'linear-gradient(to right, transparent, #c9a84c, transparent)' }} />

                            {/* Top */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)' }}>
                                        <span className="text-[#0a0f2e] font-black text-sm">P</span>
                                    </div>
                                    <div>
                                        <p className="text-white font-bold text-sm leading-tight">Ptr.NusantaraDesign</p>
                                        <p className="text-xs" style={{ color: '#c9a84c' }}>Premium Interior</p>
                                    </div>
                                </div>
                                <div className="text-3xl opacity-20">✦</div>
                            </div>

                            {/* Middle: Decorative circles */}
                            <div className="absolute right-10 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full"
                                style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.1), transparent)', filter: 'blur(20px)' }} />

                            {/* Bottom */}
                            <div>
                                <p className="text-white font-extrabold text-xl mb-1">Ptr.NusantaraDesign</p>
                                <p className="text-xs mb-3" style={{ color: 'rgba(255,255,255,0.4)' }}>Interior Design Consultant</p>
                                <div className="flex items-center gap-2">
                                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(201,168,76,0.12)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}>Jakarta</span>
                                    <span className="text-xs px-2 py-1 rounded-full" style={{ background: 'rgba(201,168,76,0.12)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.2)' }}>ridwantriafandi1@gmail.com</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;
