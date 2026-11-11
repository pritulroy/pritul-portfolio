import { Section, Reveal, Card, Chip } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import { ProjectCard, ExperienceCard, CertCard } from '../components/Cards.jsx';
import { about, education, projects, experience, certifications, skills, contact } from '../data/content.js';

export const About = () => (
  <Section id="about" title="About me">
    <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
      <Reveal className="max-w-prose space-y-4 leading-relaxed text-muted">{about.paragraphs.map((p) => <p key={p}>{p}</p>)}</Reveal>
      <Reveal delay={0.1}>
        <dl className="space-y-3">
          {about.highlights.map((h) => (
            <Card key={h.label} className="p-4"><dt className="text-sm font-medium text-accent">{h.label}</dt><dd className="mt-1 text-sm">{h.value}</dd></Card>
          ))}
        </dl>
      </Reveal>
    </div>
  </Section>
);

export const Education = () => (
  <Section id="education" title="Education">
    <div className="grid gap-5 md:grid-cols-2">
      {education.map((e) => (
        <Reveal key={e.school} className="h-full">
          <Card className="h-full p-6">
            <p className="font-mono text-xs text-accent2">{e.period}</p>
            <h3 className="mt-2 font-display text-xl font-semibold">{e.school}</h3>
            <p className="mt-1 text-muted">{e.degree}</p>
            <p className="mt-1 text-sm text-muted">{e.place}</p>
            {e.note && <p className="mt-4 inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">{e.note}</p>}
          </Card>
        </Reveal>
      ))}
    </div>
  </Section>
);

export const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => <Reveal key={p.title} delay={(i % 3) * 0.08} className="h-full"><ProjectCard key={p.image} p={p} /></Reveal>)}
    </div>
  </Section>
);

export const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="relative max-w-4xl space-y-7 before:absolute before:left-[5px] before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-line/25">
      {experience.map((e) => <ExperienceCard key={e.title} e={e} />)}
    </ol>
  </Section>
);

export const Certifications = () => (
  <Section id="certifications" title="Certifications and professional development">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {certifications.map((c, i) => <Reveal key={c.title} delay={(i % 3) * 0.06} className="h-full"><CertCard c={c} /></Reveal>)}
    </div>
  </Section>
);

export const Skills = () => (
  <Section id="skills" title="Skills">
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((g, i) => (
        <Reveal key={g.group} delay={(i % 3) * 0.08} className="h-full">
          <Card className="h-full p-6">
            <h3 className="font-display text-lg font-semibold">{g.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{g.items.map((s) => <li key={s}><Chip>{s}</Chip></li>)}</ul>
          </Card>
        </Reveal>
      ))}
    </div>
  </Section>
);

export const Contact = () => (
  <Section id="contact" title="Connect with me">
    <Reveal>
      <p className="max-w-xl leading-relaxed text-muted">{contact.blurb}</p>
      <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-6 lg:grid-cols-5">
        {contact.items.map((i, n) => (
          <li key={i.label} className={`${n === 0 ? 'col-span-2' : ''} ${n < 3 ? 'sm:col-span-2' : 'sm:col-span-3'} lg:col-span-1`}>
            <a href={i.href} {...(i.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="group flex h-full flex-col items-center gap-3 rounded-2xl border border-line/15 bg-surface p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_30px_rgb(var(--accent)/0.18)]">
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-accent/10 text-accent transition group-hover:bg-accent/20"><Icon name={i.icon} className="h-7 w-7" /></span>
              <span className="font-display font-semibold">{i.label}</span>
              <span className="break-all text-xs text-muted">{i.value}</span>
              {i.external && <span className="sr-only">(opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">Based in {contact.location}</p>
    </Reveal>
  </Section>
);

export const Footer = () => (
  <footer className="border-t border-line/10 py-8 text-center text-sm text-muted">
    © {new Date().getFullYear()} Pritul Roy · <a href="#home" className="hover:text-accent">Back to top</a>
  </footer>
);
