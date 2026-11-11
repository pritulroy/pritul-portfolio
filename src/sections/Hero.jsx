import { useEffect, useRef } from 'react';
import { profile } from '../data/content.js';
import { images } from '../data/images.js';
import { Chip } from '../components/ui.jsx';

export default function Hero() {
  const ref = useRef(null);
  const av = useRef(null);
  const burst = () => { const el = av.current; if (!el) return; el.classList.remove('pulse'); void el.offsetWidth; el.classList.add('pulse'); };
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia('(hover: hover) and (pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf;
    const move = (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${e.clientX - r.left}px`);
        el.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener('mousemove', move);
    return () => { el.removeEventListener('mousemove', move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="home" ref={ref} className="hero-fx relative isolate overflow-hidden pt-16">
      <div aria-hidden="true" className="fx glow-fx absolute inset-0 -z-10" />
      <div aria-hidden="true" className="fx grid-fx absolute inset-0 -z-10" />
      <div className="mx-auto grid min-h-[80vh] max-w-6xl items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p className="text-sm text-muted">{profile.eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-7xl">{profile.name}</h1>
          <p className="mt-4 font-display text-2xl font-medium text-accent sm:text-3xl">{profile.headline}</p>
          <p className="mt-6 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-2">{profile.roles.map((r) => <li key={r}><Chip>{r}</Chip></li>)}</ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:brightness-110">Explore Projects</a>
            <a href="#about" className="rounded-full border border-accent px-6 py-3 text-sm font-semibold text-accent transition hover:bg-accent/10">About Me</a>
            <a href="#contact" className="rounded-full px-6 py-3 text-sm font-semibold text-muted transition hover:text-fg">Contact Me</a>
          </div>
        </div>
        <div className="mx-auto w-56 sm:w-72 md:w-full md:max-w-sm">
          <div ref={av} onClick={burst} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), burst())}
            role="button" tabIndex={0} aria-label="Pulse the profile glow" className="avatar">
            <span aria-hidden="true" className="avatar-ring" />
            <img src={images.profile} alt="Portrait of Pritul Roy" width="640" height="640" className="aspect-square w-full rounded-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
