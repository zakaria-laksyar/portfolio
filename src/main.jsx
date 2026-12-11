import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CodeXml, Database, GraduationCap, Layers3, Mail, MapPin, Monitor, Terminal, X } from 'lucide-react';
import ProjectPreview from './ProjectPreview.jsx';
import { profile, projects } from './portfolio.js';
import terminalImage from './assets/retro-terminal.webp';
import './styles.css';

const fullName = `${profile.firstName} ${profile.lastName}`;
const filters = ['All', ...new Set(projects.map(({ category }) => category))];
const skillIcons = { Backend: Database, Frontend: Monitor, 'Systems & infrastructure': Layers3 };

function Brand() {
  return (
    <a className="inline-flex w-fit items-center gap-2.5 text-sm font-bold tracking-tight hover:text-forest" href="#top" aria-label={`${fullName}, back to top`}>
      <span className="grid size-9 shrink-0 place-items-center rounded-[.7rem] bg-night text-accent" aria-hidden="true"><Terminal size={19} strokeWidth={2.2} /></span>
      <span className="hidden sm:inline">{fullName}</span>
    </a>
  );
}

function Tags({ technologies }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
      {technologies.map((technology) => (
        <li key={technology} className="rounded-full border border-[#dce4d5] bg-[#f2f5ed] px-2.5 py-1 text-xs leading-tight font-semibold text-[#485742]">{technology}</li>
      ))}
    </ul>
  );
}

function ProjectCard({ project, onSelect }) {
  const { featured, category, title, description, technologies, repository } = project;

  return (
    <article className={`group overflow-hidden rounded-2xl border border-edge bg-panel transition-[border-color,box-shadow] hover:border-[#b5c3ad] hover:shadow-lg hover:shadow-[#1c2b14]/8 motion-reduce:transition-none ${featured ? 'grid sm:col-span-2 lg:grid-cols-[1.15fr_1fr]' : 'flex flex-col'}`}>
      <ProjectPreview project={project} />
      <div className={`flex flex-1 flex-col items-start gap-3 ${featured ? 'bg-[#edf2e6] p-5 sm:p-8 lg:p-10' : 'p-5 sm:p-6'}`}>
        <p className="eyebrow text-forest">{featured ? 'Featured project · ' : ''}{category}</p>
        <h3 className={`font-bold leading-[1.05] tracking-[-.045em] ${featured ? 'text-4xl sm:text-[3.35rem]' : 'text-[1.75rem]'}`}>{title}</h3>
        <p className="max-w-[44ch] leading-relaxed text-muted">{description}</p>
        <Tags technologies={technologies} />
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-3">
          <button
            className={`cursor-pointer ${featured ? 'primary-action' : 'secondary-action'}`}
            type="button"
            aria-label={`View ${title} project`}
            onClick={() => onSelect(project)}
          >
            Project details
          </button>
          <a className="action text-forest hover:bg-black/5 hover:text-copy" href={repository} aria-label={`${title} source on GitHub`}>
            <CodeXml size={16} aria-hidden="true" />Source
          </a>
        </div>
      </div>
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
      <a className="fixed top-3 left-3 z-30 -translate-y-32 rounded-md bg-accent px-4 py-2 font-bold text-copy focus:translate-y-0" href="#main">Skip to content</a>
      <header className="sticky top-0 z-20 border-b border-edge bg-page/95 backdrop-blur-md">
        <div className="site-width flex min-h-16 items-center justify-between gap-3 sm:grid sm:min-h-18 sm:grid-cols-[1fr_auto_1fr]">
          <Brand />
          <nav className="flex items-center gap-3 text-sm font-semibold text-muted sm:gap-7" aria-label="Main navigation">
            <a className="rounded-full px-2.5 py-2.5 hover:bg-[#eaf0e4] hover:text-copy" href="#work">Projects</a>
            <a className="rounded-full px-2.5 py-2.5 hover:bg-[#eaf0e4] hover:text-copy" href="#about">About</a>
          </nav>
          <a className="secondary-action justify-self-end px-3 sm:px-4" href="#contact">
            <Mail className="hidden sm:block" size={16} aria-hidden="true" />Contact
          </a>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="scroll-mt-20 focus:outline-none">
        <div className="bg-[radial-gradient(ellipse_at_top_right,#e8efdf,transparent_62%)]">
          <section className="site-width grid items-center gap-8 py-10 sm:py-14 md:grid-cols-[.94fr_1.06fr] lg:gap-14 lg:py-17" aria-labelledby="hero-heading">
            <div>
              <p className="eyebrow inline-flex items-center gap-2.5 text-forest">
                <span className="h-px w-7 bg-[#77945d]" aria-hidden="true" />{profile.role}
              </p>
              <h1 id="hero-heading" className="hero-title mt-4">
                <span className="block">{profile.firstName}</span>{' '}
                <span className="block text-forest">{profile.lastName}</span>
              </h1>
              <p className="mt-5 max-w-[41ch] text-base leading-[1.65] text-muted lg:text-lg">{profile.introduction}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <a className="primary-action" href="#work">Explore projects</a>
                <a className="secondary-action" href={profile.github}><CodeXml size={17} aria-hidden="true" />GitHub</a>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d2dfc6] bg-[#edf4e6] px-3 py-1.5 font-semibold text-forest">
                  <span className="size-2 rounded-full bg-[#76994e]" aria-hidden="true" />Open to internships
                </span>
                <span className="inline-flex items-center gap-1.5 text-muted"><MapPin size={15} aria-hidden="true" />{profile.location}</span>
              </div>
            </div>
            <figure className="relative overflow-hidden rounded-[1.35rem] border border-[#323c2c] bg-night shadow-2xl shadow-[#303c1b]/15 sm:rounded-[1.65rem]">
              <img
                className="aspect-[1.45] w-full object-cover"
                src={terminalImage}
                alt=""
                width="1320"
                height="990"
                fetchPriority="high"
              />
            </figure>
          </section>
        </div>

        <section className="scroll-mt-20 border-t border-edge bg-[#f0f2e9] py-10 sm:scroll-mt-22 sm:py-14" id="work" aria-labelledby="work-title">
          <div className="site-width">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-7">
              <h2 id="work-title" className="section-title">Selected work<span className="text-forest">.</span></h2>
              <div className="flex max-w-full flex-wrap gap-1 rounded-2xl border border-edge bg-white/60 p-1" role="group" aria-label="Filter projects">
                {filters.map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={filter === option}
                    onClick={() => setFilter(option)}
                    className="min-h-10 cursor-pointer rounded-full px-3 text-sm font-semibold text-muted transition-colors hover:bg-[#e5eddf] hover:text-copy aria-pressed:bg-night aria-pressed:text-white aria-pressed:hover:bg-night motion-reduce:transition-none"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <p className="sr-only" role="status">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'} shown</p>
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
              {visibleProjects.map((project) => <ProjectCard key={project.id} project={project} onSelect={setSelectedProject} />)}
            </div>
          </div>
        </section>

        <section className="scroll-mt-20 border-y border-edge py-12 sm:scroll-mt-22 sm:py-16" id="about" aria-labelledby="about-title">
          <div className="site-width grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
            <div>
              <h2 id="about-title" className="section-title">About me<span className="text-forest">.</span></h2>
              <p className="mt-5 max-w-[47ch] leading-[1.75] text-muted">
                At 1337, I’ve built everything from a Unix shell in C to a Spring Boot service that streams live order updates. I’m looking for a software engineering internship where I can work on APIs, databases, and the systems behind them.
              </p>
              <div className="mt-6 flex items-start gap-4 rounded-2xl border border-edge bg-[#edf2e6] p-4 sm:p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#dce9d3] text-forest"><GraduationCap size={21} aria-hidden="true" /></span>
                <div>
                  <h3 className="font-bold">{profile.education.school}</h3>
                  <p className="mt-1 text-sm text-muted">{profile.education.program}</p>
                  <p className="mt-1 text-sm text-muted">{profile.education.period}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-2xl font-bold tracking-tight">Technical skills</h3>
              <dl className="divide-y divide-edge overflow-hidden rounded-2xl border border-edge bg-panel">
                {profile.skills.map(({ area, technologies }) => {
                  const Icon = skillIcons[area] ?? CodeXml;

                  return (
                    <div key={area} className="grid gap-3 p-4 sm:grid-cols-[10.25rem_1fr] sm:items-start sm:gap-4 sm:p-5">
                      <dt className="flex items-center gap-2 text-sm font-bold sm:pt-0.5">
                        <Icon size={17} className="shrink-0 text-forest" aria-hidden="true" />{area}
                      </dt>
                      <dd><Tags technologies={technologies} /></dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>
        </section>

        <section className="site-width scroll-mt-20 py-11 sm:scroll-mt-22 sm:py-15" id="contact" aria-labelledby="contact-title">
          <div className="relative isolate flex flex-wrap items-center justify-between gap-6 overflow-hidden rounded-[1.35rem] bg-night p-5 text-white sm:p-9 lg:p-10">
            <div className="project-pattern absolute inset-0 -z-10 text-accent/10 [mask-image:linear-gradient(to_left,black,transparent)]" aria-hidden="true" />
            <div>
              <h2 id="contact-title" className="section-title">Let’s connect<span className="text-accent">.</span></h2>
              <p className="mt-3 max-w-[39ch] leading-relaxed text-[#c7d1bf]">Based in Morocco and open to remote work or relocation.</p>
            </div>
            <div className="flex max-w-full flex-wrap items-center gap-2.5">
              <a className="action max-w-full bg-accent text-left text-copy hover:bg-[#e1ffa0] focus-visible:outline-accent" href={`mailto:${profile.email}`}>
                <Mail size={17} className="shrink-0" aria-hidden="true" /><span className="wrap-anywhere">{profile.email}</span>
              </a>
              <a className="action border-[#56654c] text-white hover:bg-white/10 focus-visible:outline-accent" href={profile.linkedin}>LinkedIn</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-edge">
        <div className="site-width flex flex-wrap items-center justify-between gap-4 py-5">
          <Brand />
          <div className="flex gap-4 text-sm font-semibold text-muted">
            <a className="rounded py-2 hover:text-forest" href={profile.github}>GitHub</a>
            <a className="rounded py-2 hover:text-forest" href={profile.linkedin}>LinkedIn</a>
          </div>
        </div>
      </footer>

      <dialog
        className="m-auto max-h-[calc(100%-2rem)] w-[min(calc(100%-2rem),39rem)] overflow-y-auto rounded-2xl border border-edge bg-panel text-copy shadow-2xl backdrop:bg-[#192016]/65 backdrop:backdrop-blur-sm"
        ref={dialogRef}
        aria-labelledby="project-dialog-title"
        onClose={() => setSelectedProject(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <div className="relative p-5 sm:p-8">
          <button
            className="absolute top-3 right-3 grid size-11 cursor-pointer place-items-center rounded-full border border-edge bg-page hover:bg-[#eaf0e4]"
            type="button"
            aria-label="Close project"
            onClick={() => dialogRef.current.close()}
          >
            <X size={21} aria-hidden="true" />
          </button>
          {selectedProject && (
            <>
              <p className="eyebrow mb-3 pr-12 text-forest">{selectedProject.category}</p>
              <h2 id="project-dialog-title" className="section-title mb-4">{selectedProject.title}<span className="text-forest">.</span></h2>
              <p className="leading-relaxed text-muted">{selectedProject.details}</p>
              <h3 className="mt-5 mb-2 text-lg font-bold">{selectedProject.contributions ? 'My work' : 'Project features'}</h3>
              <ul className="mb-5 list-disc space-y-2 ps-5 leading-relaxed text-muted marker:text-forest">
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
