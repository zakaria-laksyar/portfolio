import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CodeXml, GraduationCap, Mail, MapPin, Terminal, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import { profile, projects } from './portfolio.js';
import terminalImage from './assets/retro-terminal.webp';
import './styles.css';

const fullName = `${profile.firstName} ${profile.lastName}`;
const filters = ['All', ...new Set(projects.map(({ category }) => category))];

function Brand() {
  return (
    <a className="inline-flex w-fit items-center gap-2.5 text-sm font-bold tracking-tight hover:text-accent" href="#top" aria-label={`${fullName}, back to top`}>
      <span className="grid size-8 place-items-center rounded-md bg-accent text-page" aria-hidden="true"><Terminal size={18} strokeWidth={2.3} /></span>
      <span className="max-[370px]:hidden sm:hidden">{profile.firstName}</span>
      <span className="hidden sm:inline">{fullName}</span>
    </a>
  );
}

function Tags({ technologies }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology} className="rounded border border-edge bg-white/3 px-2 py-1 font-mono text-xs leading-tight text-[#cad5c5]">{technology}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, onSelect }) {
  const { featured, category, title, description, technologies, repository } = project;

  return (
    <article className={`group overflow-hidden rounded-xl border border-edge bg-panel transition-colors hover:border-[#526449] motion-reduce:transition-none ${featured ? 'grid sm:col-span-2 md:grid-cols-[1fr_1.15fr]' : 'flex flex-col'}`}>
      {!featured && <ProjectPreview project={project} />}
      <div className={`flex flex-1 flex-col items-start gap-3 ${featured ? 'p-5 sm:p-8 lg:p-10' : 'p-5 sm:p-6'}`}>
        <p className="eyebrow text-muted">{featured ? 'Featured project · ' : ''}{category}</p>
        <h3 className={`font-bold leading-none tracking-tight ${featured ? 'text-4xl sm:text-5xl' : 'text-2xl'}`}>{title}</h3>
        <p className="max-w-[37ch] leading-relaxed text-muted">{description}</p>
        <Tags technologies={technologies} />
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-1 pt-2">
          <button
            className="min-h-11 cursor-pointer text-left text-sm font-bold text-accent hover:underline"
            type="button"
            aria-label={`View ${title} project`}
            onClick={() => onSelect(project)}
          >
            Project details
          </button>
          <a className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-muted hover:text-copy hover:underline" href={repository} aria-label={`${title} source on GitHub`}>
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
  const [selectedProject, setSelectedProject] = useState(null);
  const dialogRef = useRef(null);
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.category === filter);

  useEffect(() => {
    if (selectedProject) dialogRef.current.showModal();
  }, [selectedProject]);

  const projectPoints = selectedProject?.contributions ?? selectedProject?.features;

  return (
    <>
      <a className="fixed top-3 left-3 z-30 -translate-y-32 rounded-md bg-accent px-4 py-2 font-bold text-page focus:translate-y-0" href="#main">Skip to content</a>
      <header className="border-b border-edge" id="top">
        <div className="site-width flex min-h-17 items-center justify-between gap-3 sm:grid sm:min-h-19 sm:grid-cols-[1fr_auto_1fr]">
          <Brand />
          <nav className="flex items-center gap-4 text-sm font-semibold text-muted sm:gap-8" aria-label="Main navigation">
            <a className="py-2 hover:text-accent" href="#work">Projects</a>
            <a className="py-2 hover:text-accent" href="#about">About</a>
          </nav>
          <a className="action min-h-10 justify-self-end border-edge px-3 text-accent hover:bg-accent/10" href="#contact">
            <Mail className="hidden sm:block" size={16} aria-hidden="true" />Contact
          </a>
        </div>
      </header>

      <main id="main">
        <section className="site-width grid items-center gap-8 py-10 sm:py-13 md:grid-cols-[.98fr_1.02fr] lg:gap-16" aria-labelledby="hero-heading">
          <div>
            <p className="eyebrow flex items-center gap-2.5 text-accent">
              <span className="h-px w-6 bg-accent" aria-hidden="true" />{profile.role}
            </p>
            <h1 id="hero-heading" className="mt-4 text-[clamp(3.55rem,8vw,7.15rem)] leading-[.89] font-[790] tracking-[-.085em]">
              <span className="block">{profile.firstName}</span>
              <span className="block text-accent">{profile.lastName}</span>
            </h1>
            <p className="mt-5 max-w-[42ch] text-base leading-[1.65] text-muted lg:text-lg">{profile.introduction}</p>
            <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6">
              <a className="primary-action" href="#work">Explore projects</a>
              <a className="secondary-action" href={profile.github}><CodeXml size={17} aria-hidden="true" />GitHub</a>
            </div>
          </div>
          <figure className="relative overflow-hidden rounded-xl border border-edge bg-panel">
            <img
              className="aspect-[1.45] w-full object-cover"
              src={terminalImage}
              alt=""
              width="1320"
              height="990"
              fetchPriority="high"
            />
            <figcaption className="flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-edge px-3.5 py-2.5 font-mono text-xs text-muted sm:px-4">
              <span className="inline-flex items-center gap-1.5"><MapPin size={13} aria-hidden="true" />{profile.location}</span>
              <span>Open to internships</span>
            </figcaption>
          </figure>
        </section>

        <section className="border-y border-edge bg-panel" aria-label="Core technologies">
          <ul className="site-width flex flex-wrap items-center gap-x-5 gap-y-2 py-4 text-sm font-semibold text-muted sm:justify-between sm:py-5 lg:px-3">
            {['Java', 'Spring Boot', 'PostgreSQL', 'React', 'C / C++', 'Docker'].map((name) => (
              <li key={name} className="flex items-center gap-2.5"><span className="size-1 rounded-full bg-accent/75" aria-hidden="true" />{name}</li>
            ))}
          </ul>
        </section>

        <section className="site-width scroll-mt-5 py-11 sm:py-15" id="work" aria-labelledby="work-title">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <h2 id="work-title" className="section-title">Selected work<span className="text-accent">.</span></h2>
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-edge bg-panel p-1" role="group" aria-label="Filter projects">
              {filters.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={filter === option}
                  onClick={() => setFilter(option)}
                  className="min-h-9 cursor-pointer rounded px-2.5 text-sm font-semibold text-muted hover:text-copy aria-pressed:bg-[#2c3b20] aria-pressed:text-accent sm:px-3"
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />)}
          </div>
        </section>

        <section className="scroll-mt-5 border-y border-edge bg-panel py-12 sm:py-16" id="about" aria-labelledby="about-title">
          <div className="site-width grid gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
            <div>
              <h2 id="about-title" className="section-title">About me<span className="text-accent">.</span></h2>
              <p className="mt-4 max-w-[49ch] leading-relaxed text-muted">
                At 1337, I’ve built everything from a Unix shell in C to a Spring Boot service that streams live order updates. I’m looking for a software engineering internship where I can work on APIs, databases, and the systems behind them.
              </p>
              <div className="mt-6 flex items-start gap-3.5 rounded-lg border border-edge bg-page px-4 py-4">
                <GraduationCap className="mt-0.5 shrink-0 text-accent" size={21} aria-hidden="true" />
                <div>
                  <h3 className="font-bold">{profile.education.school}</h3>
                  <p className="mt-1 text-sm text-muted">{profile.education.program}</p>
                  <p className="mt-1 font-mono text-xs text-muted">{profile.education.period}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-xl font-bold tracking-tight">Technical skills</h3>
              <dl className="divide-y divide-edge rounded-xl border border-edge bg-page">
                {profile.skills.map(({ area, technologies }) => (
                  <div key={area} className="grid gap-2.5 px-4 py-4 sm:grid-cols-[9rem_1fr] sm:items-start sm:gap-4">
                    <dt className="text-sm font-bold">{area}</dt>
                    <dd><Tags technologies={technologies} /></dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="site-width scroll-mt-5 py-12 sm:py-16" id="contact" aria-labelledby="contact-title">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-xl border border-[#445435] bg-[radial-gradient(ellipse_at_top_right,#2a391e,transparent_72%)] bg-panel p-5 sm:p-9 lg:p-10">
            <div>
              <h2 id="contact-title" className="section-title">Let’s connect<span className="text-accent">.</span></h2>
              <p className="mt-3 max-w-[39ch] leading-relaxed text-muted">Based in Morocco and open to remote work or relocation.</p>
            </div>
            <div className="flex max-w-full flex-wrap items-center gap-2.5">
              <a className="primary-action max-w-full text-left break-all" href={`mailto:${profile.email}`}><Mail size={17} className="shrink-0" aria-hidden="true" />{profile.email}</a>
              <a className="secondary-action" href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-edge">
        <div className="site-width flex flex-wrap items-center justify-between gap-3 py-5">
          <Brand />
          <div className="flex gap-4 text-sm font-semibold text-muted">
            <a className="hover:text-accent" href={profile.github}>GitHub</a>
            <a className="hover:text-accent" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
      </footer>

      <dialog
        className="m-auto max-h-[calc(100%-2rem)] w-[min(calc(100%-2rem),38rem)] overflow-y-auto rounded-xl border border-[#4d5a3d] bg-panel text-copy backdrop:bg-black/75 backdrop:backdrop-blur-sm"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="relative p-5 sm:p-8">
          <button
            className="absolute top-3 right-3 grid size-10 cursor-pointer place-items-center rounded-md border border-edge bg-page hover:bg-white/10"
            type="button"
            aria-label="Close project"
            onClick={() => dialogRef.current.close()}
          >
            <X size={21} aria-hidden="true" />
          </button>
          {selectedProject && (
            <>
              <p className="eyebrow mb-3 pr-10 text-accent">{selectedProject.category}</p>
              <h2 id="project-dialog-title" className="section-title mb-4">{selectedProject.title}<span className="text-accent">.</span></h2>
              <p className="leading-relaxed text-muted">{selectedProject.details}</p>
              <h3 className="mt-5 mb-2 text-lg font-bold">{selectedProject.contributions ? 'My work' : 'Project features'}</h3>
              <ul className="mb-5 list-disc space-y-2 ps-5 leading-relaxed text-muted marker:text-accent">
                {projectPoints.map((point) => <li key={point}>{point}</li>)}
              </ul>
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
