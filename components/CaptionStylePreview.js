'use client';
import { useEffect, useRef, useState } from 'react';
import { captionMotion, individualMotion } from '../lib/caption-render';
export default function CaptionStylePreview({ s, hindi = false, sample }) {
  const ref = useRef(null);
  const [t, setT] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    let raf = 0, t0 = 0, on = false;
    if (typeof IntersectionObserver === "undefined") { setT(1.8); return; }
    const LOOP = 3.4;
    const tick = (now) => { t0 ||= now; setT(((now - t0) / 1000) % LOOP); raf = requestAnimationFrame(tick); };
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; t0 = 0; raf = requestAnimationFrame(tick); }
      else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
    }, { rootMargin: '60px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const words = sample?.trim() ? sample.trim().split(/\s+/) : hindi ? ['\u0905\u092a\u0928\u0940', '\u0915\u0939\u093e\u0928\u0940'] : ['Make', 'it', 'yours'];
  const LOOP = 3.4, fade = t > LOOP - .4 ? Math.max(0, (LOOP - t) / .4) : 1;
  const line = captionMotion(s.anim, t);
  const reveal = s.anim === 'reveal';
  return (
    <span ref={ref} style={{ display: 'inline-block', background: s.box || 'transparent', borderRadius: 6, WebkitTextStroke: s.sw ? `${s.sw * 10}px ${s.stroke}` : 0, paintOrder: 'stroke fill', textShadow: s.glow ? `0 0 8px ${s.c2}` : 'none', opacity: (line.opacity ?? 1) * fade, transform: `translate(${(line.dx || 0) * 140}px, ${(line.dy || 0) * 100}px) scale(${line.scale ?? 1})` }}>
      {words.map((w, i) => {
        const last = i === words.length - 1;
        const ws = .2 + i * .5;
        const m = individualMotion({ s: ws, e: ws + .5 }, s, t);
        const shown = !reveal || t >= ws;
        return <span key={i} style={{ display: 'inline-block', whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', maxWidth: '100%', transform: `scale(${m.scale ?? 1})`, opacity: shown ? 1 : 0, color: last ? s.c2 : undefined, background: last ? s.hbox : undefined, borderRadius: last && s.hbox ? 6 : undefined, padding: last && s.hbox ? '0 4px' : undefined }}>{w}{last ? '' : ' '}</span>;
      })}
    </span>
  );
}

