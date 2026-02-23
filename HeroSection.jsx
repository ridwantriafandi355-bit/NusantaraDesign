import React, { useEffect, useRef } from 'react';
import Matter from 'matter-js';
import ContentSection from './ContentSection';
import ContactSection from './ContactSection';

const HeroPhysics = () => {
    const sceneRef = useRef(null);
    const engineRef = useRef(null);
    const renderRef = useRef(null);
    const runnerRef = useRef(null);

    useEffect(() => {
        const container = sceneRef.current;
        if (!container) return;

        const width = container.offsetWidth;
        const height = container.offsetHeight;

        const engine = Matter.Engine.create({ gravity: { y: 0.05 } });
        engineRef.current = engine;

        const render = Matter.Render.create({
            element: container,
            engine,
            options: {
                width,
                height,
                wireframes: false,
                background: 'transparent',
            },
        });
        renderRef.current = render;

        // Invisible walls
        const walls = [
            Matter.Bodies.rectangle(width / 2, -50, width, 100, { isStatic: true }),
            Matter.Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true }),
            Matter.Bodies.rectangle(-50, height / 2, 100, height, { isStatic: true }),
            Matter.Bodies.rectangle(width + 50, height / 2, 100, height, { isStatic: true }),
        ];
        Matter.World.add(engine.world, walls);

        // Spawn floating objects
        const icons = ['🛋️', '💡', '🪑', '🖼️', '🪴', '🛏️', '🪞', '🏺'];
        const floaters = [];

        for (let i = 0; i < 10; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const body = Matter.Bodies.circle(x, y, 22, {
                restitution: 1.0,
                friction: 0,
                frictionAir: 0.005,
                render: { fillStyle: 'transparent', strokeStyle: 'transparent', lineWidth: 0 },
            });
            body._icon = icons[i % icons.length];
            // Give initial random velocity
            Matter.Body.setVelocity(body, {
                x: (Math.random() - 0.5) * 3,
                y: (Math.random() - 0.5) * 3,
            });
            floaters.push(body);
        }
        Matter.World.add(engine.world, floaters);

        // Custom rendering: draw emojis
        Matter.Events.on(render, 'afterRender', () => {
            const ctx = render.context;
            ctx.save();
            ctx.font = '36px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            floaters.forEach(body => {
                ctx.save();
                ctx.translate(body.position.x, body.position.y);
                ctx.rotate(body.angle);
                ctx.globalAlpha = 0.75;
                ctx.fillText(body._icon, 0, 0);
                ctx.restore();
            });
            ctx.restore();
        });

        Matter.Render.run(render);
        const runner = Matter.Runner.create();
        Matter.Runner.run(runner, engine);
        runnerRef.current = runner;

        return () => {
            Matter.Render.stop(render);
            Matter.Runner.stop(runner);
            Matter.World.clear(engine.world);
            Matter.Engine.clear(engine);
            if (render.canvas) render.canvas.remove();
        };
    }, []);

    return <div ref={sceneRef} className="w-full h-full" />;
};

const HeroSection = ({ onStart, onPortfolio }) => {

    return (
        <>
            <section
                id="hero"
                className="relative min-h-screen flex items-center overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #0a0f2e 0%, #111936 60%, #0d1a3a 100%)' }}
            >
                {/* Decorative gold scribble circles */}
                <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />
                <div className="absolute bottom-20 right-20 w-96 h-96 rounded-full opacity-10"
                    style={{ background: 'radial-gradient(circle, #c9a84c, transparent)' }} />

                <div className="max-w-7xl mx-auto px-6 py-24 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                    {/* LEFT: Text Content */}
                    <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border text-xs font-semibold tracking-widest uppercase"
                            style={{ borderColor: 'rgba(201,168,76,0.3)', color: '#c9a84c', background: 'rgba(201,168,76,0.05)' }}>
                            ✦ Web Design & Digital Branding
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-white mb-6">
                            Your Business
                            <br />
                            <span style={{ background: 'linear-gradient(to right, #c9a84c, #e2c060)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                Deserves to Scale.
                            </span>
                        </h1>

                        {/* Sub-text */}
                        <p className="text-base md:text-lg mb-10 leading-relaxed font-light max-w-md"
                            style={{ color: 'rgba(255,255,255,0.55)' }}>
                            Website bukan sekadar tampilan — itu adalah mesin pertumbuhan bisnis Anda. Kami bangun, kami optimalkan, hasilnya berbicara sendiri.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <button
                                onClick={onStart}
                                className="btn-glow px-8 py-4 rounded-full text-base font-bold transition-all duration-300"
                                style={{ background: 'linear-gradient(135deg, #c9a84c, #e2c060)', color: '#0a0f2e' }}
                            >
                                Get Started Now ✦
                            </button>
                            <button
                                className="text-sm font-semibold underline-offset-4 transition-colors"
                                style={{ color: 'rgba(255,255,255,0.4)' }}
                                onMouseEnter={e => (e.currentTarget.style.color = '#c9a84c')}
                                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
                                onClick={onPortfolio}
                            >
                                Lihat Portfolio →
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="mt-14 flex gap-10">
                            {[
                                { num: '150+', label: 'Website Launched' },
                                { num: '98%', label: 'Klien Retain' },
                                { num: '3×', label: 'Avg. ROI Klien' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <p className="text-2xl font-extrabold" style={{ color: '#c9a84c' }}>{stat.num}</p>
                                    <p className="text-xs mt-1" style={{ color: 'rgba(255,255,255,0.4)' }}>{stat.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* RIGHT: Physics Canvas */}
                    <div
                        className="hidden lg:block w-full h-[520px] rounded-3xl overflow-hidden relative"
                        style={{
                            background: 'rgba(255,255,255,0.02)',
                            border: '1px solid rgba(201,168,76,0.15)',
                            backdropFilter: 'blur(8px)',
                        }}
                    >
                        <HeroPhysics />
                    </div>
                </div>

                {/* Click cue */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce cursor-pointer" onClick={onStart}>
                    <div className="w-px h-10 opacity-30" style={{ background: 'linear-gradient(to bottom, transparent, #c9a84c)' }} />
                    <span className="text-xs tracking-widest uppercase" style={{ color: 'rgba(255,255,255,0.3)' }}>Mulai</span>
                </div>
            </section>
            <ContentSection />
            <ContactSection onStart={onStart} />
        </>
    );
};

export default HeroSection;
