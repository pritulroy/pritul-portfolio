import { useEffect, useRef } from 'react';

// Decorative cursor: only for fine pointers, off for reduced motion, native cursor restored on any error.
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  useEffect(() => {
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let x = 0, y = 0, rx = 0, ry = 0, raf = 0, started = false;
    const tick = () => {
      rx += (x - rx) * 0.2; ry += (y - ry) * 0.2;
      ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e) => {
      try {
        x = e.clientX; y = e.clientY;
        if (!started) { rx = x; ry = y; started = true; } // no fly-in from the corner on first move
        dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
        root.classList.add('custom-cursor'); root.classList.remove('cursor-off');
        if (!raf) raf = requestAnimationFrame(tick);
      } catch { root.classList.remove('custom-cursor'); }
    };
    const over = (e) => ring.current?.classList.toggle('is-hover', !!e.target.closest?.('a,button,summary,input,textarea,select,[role="button"],.spot'));
    const leave = () => root.classList.add('cursor-off');
    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over);
    document.documentElement.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move); document.removeEventListener('mouseover', over);
      document.documentElement.removeEventListener('mouseleave', leave);
      cancelAnimationFrame(raf); root.classList.remove('custom-cursor', 'cursor-off');
    };
  }, []);
  return (<><div ref={ring} aria-hidden="true" className="cursor-ring" /><div ref={dot} aria-hidden="true" className="cursor-dot" /></>);
}
