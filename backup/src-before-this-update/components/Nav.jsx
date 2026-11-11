import { useEffect, useState } from 'react';
import { nav } from '../data/content.js';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme || 'dark');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* storage unavailable */ }
  }, [theme]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' });
    ['home', ...nav.map((n) => n.id)].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const link = (n, extra = '') => (
    <a href={`#${n.id}`} onClick={() => setOpen(false)} aria-current={active === n.id ? 'true' : undefined}
      className={`transition-colors hover:text-accent ${active === n.id ? 'text-accent' : 'text-muted'} ${extra}`}>{n.label}</a>
  );
  const btn = 'grid h-10 w-10 place-items-center rounded-full border border-line/20 text-muted transition-colors hover:text-accent';

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line/10 bg-bg/80 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="font-display text-lg font-semibold">Pritul Roy</a>
        <ul className="hidden items-center gap-6 text-sm lg:flex">{nav.map((n) => <li key={n.id}>{link(n)}</li>)}</ul>
        <div className="flex items-center gap-2">
          <button type="button" className={btn} onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>{theme === 'dark' ? '☀' : '☾'}</button>
          <button type="button" className={`${btn} lg:hidden`} aria-expanded={open} aria-controls="mobile-menu"
            aria-label="Toggle menu" onClick={() => setOpen((o) => !o)}>{open ? '✕' : '☰'}</button>
        </div>
      </nav>
      {open && (
        <ul id="mobile-menu" className="space-y-1 border-t border-line/10 bg-bg px-5 py-3 lg:hidden">
          {nav.map((n) => <li key={n.id}>{link(n, 'block py-2.5 text-base')}</li>)}
        </ul>
      )}
    </header>
  );
}
