import { useState } from 'react';
import { Card, Chip, Reveal } from './ui.jsx';
import Icon from './Icon.jsx';

// "/images/x.png" and "images/x.png" both work, locally and on a GitHub Pages sub-path.
const resolve = (s) => (s && s.startsWith('/') ? `${import.meta.env.BASE_URL}${s.slice(1)}` : s);

const EXTS = ['png', 'jpg', 'jpeg', 'webp'];

// Uses p.image if set; otherwise tries images/projects/<slug>.png, .jpg, .jpeg, .webp. If none exist, the placeholder shows.
function ProjectImage({ src, slug, title }) {
  const [tried, setTried] = useState(0);
  const candidates = src ? [resolve(src)] : slug ? EXTS.map((e) => resolve(`/images/projects/${slug}.${e}`)) : [];
  const url = candidates[tried];
  const failed = !url;
  return (
    <div className="relative aspect-video w-full overflow-hidden border-b border-accent/20 bg-surface2 transition-shadow duration-300 group-hover:shadow-[inset_0_0_48px_rgb(var(--accent)/0.16)]">
      {url && !failed ? (
        <img key={url} src={url} alt={`${title} screenshot`} loading="lazy" decoding="async" onError={() => setTried((n) => n + 1)}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      ) : (
        <div role="img" aria-label={`${title}: screenshot coming soon`} className="absolute inset-3 grid place-items-center rounded-xl border border-accent/25">
          <div className="flex flex-col items-center gap-2 px-4 text-center text-accent/70">
            <Icon name="image" className="h-8 w-8" />
            <span className="text-xs text-muted">Project Screenshot Coming Soon</span>
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectCard({ p }) {
  return (
    <Card className="group flex h-full flex-col">
      <ProjectImage src={p.image} slug={p.slug} title={p.title} />
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-xs text-accent2">{p.date}</span>
          {p.featured && <span className="rounded-full bg-accent/15 px-2.5 py-0.5 text-xs font-medium text-accent">Featured</span>}
        </div>
        <h3 className="mt-3 font-display text-lg font-semibold leading-snug">{p.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-5 flex flex-wrap gap-2">{p.tags.map((t) => <li key={t}><Chip>{t}</Chip></li>)}</ul>
        {p.demo && (
          <a href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live Demo of ${p.title} (opens in a new tab)`}
            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-bg transition hover:brightness-110">
            Live Demo <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </Card>
  );
}

export function ExperienceCard({ e }) {
  return (
    <li className="relative pl-8">
      <span aria-hidden="true" className="absolute left-0 top-8 h-3 w-3 rounded-full border-2 border-accent bg-bg" />
      <Reveal>
        <Card className="p-6 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="font-display text-lg font-semibold">{e.title}</h3>
            <span className="font-mono text-xs text-accent2">{e.period}</span>
          </div>
          <p className="mt-1 text-sm">{e.org}<span className="text-muted">, {e.meta}</span></p>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{e.description}</p>
          {e.link && (
            <a href={e.link.href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-medium text-accent hover:underline">
              {e.link.label} <span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </Card>
      </Reveal>
    </li>
  );
}

export function CertCard({ c }) {
  return (
    <Card className="group flex h-full min-h-[10.5rem] flex-col p-6">
      <div className="flex items-start gap-4">
        <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent/20">
          <Icon name="award" className="h-6 w-6" />
        </span>
        <div>
          <h3 className="font-display text-base font-semibold leading-snug">{c.title}</h3>
          <p className="mt-1 text-sm text-muted">{c.issuer}</p>
        </div>
      </div>
      <div className="mt-auto flex items-center justify-between gap-3 pt-5">
        <span className="font-mono text-xs text-accent2">Issued {c.issued}</span>
        {c.url && (
          <a href={c.url} target="_blank" rel="noopener noreferrer" aria-label={`View credential for ${c.title} (opens in a new tab)`}
            className="rounded-full border border-accent/40 px-3.5 py-1.5 text-xs font-semibold text-accent transition hover:bg-accent/10">
            View Credential <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </Card>
  );
}
