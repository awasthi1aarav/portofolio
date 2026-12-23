import { Suspense, lazy, useEffect, useLayoutEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowUpRight, FileText, Menu, Sparkles, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  DISCIPLINES,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from './data/portfolioData';
import { CustomCursor } from './components/CustomCursor';
import { ProjectSchematic } from './components/Schematics';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ReviewerDossier } from './components/ReviewerDossier';

gsap.registerPlugin(ScrollTrigger);

const SpatialSculpture3D = lazy(() => import('./components/SpatialSculpture3D'));

type ViewMode = 'studio' | 'overview';

function getInitial3D(): boolean {
  if (typeof window === 'undefined') return true;
  const params = new URLSearchParams(window.location.search);
  if (params.get('3d') === 'off') return false;
  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function getInitialView(): ViewMode {
  if (typeof window === 'undefined') return 'studio';
  const params = new URLSearchParams(window.location.search);
  return params.get('mode') === 'overview' ? 'overview' : 'studio';
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialView);
  const [sceneEnabled, setSceneEnabled] = useState<boolean>(getInitial3D);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [projectFilter, setProjectFilter] = useState<'all' | ProjectCategory>('all');
  const [activeSection, setActiveSection] = useState<string>('top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);

  const visibleProjects =
    projectFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 860) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Native scroll progress + desktop fine-pointer Lenis smooth scroll
  useEffect(() => {
    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    if (reduced || !isFine || viewMode === 'overview') {
      return () => window.removeEventListener('scroll', updateProgress);
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenis.on('scroll', (e: { progress?: number }) => {
      ScrollTrigger.update();
      if (typeof e.progress === 'number') setScrollPct(e.progress);
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [viewMode]);

  // Active section observer for clean nav indicator
  useEffect(() => {
    if (viewMode === 'overview') return;
    const ids = ['top', 'work', 'about', 'capabilities', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (hit[0]?.target.id) setActiveSection(hit[0].target.id);
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.35] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [viewMode]);

  // Quiet, GPU-only GSAP entrance & scroll reveals
  useLayoutEffect(() => {
    if (viewMode === 'overview') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-hero-enter]',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );

      gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [viewMode, projectFilter]);

  return (
    <div className="studio-shell">
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Subtle hairline top scroll progress */}
      <div
        className="scroll-hairline no-print"
        style={{ transform: `scaleX(${scrollPct})` }}
        aria-hidden="true"
      />

      {/* Sculptural 3D Obsidian Monolith (lazy-loaded, hardware-tiered, portrait-aware) */}
      {viewMode === 'studio' && sceneEnabled && (
        <Suspense fallback={null}>
          <SpatialSculpture3D />
        </Suspense>
      )}

      {/* Ambient radial depth veil */}
      <div className="studio-vignette" aria-hidden="true" />

      {/* ULTRA-CLEAN FLOATING HEADER */}
      <header className="studio-header no-print">
        <div className="studio-header-inner">
          <a
            href="#top"
            className="studio-wordmark"
            onClick={(e) => {
              if (viewMode === 'overview') {
                e.preventDefault();
                setViewMode('studio');
              }
            }}
          >
            <span className="wordmark-dot" aria-hidden="true" />
            <span>Aarav Awasthi</span>
          </a>

          {viewMode === 'studio' && (
            <nav className="studio-nav" aria-label="Primary navigation">
              <a href="#work" className={activeSection === 'work' ? 'is-active' : undefined}>
                Work
              </a>
              <a href="#about" className={activeSection === 'about' ? 'is-active' : undefined}>
                About
              </a>
              <a
                href="#capabilities"
                className={activeSection === 'capabilities' ? 'is-active' : undefined}
              >
                Highlights
              </a>
              <a href="#contact" className={activeSection === 'contact' ? 'is-active' : undefined}>
                Contact
              </a>
            </nav>
          )}

          <div className="studio-header-actions">
            <button
              type="button"
              className={viewMode === 'overview' ? 'nav-pill is-solid' : 'nav-pill'}
              onClick={() => {
                setViewMode((m) => (m === 'overview' ? 'studio' : 'overview'));
                setMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <FileText size={13} />
              <span>{viewMode === 'overview' ? 'Back to Portfolio' : 'Summary'}</span>
            </button>

            {viewMode === 'studio' && (
              <button
                type="button"
                className="mobile-toggle-btn"
                aria-expanded={mobileMenuOpen}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileMenuOpen((v) => !v)}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            )}
          </div>
        </div>

        {/* Clean Mobile Drawer */}
        {mobileMenuOpen && viewMode === 'studio' && (
          <div className="mobile-sheet" role="dialog" aria-label="Mobile navigation">
            <nav className="mobile-sheet-nav">
              <a href="#work" onClick={() => setMobileMenuOpen(false)}>
                <span>01</span> Work
              </a>
              <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                <span>02</span> About
              </a>
              <a href="#capabilities" onClick={() => setMobileMenuOpen(false)}>
                <span>03</span> Highlights
              </a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                <span>04</span> Contact
              </a>
            </nav>
            <div className="mobile-sheet-footer">
              <a href={`mailto:${PROFILE.email}`} className="mobile-sheet-email">
                {PROFILE.email}
              </a>
              <button
                type="button"
                className="scene-toggle-link"
                onClick={() => setSceneEnabled((v) => !v)}
              >
                <Sparkles size={13} /> 3D Scene: {sceneEnabled ? 'On' : 'Off'}
              </button>
            </div>
          </div>
        )}
      </header>

      {viewMode === 'overview' ? (
        <ReviewerDossier
          onSelectProject={setSelectedProject}
          onExitReviewerMode={() => setViewMode('studio')}
        />
      ) : (
        <main id="main-content" className="studio-main">
          {/* 01. CINEMATIC DARK SPATIAL HERO */}
          <section id="top" className="studio-hero">
            <div className="studio-container hero-grid">
              <div className="hero-content">
                <p className="eyebrow" data-hero-enter>
                  St. Fidelis College, Lucknow / Class XII
                </p>

                <h1 className="hero-headline" data-hero-enter>
                  Building projects, leading teams, and <em>making things work.</em>
                </h1>

                <p className="hero-lead" data-hero-enter>
                  Class XII student in Lucknow. I build hardware and software projects, co-founded
                  NACT through NCC, run YouTube channels with 86K+ subscribers, and compete in
                  piano and swimming.
                </p>

                <div className="hero-actions" data-hero-enter>
                  <a href="#work" className="btn-ivory" data-cursor-label="WORK">
                    Explore Work <ArrowDownRight size={16} />
                  </a>
                  <button
                    type="button"
                    className="btn-glass"
                    data-cursor-label="PDF"
                    onClick={() => {
                      setViewMode('overview');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    Portfolio Summary <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>

              <div className="hero-proof-strip" data-hero-enter>
                {PROFILE.proofBar.map((item) => (
                  <span key={item} className="proof-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 02. SELECTED WORK */}
          <section id="work" className="studio-section">
            <div className="studio-container">
              <div className="section-head" data-reveal>
                <div>
                  <span className="section-kicker">01 / Selected Work</span>
                  <h2 className="section-title">
                    Projects &amp; <em>builds</em>
                  </h2>
                </div>

                <div className="filter-tabs" role="group" aria-label="Filter projects">
                  {(
                    [
                      { id: 'all', label: `All (${PROJECTS.length})` },
                      { id: 'hardware', label: 'Hardware' },
                      { id: 'space', label: 'Space & AI' },
                      { id: 'fullstack', label: 'Full-Stack' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      className={projectFilter === tab.id ? 'filter-tab is-active' : 'filter-tab'}
                      aria-pressed={projectFilter === tab.id}
                      onClick={() => setProjectFilter(tab.id)}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bento-grid">
                {visibleProjects.map((project, idx) => {
                  const isFeatured = idx === 0 && projectFilter === 'all';
                  const isWip =
                    project.status.toLowerCase().includes('progress') ||
                    project.status.toLowerCase().includes('concept');

                  return (
                    <article
                      key={project.id}
                      className={isFeatured ? 'bento-card is-featured' : 'bento-card'}
                      data-reveal
                      data-cursor-label="VIEW"
                      onClick={() => setSelectedProject(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      }}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect ${project.title} technical specification`}
                    >
                      <div className="bento-media">
                        {project.heroImage ? (
                          <img
                            src={project.heroImage.url}
                            alt={project.heroImage.alt}
                            loading={idx < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                          />
                        ) : project.schematicId ? (
                          <div className="bento-schematic">
                            <ProjectSchematic id={project.schematicId} dark />
                          </div>
                        ) : null}
                      </div>

                      <div className="bento-body">
                        <div className="bento-meta">
                          <span className="bento-index">
                            {project.index} / {project.year}
                          </span>
                          <span className={isWip ? 'bento-status is-wip' : 'bento-status'}>
                            {project.status}
                          </span>
                        </div>

                        <h3 className="bento-title">{project.title}</h3>
                        <p className="bento-desc">{project.problem}</p>

                        <div className="bento-stack">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span key={tech} className="bento-tag">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="bento-foot">
                          <span className="bento-cta">
                            View details <ArrowUpRight size={14} />
                          </span>
                          {project.links[0] && (
                            <a
                              href={project.links[0].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="bento-ext"
                              onClick={(e) => e.stopPropagation()}
                            >
                              {project.links[0].label}
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 03. ABOUT & CREDENTIALS LEDGER */}
          <section id="about" className="studio-section section-bordered">
            <div className="studio-container about-split">
              <div className="about-story" data-reveal>
                <span className="section-kicker">02 / About</span>
                <h2 className="section-title">
                  A bit about <em>me.</em>
                </h2>
                <p className="about-copy">{PROFILE.aboutParagraph}</p>
                <p className="about-meta-line">
                  {PROFILE.school} | {PROFILE.icse}
                </p>
              </div>

              <div className="ledger-card" data-reveal>
                <div className="ledger-head">
                  <span className="section-kicker">Highlights &amp; Credentials</span>
                </div>
                <ul className="ledger-list">
                  <li>
                    <span>ICSE Class X, St. Fidelis College</span>
                    <strong>95.2%</strong>
                  </li>
                  <li>
                    <span>NCC CATC-230, 64 UP Battalion</span>
                    <strong>Best Cadet</strong>
                  </li>
                  <li>
                    <span>NACT (NCC Community Initiative)</span>
                    <strong>Co-Founder</strong>
                  </li>
                  {CERTIFICATIONS.map((c) => (
                    <li key={c.name}>
                      <span>{c.name}</span>
                      <strong>{c.score}</strong>
                    </li>
                  ))}
                  <li>
                    <span>Piano, U.P. Mahotsav</span>
                    <strong>1st Place</strong>
                  </li>
                  <li>
                    <span>YouTube (@Skygliders_ &amp; Zenith)</span>
                    <strong>86K+</strong>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 04. CAPABILITIES & RECOGNITION (COHESIVE OBSIDIAN GRID) */}
          <section id="capabilities" className="studio-section section-bordered">
            <div className="studio-container">
              <div className="section-head" data-reveal>
                <div>
                  <span className="section-kicker">03 / Highlights</span>
                  <h2 className="section-title">
                    Projects, NCC, <em>academics &amp; more</em>
                  </h2>
                </div>
              </div>

              <div className="cap-grid">
                {DISCIPLINES.map((item) => (
                  <div key={item.num} className="cap-cell" data-reveal>
                    <span className="cap-num">{item.num}</span>
                    <h3 className="cap-title">{item.name}</h3>
                    <p className="cap-desc">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 05. CONTACT */}
          <section id="contact" className="studio-section section-bordered contact-band">
            <div className="studio-container contact-inner" data-reveal>
              <span className="section-kicker">04 / Contact</span>
              <h2 className="contact-headline">
                Want to connect or <em>work together?</em>
              </h2>
              <p className="contact-sub">
                Reach out anytime about projects, school or NCC initiatives, creative work, or collaborations.
              </p>

              <div className="contact-actions">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="btn-ivory"
                  data-cursor-label="MAIL"
                >
                  {PROFILE.email} <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  className="btn-glass"
                  onClick={() => {
                    setViewMode('overview');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <FileText size={14} /> Open Print Summary
                </button>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* QUIET STUDIO FOOTER */}
      <footer className="studio-footer no-print">
        <div className="studio-container footer-row">
          <div className="footer-left">
            <span>© 2026 {PROFILE.name}</span>
            <span className="footer-sep">/</span>
            <span>{PROFILE.location}</span>
          </div>

          <div className="footer-right">
            <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.links.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={PROFILE.links.youtubeSkygliders} target="_blank" rel="noopener noreferrer">
              @Skygliders_
            </a>
            <button
              type="button"
              className="scene-toggle-link"
              onClick={() => setSceneEnabled((v) => !v)}
              title="Toggle 3D background sculpture for ultra-low-end devices"
            >
              3D: {sceneEnabled ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
