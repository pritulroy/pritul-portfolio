import { motion } from 'framer-motion';

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.45, delay, ease: 'easeOut' }}>
    {children}
  </motion.div>
);

export const Section = ({ id, title, children }) => (
  <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-24">
    <h2 id={`${id}-title`} className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
    <div className="mt-10">{children}</div>
  </section>
);

export const Chip = ({ children }) => (
  <span className="inline-block rounded-full border border-line/20 bg-surface2 px-3 py-1 text-xs text-muted">{children}</span>
);

// Card with a cursor-following spotlight (the glow itself is CSS, gated to real pointers).
export function Card({ children, className = '' }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={move} className={`spot rounded-2xl border border-line/15 bg-surface transition-colors hover:border-accent/40 ${className}`}>
      {children}
    </div>
  );
}
