import React, { useEffect, useRef } from 'react';

/**
 * CustomCursor — global cursor pengganti browser default.
 * Fitur:
 *  - Lag/lerp follow (smooth delayed tracking)
 *  - Expand + glow saat hover button/link (magnetic feel)
 *  - Expand + "VIEW" label saat hover kartu portfolio
 *  - Tidak menghalangi event mouse (pointer-events: none)
 *  - Kompatibel dengan Matter.js (cursor:none hanya visual, event tetap jalan)
 */
const CustomCursor = () => {
    const cursorRef = useRef(null);
    const labelRef = useRef(null);
    const stateRef = useRef({ mouseX: -200, mouseY: -200, curX: -200, curY: -200 });

    useEffect(() => {
        const cursor = cursorRef.current;
        if (!cursor) return;

        const state = stateRef.current;

        /* ── Lerp helper ──────────────────────────────────────────────── */
        const lerp = (a, b, t) => a + (b - a) * t;

        /* ── Mouse position tracking ────────────────────────────────── */
        const onMouseMove = (e) => {
            state.mouseX = e.clientX;
            state.mouseY = e.clientY;
        };

        /* ── RAF animation loop (lag follow) ────────────────────────── */
        let rafId;
        const animate = () => {
            state.curX = lerp(state.curX, state.mouseX, 0.1);
            state.curY = lerp(state.curY, state.mouseY, 0.1);

            cursor.style.left = state.curX + 'px';
            cursor.style.top = state.curY + 'px';

            rafId = requestAnimationFrame(animate);
        };

        /* ── Hover state changes via event delegation ───────────────── */
        const setDefault = () => {
            cursor.style.width = '22px';
            cursor.style.height = '22px';
            cursor.style.background = 'rgba(255,255,255,0.04)';
            cursor.style.borderColor = 'rgba(255,255,255,0.45)';
            cursor.style.boxShadow = 'none';
            if (labelRef.current) labelRef.current.style.opacity = '0';
        };

        const setInteractive = () => {
            cursor.style.width = '44px';
            cursor.style.height = '44px';
            cursor.style.background = 'rgba(255,255,255,0.07)';
            cursor.style.borderColor = 'rgba(255,255,255,0.8)';
            cursor.style.boxShadow = '0 0 20px rgba(255,255,255,0.15)';
            if (labelRef.current) labelRef.current.style.opacity = '0';
        };

        const setPortfolio = () => {
            cursor.style.width = '72px';
            cursor.style.height = '72px';
            cursor.style.background = 'rgba(201,168,76,0.12)';
            cursor.style.borderColor = '#c9a84c';
            cursor.style.boxShadow = '0 0 30px rgba(201,168,76,0.25)';
            if (labelRef.current) labelRef.current.style.opacity = '1';
        };

        const onMouseOver = (e) => {
            const el = e.target;
            if (el.closest('[data-cursor="view"]')) { setPortfolio(); return; }
            if (el.closest('button, a, [role="button"]')) { setInteractive(); return; }
            setDefault();
        };

        const onMouseOut = (e) => {
            // Only reset when leaving interactive/portfolio areas
            const rel = e.relatedTarget;
            if (!rel) { setDefault(); return; }
            if (!rel.closest('[data-cursor="view"]') && !rel.closest('button, a, [role="button"]')) {
                setDefault();
            }
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        document.addEventListener('mouseover', onMouseOver, { passive: true });
        document.addEventListener('mouseout', onMouseOut, { passive: true });
        rafId = requestAnimationFrame(animate);

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('mouseover', onMouseOver);
            document.removeEventListener('mouseout', onMouseOut);
            cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div
            ref={cursorRef}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                pointerEvents: 'none',
                zIndex: 99999,
                borderRadius: '50%',
                border: '1.5px solid rgba(255,255,255,0.45)',
                backdropFilter: 'blur(6px)',
                transform: 'translate(-50%, -50%)',
                /* Smooth size & color transitions */
                transition: 'width 0.2s ease, height 0.2s ease, background 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
                width: '22px',
                height: '22px',
                background: 'rgba(255,255,255,0.04)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
            }}
        >
            {/* "VIEW" label — only visible on portfolio cards */}
            <span
                ref={labelRef}
                style={{
                    fontSize: '9px',
                    fontWeight: '800',
                    letterSpacing: '0.12em',
                    color: '#e2c060',
                    opacity: 0,
                    transition: 'opacity 0.18s ease',
                    userSelect: 'none',
                    whiteSpace: 'nowrap',
                }}
            >
                VIEW
            </span>
        </div>
    );
};

export default CustomCursor;
