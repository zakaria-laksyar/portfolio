import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CodeXml, Container, GraduationCap, Mail, MapPin, Monitor, Network, SquareTerminal, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import { profile, projects } from './portfolio.js';
import heroImage from './assets/cobalt-assembly.webp';
import './styles.css';

const fullName = `${profile.firstName} ${profile.lastName}`;
const filters = ['All', ...new Set(projects.map(({ category }) => category))];
const projectIcons = { webserv: Network, minishell: SquareTerminal, inception: Container, cub3d: Monitor };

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
    <a className="inline-flex w-fit items-center gap-3 text-sm font-bold tracking-tight hover:text-blue" href="#top" aria-label={`${fullName}, back to top`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-md bg-copy text-sm font-extrabold tracking-tight text-white" aria-hidden="true">ZL</span>
      <span className="hidden min-[31rem]:inline">{fullName}</span>
    </a>
  );
}

function Tags({ technologies }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology} className="rounded border border-edge bg-paper px-2 py-1 text-xs leading-tight font-semibold text-muted">{technology}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, onSelect }) {
  const { featured, category, title, description, role, technologies, repository } = project;
  const Icon = projectIcons[project.id] ?? CodeXml;

  return (
    <article className={featured ? 'overflow-hidden rounded-xl border border-edge lg:grid lg:grid-cols-[1fr_1.05fr]' : 'grid grid-cols-[auto_minmax(0,1fr)] items-start gap-x-3 gap-y-2 border-b border-edge py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:gap-5 sm:py-6'}>
      {!featured && <div className="grid size-10 place-items-center rounded-md bg-tint text-blue"><Icon size={20} aria-hidden="true" /></div>}
      <div className={featured ? 'flex flex-col items-start gap-3.5 p-5 sm:p-8' : 'flex min-w-0 flex-col items-start gap-2'}>
        <p className="eyebrow text-blue">{featured ? 'Featured case study · ' : ''}{category}</p>
        <h3 className={`font-bold leading-none tracking-tight ${featured ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{title}</h3>
        <p className="max-w-[58ch] leading-relaxed text-muted">{description}</p>
        {role && <p className="max-w-[52ch] border-l-2 border-blue/30 pl-3 text-sm leading-relaxed font-semibold text-copy">{role}</p>}
        <Tags technologies={technologies} />
        {featured && <ProjectActions project={project} onSelect={onSelect} />}
      </div>
      {featured ? <ProjectPreview /> : <ProjectActions project={project} onSelect={onSelect} />}
    </article>
  );
}

function ProjectActions({ project, onSelect }) {
  const { featured, title, repository, id } = project;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${featured ? 'mt-1' : 'col-start-2 sm:col-start-auto sm:justify-end sm:self-center'}`}>
      <a
        className={featured ? 'primary-action' : 'secondary-action'}
        href={projectUrl(id)}
        aria-haspopup="dialog"
        aria-label={featured ? `Read case study for ${title}` : `Project details for ${title}`}
        onClick={(event) => onSelect(event, project)}
      >
        {featured ? 'Read case study' : 'Project details'}
      </a>
      <a className="action px-3 text-blue hover:bg-tint" href={repository} aria-label={`${title} source on GitHub`}>
        <CodeXml size={16} aria-hidden="true" />Source
      </a>
    </div>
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
      <header className="sticky top-0 z-20 border-b border-edge bg-white/95 backdrop-blur-md">
        <div className="site-width flex min-h-16 items-center justify-between gap-3 sm:min-h-18">
          <Brand />
          <nav className="flex items-center gap-2.5 text-sm font-semibold text-muted sm:gap-5" aria-label="Main navigation">
            <a className="rounded-md px-1.5 py-3 hover:text-blue sm:px-2" href="#work">Projects</a>
            <a className="rounded-md px-1.5 py-3 hover:text-blue sm:px-2" href="#about">About</a>
            <a className="rounded-md border border-[#d7e0ff] bg-tint px-3 py-2.5 font-bold text-blue hover:bg-[#dfe7ff] sm:px-4" href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
        <section className="site-width grid items-center gap-8 py-9 sm:py-12 md:grid-cols-[.97fr_1.03fr] lg:gap-13 lg:py-16" aria-labelledby="hero-heading">
          <div>
            <p className="eyebrow text-blue">{profile.role} · 1337</p>
            <h1 id="hero-heading" className="hero-title mt-5">
              <span className="block">{profile.firstName}</span>{' '}
              <span className="block">{profile.lastName}</span>
            </h1>
            <p className="mt-5 max-w-[43ch] text-base leading-[1.65] text-muted lg:text-lg">{profile.introduction}</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <a className="primary-action" href="#work">Explore projects</a>
              <a className="secondary-action" href={profile.github}><CodeXml size={17} aria-hidden="true" />GitHub</a>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-edge pt-4 text-sm text-muted">
              <span className="inline-flex items-center gap-2 font-semibold text-copy">
                <span className="size-2 rounded-full bg-blue" aria-hidden="true" />Open to internships
              </span>
              <span className="inline-flex items-center gap-1.5"><MapPin size={15} aria-hidden="true" />{profile.location}</span>
            </div>
          </div>
          <figure className="overflow-hidden rounded-lg bg-blue">
            <img
              className="aspect-[1.36] w-full object-cover md:aspect-[1.23]"
              src={heroImage}
              alt=""
              width="1320"
              height="990"
              fetchPriority="high"
            />
          </figure>
        </section>

        <section className="site-width scroll-mt-20 border-t border-edge pt-9 pb-12 sm:scroll-mt-22 sm:pt-12 sm:pb-16" id="work" aria-labelledby="work-title">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <h2 id="work-title" className="section-title">Selected work</h2>
            <div className="flex max-w-full flex-wrap gap-1" role="group" aria-label="Filter projects">
              {filters.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className="min-h-10 cursor-pointer rounded-md px-2.5 text-sm font-semibold text-muted transition-colors hover:bg-paper hover:text-copy aria-pressed:bg-tint aria-pressed:text-blue motion-reduce:transition-none sm:px-3"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
          <div>
            {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onSelect={openProject} />)}
          </div>
        </section>

        <section className="scroll-mt-20 border-y border-edge bg-paper py-12 sm:scroll-mt-22 sm:py-15" id="about" aria-labelledby="about-title">
          <div className="site-width grid gap-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 id="about-title" className="section-title">About me</h2>
              <p className="mt-5 max-w-[49ch] leading-[1.75] text-muted">
                At 1337, I’ve built everything from a Unix shell in C to a Spring Boot service that streams live order updates. I’m looking for a software engineering internship where I can work on APIs, databases, and the systems behind them.
              </p>
              <div className="mt-6 flex items-start gap-4 border-t border-edge pt-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-tint text-blue"><GraduationCap size={21} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-bold">{profile.education.school}</h3>
                  <p className="mt-1 text-sm text-muted">{profile.education.program}</p>
                  <p className="mt-1 text-sm text-muted">{profile.education.period}</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="mb-4 text-2xl font-bold tracking-tight">Technical skills</h3>
              <dl className="divide-y divide-edge border-y border-edge">
                {profile.skills.map(({ area, technologies }) => (
                  <div key={area} className="grid gap-2 py-4 sm:grid-cols-[10rem_1fr] sm:items-start sm:gap-4">
                    <dt className="pt-0.5 text-sm font-bold">{area}</dt>
                    <dd><Tags technologies={technologies} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="site-width scroll-mt-20 py-10 sm:scroll-mt-22 sm:py-14" id="contact" aria-labelledby="contact-title">
          <div className="relative isolate flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-lg bg-blue p-5 text-white sm:p-9">
            <div className="technical-grid absolute inset-0 -z-10 text-white/12 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
            <div>
              <h2 id="contact-title" className="section-title">Let’s connect</h2>
              <p className="mt-3 max-w-[41ch] leading-relaxed text-[#edf1ff]">Based in Morocco and open to remote work or relocation.</p>
            </div>
            <div className="flex max-w-full flex-wrap items-center gap-2.5">
              <a className="action max-w-full bg-white text-left text-blue hover:bg-tint focus-visible:outline-white" href={`mailto:${profile.email}`}>
                <Mail size={17} className="shrink-0" aria-hidden="true" /><span className="wrap-anywhere">{profile.email}</span>
              </a>
              <a className="action border-white/45 text-white hover:bg-white/15 focus-visible:outline-white" href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-edge">
        <div className="site-width flex flex-wrap items-center justify-between gap-4 py-5">
          <Brand />
          <div className="flex gap-4 text-sm font-semibold text-muted">
            <a className="rounded py-2 hover:text-blue" href={profile.github}>GitHub</a>
            <a className="rounded py-2 hover:text-blue" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
      </footer>

      <dialog
        className="m-auto max-h-[calc(100%-2rem)] w-[min(calc(100%-2rem),39rem)] overflow-y-auto rounded-xl border border-edge bg-white text-copy shadow-2xl backdrop:bg-[#11152c]/65 backdrop:backdrop-blur-sm"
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
            className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-md border border-edge bg-paper hover:bg-tint"
            type="button"
            aria-label="Close project"
            onClick={closeProject}
          >
            <X size={21} aria-hidden="true" />
          </button>
          {selectedProject && (
            <>
              <p className="eyebrow mb-3 pr-12 text-blue">{selectedProject.featured ? 'Case study · ' : ''}{selectedProject.category}</p>
              <h2 id="project-dialog-title" className="section-title mb-4">{selectedProject.title}</h2>
              <p className="leading-relaxed text-muted">{selectedProject.details}</p>
              <h3 className="mt-5 mb-2 text-lg font-bold">{selectedProject.contributions ? 'My contributions' : 'Project features'}</h3>
              <ul className="mb-5 list-disc space-y-2 ps-5 leading-relaxed text-muted marker:text-blue">
                {projectPoints.map((point) => <li key={point}>{point}</li>)}
              </ul>
              {selectedProject.architecture && (
                <div className="mb-5 rounded-md border border-[#d7e0ff] bg-tint p-4">
                  <h3 className="mb-1 text-lg font-bold">Architecture</h3>
                  <p className="leading-relaxed text-muted">{selectedProject.architecture}</p>
                </div>
              )}
              <Tags technologies={selectedProject.technologies} />
              <a className="primary-action mt-6" href={selectedProject.repository}><CodeXml size={18} aria-hidden="true" />View on GitHub</a>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}

document.title = `${fullName} | ${profile.role}`;
createRoot(document.getElementById('root')).render(<App />);
