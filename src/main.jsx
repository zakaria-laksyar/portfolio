import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CodeXml, GraduationCap, Layers3, Link2, Mail, MapPin, Radio, Server, Terminal, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import { profile, projects } from './portfolio.js';
import headshot from './assets/zakaria-headshot.jpg';
import './styles.css';

const fullName = `${profile.firstName} ${profile.lastName}`;
const filters = ['All', ...new Set(projects.map(({ category }) => category))];
const capabilities = [
  { name: 'Backend APIs', description: 'Java and Spring Boot services backed by PostgreSQL.', icon: Server },
  { name: 'Real-time applications', description: 'React interfaces that stay in sync with live events.', icon: Radio },
  { name: 'Systems & infrastructure', description: 'Unix tools, HTTP servers, and containers.', icon: Layers3, highlight: true },
];

function projectFromUrl() {
  const id = new URLSearchParams(window.location.search).get('project');
  return projects.find((project) => project.id === id) ?? null;
}

function projectUrl(id) {
  const url = new URL(window.location.href);
  url.searchParams.set('project', id);
  return url.href;
}

function Brand() {
  return (
    <a className="inline-flex w-fit items-center gap-2.5 text-sm font-bold tracking-tight hover:text-accent sm:text-base" href="#top" aria-label={`${fullName}, back to top`}>
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-accent text-ink" aria-hidden="true"><Terminal size={17} strokeWidth={2.25} /></span>
      <span className="hidden sm:inline">{fullName}</span>
    </a>
  );
}

function Tags({ technologies }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology} className="rounded-full border border-edge bg-paper px-2.5 py-1 text-xs leading-tight font-semibold text-muted">{technology}</li>
      ))}
    </ul>
  );
}

function ShareProject({ id }) {
  const [status, setStatus] = useState('');
  const url = new URL(window.location.pathname, window.location.origin);
  url.searchParams.set('project', id);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url.href);
      setStatus('copied');
    } catch {
      setStatus('fallback');
    }
  }

  return (
    <div className="min-w-0">
      <button type="button" className="secondary-action cursor-pointer" onClick={copyLink}>
        <Link2 size={17} aria-hidden="true" />Copy project link
      </button>
      <p className={status ? 'mt-2 text-sm text-muted' : 'sr-only'} role="status">
        {status === 'fallback' ? 'Select the link below to copy it.' : status === 'copied' ? 'Link copied.' : ''}
      </p>
      {status === 'fallback' && (
        <input className="mt-2 w-full rounded-lg border border-edge bg-paper p-2 text-sm" readOnly value={url.href} aria-label="Shareable project link" onFocus={(event) => event.currentTarget.select()} />
      )}
    </div>
  );
}

function ProjectCard({ project, onSelect }) {
  const { featured, category, title, description, role, technologies, repository, id } = project;

  return (
    <article className={`overflow-hidden rounded-2xl border border-edge bg-panel transition-colors hover:border-accent/50 motion-reduce:transition-none ${featured ? 'grid sm:col-span-2 lg:grid-cols-[.88fr_1.12fr]' : 'flex flex-col'}`}>
      {!featured && <ProjectPreview project={project} />}
      <div className={`flex min-w-0 flex-1 flex-col items-start gap-3 ${featured ? 'p-5 sm:p-8 lg:justify-center' : 'p-5 sm:p-6'}`}>
        <p className="eyebrow text-accent">{featured ? 'Featured case study · ' : ''}{category}</p>
        <h3 className={`font-bold leading-none tracking-tight ${featured ? 'text-4xl sm:text-5xl' : 'text-[1.65rem]'}`}>{title}</h3>
        <p className="max-w-[54ch] leading-relaxed text-muted">{description}</p>
        {role && <p className="max-w-[50ch] border-l-2 border-accent/55 pl-3 text-sm leading-relaxed font-semibold text-copy">{role}</p>}
        <Tags technologies={technologies} />
        <div className={`flex flex-wrap items-center gap-1.5 pt-1.5 ${featured ? 'mt-1' : 'mt-auto'}`}>
          <a
            className={featured ? 'primary-action' : 'secondary-action'}
            href={projectUrl(id)}
            aria-haspopup="dialog"
            aria-label={featured ? `Read case study for ${title}` : `Project details for ${title}`}
            onClick={(event) => onSelect(event, project)}
          >
            {featured ? 'Read case study' : 'Project details'}
          </a>
          <a className="action px-3 text-accent hover:bg-accent/10" href={repository} aria-label={`${title} source on GitHub`}>
            <CodeXml size={16} aria-hidden="true" />Source
          </a>
        </div>
      </div>
      {featured && <ProjectPreview project={project} />}
    </article>
  );
}

function App() {
  const [filter, setFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(projectFromUrl);
  const dialogRef = useRef(null);
  const projectTrigger = useRef(null);
  const closingProject = useRef(false);
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (selectedProject && !dialog.open) dialog.showModal();
    if (!selectedProject && dialog.open) {
      dialog.close();
      projectTrigger.current?.focus({ preventScroll: true });
    }
  }, [selectedProject]);

  useEffect(() => {
    function syncProject() {
      closingProject.current = false;
      setSelectedProject(projectFromUrl());
    }

    window.addEventListener('popstate', syncProject);
    return () => window.removeEventListener('popstate', syncProject);
  }, []);

  function openProject(event, project) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    projectTrigger.current = event.currentTarget;
    window.history.pushState({ portfolioProject: project.id }, '', event.currentTarget.href);
    setSelectedProject(project);
  }

  function closeProject() {
    if (window.history.state?.portfolioProject === selectedProject?.id) {
      if (!closingProject.current) {
        closingProject.current = true;
        window.history.back();
      }
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState(window.history.state, '', url.href);
    setSelectedProject(null);
  }

  const projectPoints = selectedProject?.contributions ?? selectedProject?.features;

  return (
    <>
      <a className="primary-action fixed top-2 left-3 z-30 -translate-y-32 focus:translate-y-0" href="#main">Skip to content</a>
      <header className="sticky top-0 z-20 border-b border-edge bg-page">
        <div className="site-width flex min-h-16 items-center justify-between gap-3 sm:grid sm:min-h-18 sm:grid-cols-[1fr_auto_1fr]">
          <Brand />
          <nav className="flex items-center gap-2 text-sm font-semibold text-muted sm:gap-6" aria-label="Main navigation">
            <a className="py-3 hover:text-accent" href="#work">Projects</a>
            <a className="py-3 hover:text-accent" href="#skills">Skills</a>
            <a className="py-3 hover:text-accent" href="#about">About</a>
          </nav>
          <a className="primary-action justify-self-end px-3.5 sm:px-4.5" href="#contact">
            <Mail size={16} className="hidden sm:block" aria-hidden="true" />Contact
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
        <div className="border-b border-edge bg-page">
          <section className="site-width grid items-center gap-8 py-9 sm:py-12 md:grid-cols-[1.02fr_.98fr] lg:gap-11 lg:py-15" aria-labelledby="hero-heading">
            <div>
              <p className="eyebrow text-accent">{profile.role} · 1337</p>
              <h1 id="hero-heading" className="hero-title mt-4">{profile.firstName}<br /><span className="text-accent">{profile.lastName}</span></h1>
              <p className="mt-5 max-w-[43ch] text-base leading-[1.65] text-muted lg:text-lg">{profile.introduction}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a className="primary-action" href="#work">Explore projects</a>
                <a className="secondary-action" href={profile.github}><CodeXml size={17} aria-hidden="true" />GitHub</a>
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2 font-semibold text-copy">
                  <span className="size-2 rounded-full bg-accent" aria-hidden="true" />Open to internships
                </span>
                <span className="inline-flex items-center gap-1.5"><MapPin size={15} aria-hidden="true" />{profile.location}</span>
              </div>
            </div>
            <figure className="w-full max-w-[21rem] justify-self-center overflow-hidden rounded-2xl border border-accent/30 bg-paper md:max-w-[27rem] md:justify-self-end">
              <img
                className="aspect-square w-full object-cover"
                src={headshot}
                alt={`Professional portrait of ${fullName}`}
                width="1024"
                height="1024"
                fetchPriority="high"
              />
            </figure>
          </section>
        </div>

        <section className="scroll-mt-20 py-9 sm:scroll-mt-22 sm:py-12" id="skills" aria-labelledby="skills-title">
          <div className="site-width">
            <h2 id="skills-title" className="mb-6 text-center text-3xl font-bold tracking-tight sm:mb-7 sm:text-4xl">What I build</h2>
            <ul className="grid gap-3.5 sm:grid-cols-3">
              {capabilities.map(({ name, description, icon: Icon, highlight }) => (
                <li key={name} className={`rounded-xl border p-5 sm:p-6 ${highlight ? 'border-accent bg-accent text-ink' : 'border-edge bg-panel text-copy'}`}>
                  <Icon size={23} className={highlight ? 'text-ink' : 'text-accent'} aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-bold leading-tight">{name}</h3>
                  <p className={`mt-2 leading-relaxed ${highlight ? 'text-ink' : 'text-muted'}`}>{description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="site-width scroll-mt-20 pt-3 pb-12 sm:scroll-mt-22 sm:pb-16" id="work" aria-labelledby="work-title">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h2 id="work-title" className="section-title">Selected work</h2>
            <div className="flex max-w-full flex-wrap gap-1 rounded-2xl border border-edge bg-paper p-1" role="group" aria-label="Filter projects">
              {filters.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className="min-h-11 cursor-pointer rounded-full px-2.5 text-sm font-semibold text-muted transition-colors hover:bg-panel hover:text-copy aria-pressed:bg-accent aria-pressed:text-ink aria-pressed:hover:bg-accent motion-reduce:transition-none sm:px-3"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
          <div className="grid gap-3.5 sm:grid-cols-2">
            {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onSelect={openProject} />)}
          </div>
        </section>

        <section className="scroll-mt-20 border-y border-edge bg-paper py-11 sm:scroll-mt-22 sm:py-15" id="about" aria-labelledby="about-title">
          <div className="site-width grid gap-9 lg:grid-cols-[.88fr_1.12fr] lg:gap-16">
            <div>
              <h2 id="about-title" className="section-title">About me</h2>
              <p className="mt-5 max-w-[49ch] leading-[1.75] text-muted">
                At 1337, I’ve built everything from a Unix shell in C to a Spring Boot service that streams live order updates. I’m looking for a software engineering internship where I can work on APIs, databases, and the systems behind them.
              </p>
              <div className="mt-6 flex items-start gap-4 rounded-xl border border-edge bg-panel p-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent/12 text-accent"><GraduationCap size={21} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-bold">{profile.education.school}</h3>
                  <p className="mt-1 text-sm text-muted">{profile.education.program}</p>
                  <p className="mt-1 text-sm text-muted">{profile.education.period}</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-2xl font-bold tracking-tight">Technical skills</h3>
              <dl className="divide-y divide-edge overflow-hidden rounded-xl border border-edge bg-panel">
                {profile.skills.map(({ area, technologies }) => (
                  <div key={area} className="grid gap-2 p-4 sm:grid-cols-[10rem_1fr] sm:items-start sm:gap-4 sm:p-5">
                    <dt className="pt-0.5 text-sm font-bold">{area}</dt>
                    <dd><Tags technologies={technologies} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="site-width scroll-mt-20 py-10 sm:scroll-mt-22 sm:py-14" id="contact" aria-labelledby="contact-title">
          <div className="rounded-2xl border border-accent/40 bg-panel p-5 text-center sm:p-10">
            <h2 id="contact-title" className="section-title">Let’s connect</h2>
            <p className="mx-auto mt-3 max-w-[42ch] leading-relaxed text-muted">Based in Morocco and open to remote work or relocation.</p>
            <div className="mt-5 flex max-w-full flex-wrap items-center justify-center gap-2.5">
              <a className="primary-action max-w-full text-left" href={`mailto:${profile.email}`}>
                <Mail size={17} className="shrink-0" aria-hidden="true" /><span className="wrap-anywhere">{profile.email}</span>
              </a>
              <a className="secondary-action" href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-edge">
        <div className="site-width flex flex-wrap items-center justify-between gap-4 py-5">
          <Brand />
          <div className="flex gap-4 text-sm font-semibold text-muted">
            <a className="rounded py-2 hover:text-accent" href={profile.github}>GitHub</a>
            <a className="rounded py-2 hover:text-accent" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
      </footer>

      <dialog
        className="m-auto max-h-[calc(100%-2rem)] w-[min(calc(100%-2rem),39rem)] overflow-y-auto rounded-xl border border-edge bg-panel text-copy shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onCancel={(event) => {
          event.preventDefault();
          closeProject();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeProject();
        }}
      >
        <div className="relative p-5 sm:p-8">
          <button
            className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-edge bg-paper hover:bg-white/10"
            type="button"
            aria-label="Close project"
            onClick={closeProject}
          >
            <X size={21} aria-hidden="true" />
          </button>
          {selectedProject && (
            <>
              <p className="eyebrow mb-3 pr-12 text-accent">{selectedProject.featured ? 'Case study · ' : ''}{selectedProject.category}</p>
              <h2 id="project-dialog-title" className="section-title mb-4">{selectedProject.title}</h2>
              <p className="leading-relaxed text-muted">{selectedProject.details}</p>
              <h3 className="mt-5 mb-2 text-lg font-bold">{selectedProject.contributions ? 'My contributions' : 'Project features'}</h3>
              <ul className="mb-5 list-disc space-y-2 ps-5 leading-relaxed text-muted marker:text-accent">
                {projectPoints.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {selectedProject.architecture && (
                <div className="mb-5 rounded-lg border border-edge bg-paper p-4">
                  <h3 className="mb-1 text-lg font-bold">Architecture</h3>
                  <p className="leading-relaxed text-muted">{selectedProject.architecture}</p>
                </div>
              )}
              <Tags technologies={selectedProject.technologies} />
              <div className="mt-6 flex flex-wrap items-start gap-2.5">
                <a className="primary-action" href={selectedProject.repository}><CodeXml size={18} aria-hidden="true" />View on GitHub</a>
                <ShareProject key={selectedProject.id} id={selectedProject.id} />
              </div>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

document.title = `${fullName} | ${profile.role}`;
createRoot(document.getElementById('root')).render(<App />);
