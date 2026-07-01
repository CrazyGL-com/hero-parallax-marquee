import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import * as React from 'react';
import CrazyGLWrapper, { loadGoogleFont, useHeroAnimationFrame, useHeroReady, } from '@crazygl/core';
import metadata from './metadata.json';
import './style.css';
/* ─────────────────────────────────────────────────────────────────────────
   Parallax Marquee — a polished kinetic typography effect.

   Five image cards drift horizontally across a perspective stage. Each
   card has its own:
     • depth (z translation in px)            — closer cards larger
     • vertical offset (y translation in px)  — break the strip's line
     • speed multiplier                       — closer cards drift faster
   Combined with the base `speed` and a constant negative `tx` offset
   accumulated on every frame, the strip looks like five cards passing
   the camera at different distances.

   The strip is implemented as TWO siblings — the second is an exact
   clone of the first. We translate both by the same `tx`, and when the
   first scrolls fully off the left edge we reset `tx` so the second
   takes over without a jump. Each card individually applies its own
   per-card multiplier to a different copy of `tx`, so the parallax is
   per-card, not per-strip.
   ───────────────────────────────────────────────────────────────────── */
const WEIGHT_NAMES = {
    '100': '100', '200': '200', '300': '300', '400': '400', '500': '500',
    '600': '600', '700': '700', '800': '800', '900': '900',
};
function ParallaxMarqueeHero(props) {
    const { rootRef, reducedMotion, heading = 'PARALLAX', subheading = '', card1Image = 'https://crazygl.com/samples/nature1.avif', card1Depth = 0, card1Y = 0, card1Speed = 1, card2Image = 'https://crazygl.com/samples/nature2.avif', card2Depth = 200, card2Y = -30, card2Speed = 0.75, card3Image = 'https://crazygl.com/samples/nature3.avif', card3Depth = -150, card3Y = 40, card3Speed = 1.3, card4Image = 'https://crazygl.com/samples/nature4.avif', card4Depth = 100, card4Y = -10, card4Speed = 0.9, card5Image = 'https://crazygl.com/samples/nature5.avif', card5Depth = -100, card5Y = 20, card5Speed = 1.15, baseSpeed = 60, cardWidth = 240, cardHeight = 320, gap = 80, perspective = 1200, maxRotation = 6, borderRadius = 10, bgColor = '#e8e6e1', transparentBackground = false, textColor = '#1c1a16', fontSize = 96, letterSpacing = -0.02, headingFontFamily = 'Inter', headingFontWeight = '900', } = props;
    const subText = String(subheading || '').trim();
    const weight = WEIGHT_NAMES[String(headingFontWeight)] ?? '900';
    useHeroReady(props);
    React.useEffect(() => {
        if (!headingFontFamily || headingFontFamily === 'Inherit')
            return;
        try {
            loadGoogleFont(headingFontFamily, {
                weights: ['400', '500', '600', '700', '800', '900'],
            });
        }
        catch { /* non-fatal */ }
    }, [headingFontFamily]);
    const cards = React.useMemo(() => {
        const rotForIdx = (i) => ((i - 2) / 2) * Number(maxRotation || 0);
        return [
            { image: card1Image, depth: Number(card1Depth), y: Number(card1Y), speed: Number(card1Speed), rot: rotForIdx(0) },
            { image: card2Image, depth: Number(card2Depth), y: Number(card2Y), speed: Number(card2Speed), rot: rotForIdx(1) },
            { image: card3Image, depth: Number(card3Depth), y: Number(card3Y), speed: Number(card3Speed), rot: rotForIdx(2) },
            { image: card4Image, depth: Number(card4Depth), y: Number(card4Y), speed: Number(card4Speed), rot: rotForIdx(3) },
            { image: card5Image, depth: Number(card5Depth), y: Number(card5Y), speed: Number(card5Speed), rot: rotForIdx(4) },
        ];
    }, [
        card1Image, card1Depth, card1Y, card1Speed,
        card2Image, card2Depth, card2Y, card2Speed,
        card3Image, card3Depth, card3Y, card3Speed,
        card4Image, card4Depth, card4Y, card4Speed,
        card5Image, card5Depth, card5Y, card5Speed,
        maxRotation,
    ]);
    const stripLen = cards.length * (Number(cardWidth) + Number(gap));
    // Per-card translate. We accumulate a master offset and apply per-card
    // multipliers so depth/speed combinations look like depth-of-field.
    const txRef = React.useRef(0);
    const cardRefs = React.useRef([]);
    const clonedRefs = React.useRef([]);
    useHeroAnimationFrame(rootRef, ({ delta }) => {
        if (reducedMotion)
            return;
        txRef.current -= (Number(baseSpeed) || 60) * delta;
        // Wrap when one full strip has scrolled past.
        if (txRef.current < -stripLen)
            txRef.current += stripLen;
        for (let i = 0; i < cards.length; i++) {
            const c = cards[i];
            // Per-card multiplier on the master offset for parallax.
            const local = txRef.current * c.speed;
            // Wrap per-card too (uses card-local stripLen scaling).
            let wrapped = local % stripLen;
            if (wrapped > 0)
                wrapped -= stripLen;
            const t = `translate3d(${wrapped.toFixed(2)}px, ${c.y}px, ${-c.depth}px) rotate(${c.rot}deg)`;
            const el = cardRefs.current[i];
            if (el)
                el.style.transform = t;
            const cl = clonedRefs.current[i];
            if (cl)
                cl.style.transform = `translate3d(${(wrapped + stripLen).toFixed(2)}px, ${c.y}px, ${-c.depth}px) rotate(${c.rot}deg)`;
        }
    });
    const fallbackFontStack = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
    const resolvedFontStack = headingFontFamily && headingFontFamily !== 'Inherit'
        ? `"${headingFontFamily}", ${fallbackFontStack}`
        : `var(--crazygl-font-heading, inherit), ${fallbackFontStack}`;
    const cw = Math.max(40, Number(cardWidth) || 240);
    const ch = Math.max(40, Number(cardHeight) || 320);
    const g = Math.max(0, Number(gap) || 80);
    const persp = Math.max(200, Number(perspective) || 1200);
    const br = Math.max(0, Number(borderRadius) || 10);
    const stageStyle = transparentBackground
        ? { background: 'transparent' }
        : { background: bgColor };
    return (_jsxs(_Fragment, { children: [_jsx("crazygl-stage", { style: stageStyle, children: _jsx("div", { className: "crazygl-pmq-stage", style: {
                        perspective: `${persp}px`,
                        perspectiveOrigin: '50% 50%',
                    }, children: _jsx("div", { className: "crazygl-pmq-strip-wrap", style: { height: `${ch + 80}px` }, children: _jsxs("div", { className: "crazygl-pmq-strip", children: [cards.map((c, i) => (_jsx("div", { ref: (el) => { cardRefs.current[i] = el; }, className: "crazygl-pmq-card", style: {
                                        width: `${cw}px`,
                                        height: `${ch}px`,
                                        left: `${i * (cw + g)}px`,
                                        borderRadius: `${br}px`,
                                        backgroundImage: c.image ? `url("${c.image.replace(/"/g, '\\"')}")` : 'none',
                                    }, "aria-hidden": "true" }, `c-${i}`))), cards.map((c, i) => (_jsx("div", { ref: (el) => { clonedRefs.current[i] = el; }, className: "crazygl-pmq-card", style: {
                                        width: `${cw}px`,
                                        height: `${ch}px`,
                                        left: `${i * (cw + g)}px`,
                                        borderRadius: `${br}px`,
                                        backgroundImage: c.image ? `url("${c.image.replace(/"/g, '\\"')}")` : 'none',
                                    }, "aria-hidden": "true" }, `cc-${i}`)))] }) }) }) }), _jsx("crazygl-content", { children: _jsxs("div", { className: "crazygl-pmq-content", children: [_jsx("crazygl-heading", { class: "crazygl-pmq-heading", role: "heading", "aria-level": 1, style: {
                                fontFamily: resolvedFontStack,
                                fontSize: `${Math.max(16, Number(fontSize) || 96)}px`,
                                fontWeight: weight,
                                letterSpacing: `${Number(letterSpacing) || 0}em`,
                                color: textColor,
                                lineHeight: 1,
                                textShadow: '0 6px 30px rgba(0,0,0,0.18)',
                            }, children: heading }), subText ? (_jsx("crazygl-subheading", { class: "crazygl-pmq-sub", style: { color: textColor }, children: subText })) : null] }) })] }));
}
export default function ParallaxMarquee(props) {
    return _jsx(CrazyGLWrapper, { hero: ParallaxMarqueeHero, metadata: metadata, ...props });
}
export { metadata };
