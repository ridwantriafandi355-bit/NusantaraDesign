import React, { useEffect, useRef, forwardRef, useImperativeHandle } from 'react';
import Matter from 'matter-js';

const PhysicsOverlay = forwardRef((props, ref) => {
    const sceneRef = useRef(null);
    const engineRef = useRef(Matter.Engine.create());
    const renderRef = useRef(null);
    const runnerRef = useRef(null);
    const bodiesRef = useRef([]);

    useImperativeHandle(ref, () => ({
        triggerEffect: () => spawnCelebration(),
    }));

    const spawnCelebration = () => {
        const { world } = engineRef.current;
        const width = window.innerWidth;
        const furniture = ['🛋️', '🪑', '💡', '🖼️', '🪴', '🛏️'];

        for (let i = 0; i < 15; i++) {
            const x = Math.random() * width;
            const y = -Math.random() * 500;
            const icon = furniture[Math.floor(Math.random() * furniture.length)];
            const circle = Matter.Bodies.circle(x, y, 25, {
                restitution: 0.7,
                friction: 0.1,
            });
            circle.labelContent = icon;
            bodiesRef.current.push(circle);
            Matter.World.add(world, circle);
        }
    };

    useEffect(() => {
        const width = window.innerWidth;
        const height = window.innerHeight;

        const render = Matter.Render.create({
            element: sceneRef.current,
            engine: engineRef.current,
            options: { width, height, wireframes: false, background: 'transparent' },
        });

        const ground = Matter.Bodies.rectangle(width / 2, height + 50, width, 100, { isStatic: true });
        Matter.World.add(engineRef.current.world, ground);

        Matter.Events.on(render, 'afterRender', () => {
            const ctx = render.context;
            ctx.font = '40px Arial';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const bodies = Matter.Composite.allBodies(engineRef.current.world);
            bodies.forEach(body => {
                if (body.labelContent) {
                    ctx.save();
                    ctx.translate(body.position.x, body.position.y);
                    ctx.rotate(body.angle);
                    ctx.fillText(body.labelContent, 0, 0);
                    ctx.restore();
                }
            });
        });

        Matter.Render.run(render);
        const runner = Matter.Runner.create();
        Matter.Runner.run(runner, engineRef.current);
        renderRef.current = render;
        runnerRef.current = runner;

        return () => {
            Matter.Render.stop(render);
            Matter.Runner.stop(runner);
            Matter.World.clear(engineRef.current.world);
            Matter.Engine.clear(engineRef.current);
            if (render.canvas) render.canvas.remove();
        };
    }, []);

    return <div ref={sceneRef} className="fixed inset-0 pointer-events-none z-50" />;
});

export default PhysicsOverlay;
