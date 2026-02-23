import React, { useState, useRef, useEffect } from 'react';
import { addData } from './orderService';
import PhysicsOverlay from './PhysicsOverlay';

const OrderForm = ({ onBack, selectedPackage = '' }) => {
    const physicsRef = useRef(null);
    const sectionRef = useRef(null);
    const [visible, setVisible] = useState(false);
    const [formData, setFormData] = useState({ nama: '', noHp: '', pesanan: selectedPackage ? `Paket ${selectedPackage}` : '' });
    const [loading, setLoading] = useState(false);

    // Pre-fill pesanan when selectedPackage changes
    useEffect(() => {
        if (selectedPackage) {
            setFormData(prev => ({ ...prev, pesanan: `Paket ${selectedPackage}` }));
        }
    }, [selectedPackage]);

    // Intersection Observer for slide-up animation
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setVisible(true); },
            { threshold: 0.15 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => observer.disconnect();
    }, []);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const result = await addData(formData.nama, formData.noHp, formData.pesanan);
            if (result.success) {
                if (physicsRef.current) physicsRef.current.triggerEffect();
                const waNumber = "6289531820902";
                const message = `Halo, saya ingin memesan:%0A%0A*Nama:* ${formData.nama}%0A*No HP:* ${formData.noHp}%0A*Pesanan:* ${formData.pesanan}%0A%0ATerima kasih!`;
                setTimeout(() => {
                    window.open(`https://wa.me/${waNumber}?text=${message}`, '_blank');
                    setFormData({ nama: '', noHp: '', pesanan: '' });
                }, 2000);
            } else {
                alert("Gagal mengirim pesanan. Silakan coba lagi.");
            }
        } catch (error) {
            console.error("Submission error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="order"
            ref={sectionRef}
            className="relative min-h-screen flex items-center justify-center px-6 py-24 overflow-hidden"
            style={{ background: 'linear-gradient(180deg, #0d1a3a 0%, #0a0f2e 100%)' }}
        >
            <PhysicsOverlay ref={physicsRef} />

            {/* Gold accent glow */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />
            </div>

            <div
                className={`w-full max-w-lg relative z-10 transition-all duration-700 ${visible ? 'animate-slide-up' : 'opacity-0 translate-y-16'}`}
            >
                {/* Back Button */}
                <button
                    onClick={onBack}
                    className="flex items-center gap-2 mb-8 text-sm font-semibold transition-colors"
                    style={{ color: 'rgba(255,255,255,0.4)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
                >
                    ← Kembali ke Beranda
                </button>

                {/* Section header */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                        style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}>
                        ✦ Hubungi Kami
                    </div>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-3">Place Your Order</h2>
                    <p className="text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
                        Isi formulir di bawah dan kami akan segera menghubungi Anda melalui WhatsApp
                    </p>
                </div>

                {/* Form Card */}
                <div
                    className="rounded-[2rem] p-8"
                    style={{
                        background: 'rgba(255,255,255,0.04)',
                        backdropFilter: 'blur(20px)',
                        border: '1px solid rgba(201,168,76,0.15)',
                        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                    }}
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Nama */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-widest"
                                style={{ color: '#c9a84c' }}>Nama Lengkap</label>
                            <input
                                required type="text" name="nama"
                                value={formData.nama} onChange={handleChange}
                                placeholder="Masukkan nama Anda"
                                className="w-full rounded-xl px-4 py-3 text-white transition-all duration-300 outline-none"
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    backdropFilter: 'blur(8px)',
                                }}
                                onFocus={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'}
                                onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                            />
                        </div>

                        {/* No HP */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-widest"
                                style={{ color: '#c9a84c' }}>Nomor HP</label>
                            <input
                                required type="tel" name="noHp"
                                value={formData.noHp} onChange={handleChange}
                                placeholder="0812xxxx"
                                className="w-full rounded-xl px-4 py-3 text-white transition-all duration-300 outline-none"
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    backdropFilter: 'blur(8px)',
                                }}
                                onFocus={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'}
                                onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                            />
                        </div>

                        {/* Detail Pesanan */}
                        <div className="space-y-2">
                            <label className="text-xs font-semibold uppercase tracking-widest"
                                style={{ color: '#c9a84c' }}>Detail Pesanan</label>
                            <textarea
                                required name="pesanan"
                                value={formData.pesanan} onChange={handleChange}
                                rows="4" placeholder="Apa yang ingin Anda pesan?"
                                className="w-full rounded-xl px-4 py-4 text-white transition-all duration-300 outline-none resize-none"
                                style={{
                                    background: 'rgba(255,255,255,0.05)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    backdropFilter: 'blur(8px)',
                                }}
                                onFocus={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.5)'}
                                onBlur={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            disabled={loading}
                            type="submit"
                            className="btn-glow w-full py-4 rounded-xl font-bold text-base transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)', color: '#0a0f2e' }}
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-3">
                                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Memproses...
                                </span>
                            ) : (
                                <span className="flex items-center justify-center gap-2">
                                    Kirim Pesanan ✦
                                </span>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default OrderForm;
