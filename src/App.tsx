import { Suspense, lazy, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, FileText, Menu, X } from 'lucide-react';
import {
  CERTIFICATIONS,
  DISCIPLINES,
  PROFILE,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
} from './data/portfolioData';
import { LangCode, TRANSLATIONS } from './data/i18n';
import { ambientAudio, MoodTrackId } from './components/AmbientAudio';
import { CustomCursor } from './components/CustomCursor';
import { LanguagePicker } from './components/LanguagePicker';
import { SoundPicker } from './components/SoundPicker';
import { AnimatedText, FadeIn, Magnet } from './components/MotionPrimitives';
import { ProjectSchematic } from './components/Schematics';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ReviewerDossier } from './components/ReviewerDossier';

gsap.registerPlugin(ScrollTrigger);

// Lazy-loaded scroll-driven 3D WebGL layer (0 bytes in Plain mode)
const ScrollWorld3D = lazy(() => import('./components/ScrollWorld3D'));

type ViewMode = 'plain' | '3d' | 'overview';
type PaletteId = 'cobalt' | 'lime' | 'violet' | 'orange';

const PALETTES: { id: PaletteId; label: string; swatch: string; hex: number }[] = [
  { id: 'cobalt', label: 'Obsidian + Electric Blue', swatch: '#3B82F6', hex: 0x3b82f6 },
  { id: 'lime', label: 'Carbon + Volt Lime', swatch: '#CCFF00', hex: 0xccff00 },
  { id: 'violet', label: 'Void + Electric Violet', swatch: '#8B5CF6', hex: 0x8b5cf6 },
  { id: 'orange', label: 'Matte + Signal Orange', swatch: '#FF5500', hex: 0xff5500 },
];

type MarqueeTile =
  | { kind: 'img'; src: string; alt: string; tag: string }
  | { kind: 'card'; index: string; title: string; meta: string; status: string };

const HERO_SHOWCASE_POOL = [
  {
    src: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation3.jpeg',
    alt: 'SecureX physical scale military-base security system simulation',
    left: 'SECUREX // MILITARY-BASE SECURITY SIMULATION',
    right: 'MICFEST 2025 · NAFERION',
  },
  {
    src: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_7.jpeg',
    alt: 'ESP32 board close-up for Shakti Tag',
    left: 'SHAKTI TAG // ESP32 · SIM800L · TINYGPS++',
    right: 'DST INSPIRE MANAK',
  },
  {
    src: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_9.jpeg',
    alt: 'Shakti Tag bench hardware kit with 3.7V Li-Ion and DC-DC buck regulator',
    left: 'SHAKTI TAG // 3.7V LI-ION + DC-DC BUCK RAIL',
    right: 'HARDWARE PROTOTYPE',
  },
  {
    src: '/media/aura_live.png',
    alt: 'AURA Crew Health System live NASA Space Apps dashboard',
    left: 'AURA // CREW HEALTH & NASA 5 HAZARDS DASHBOARD',
    right: 'ORBITAL FIVE · 2026',
  },
  {
    src: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_11.jpeg',
    alt: 'Shakti Tag wired breadboard assembly',
    left: 'SHAKTI TAG // WIRED BREADBOARD BENCH',
    right: 'ESP32 · UART1 / UART2',
  },
];

const MARQUEE_ROW_1: MarqueeTile[] = [
  {
    kind: 'img',
    src: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation3.jpeg',
    alt: 'SecureX physical military-base model',
    tag: '01 · SECUREX · MICFEST 2025',
  },
  {
    kind: 'img',
    src: '/media/aura_live.png',
    alt: 'AURA Crew Health live dashboard',
    tag: '03 · AURA · ORBITAL FIVE',
  },
  {
    kind: 'img',
    src: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_11.jpeg',
    alt: 'Shakti Tag breadboard wiring',
    tag: '02 · SHAKTI TAG (ESP32)',
  },
  {
    kind: 'img',
    src: '/media/lc41_live.png',
    alt: 'LC-41 JPL Mission Control terminal',
    tag: '04 · LC-41 · VOYAGER 1',
  },
  {
    kind: 'img',
    src: 'https://raw.githubusercontent.com/awasthi1aarav/-SecureX-Simulation/main/SecureX%20Simulation7.jpeg',
    alt: 'SecureX presented live at MICFEST 2025',
    tag: '01 · NAFERION LIVE DEMO',
  },
  { kind: 'card', index: '05', title: 'ARGUS', meta: 'Shakti Tag 2.0 Modular Architecture', status: 'Work in Progress' },
];

const MARQUEE_ROW_2: MarqueeTile[] = [
  { kind: 'card', index: '06', title: 'Solar Sun Tracker', meta: 'Closed-Loop LDR + Servo Rig', status: 'Work in Progress' },
  {
    kind: 'img',
    src: 'https://raw.githubusercontent.com/awasthi1aarav/Shakti_Tag/main/Shakti_Tag_9.jpeg',
    alt: 'Shakti Tag hardware kit',
    tag: '02 · 3.7V LI-ION + BUCK REG',
  },
  { kind: 'card', index: '07', title: 'Orderly Bites', meta: 'QR Restaurant Operations SaaS', status: 'Work in Progress' },
  { kind: 'card', index: '08', title: 'Ped-Rakshak', meta: 'DST INSPIRE MANAK Concept', status: 'Concept Stage' },
  { kind: 'card', index: 'NCC', title: 'NACT · CATC-230', meta: 'Co-Founder & Best Cadet (64 UP Bn)', status: 'Leadership' },
  { kind: 'card', index: '86K+', title: '@Skygliders_ & Zenith', meta: 'YouTube Audience · Video & 3D', status: 'Digital Media' },
];

function getInitialMode(): ViewMode {
  if (typeof window === 'undefined') return '3d';
  const params = new URLSearchParams(window.location.search);
  const m = params.get('mode');
  if (m === 'plain') return 'plain';
  if (m === '3d') return '3d';
  if (m === 'overview') return 'overview';
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return prefersReduced ? 'plain' : '3d';
}

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(getInitialMode);
  const [palette, setPalette] = useState<PaletteId>('cobalt');
  const [lang, setLang] = useState<LangCode>(() => {
    if (typeof window === 'undefined') return 'en';
    const saved = window.localStorage.getItem('portfolio_lang') as LangCode | null;
    return saved && saved in TRANSLATIONS ? saved : 'en';
  });
  const [musicOn, setMusicOn] = useState(false);
  const [trackId, setTrackId] = useState<MoodTrackId>('calm');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeRailIdx, setActiveRailIdx] = useState(0);
  const [heroIdx, setHeroIdx] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('top');
  const [projectFilter, setProjectFilter] = useState<'all' | ProjectCategory>('all');

  const t = TRANSLATIONS[lang];

  const visibleProjects =
    projectFilter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === projectFilter);

  // Track active section cleanly via IntersectionObserver (Brittany Chiang editorial pattern)
  useEffect(() => {
    if (viewMode === 'overview') return;
    const ids = ['top', 'about', 'highlights', 'projects', 'contact'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-30% 0px -50% 0px', threshold: [0.1, 0.4] }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [viewMode]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 960) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    window.localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = TRANSLATIONS[lang].rtl ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    return () => ambientAudio.stop();
  }, []);

  const toggleMusic = () => {
    if (musicOn) {
      ambientAudio.stop();
      setMusicOn(false);
    } else if (ambientAudio.start()) {
      setMusicOn(true);
    }
  };

  const handleSelectTrack = (id: MoodTrackId) => {
    setTrackId(id);
    if (ambientAudio.setTrack(id, true)) {
      setMusicOn(true);
    }
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || heroPaused || viewMode === 'overview') return;
    const id = window.setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SHOWCASE_POOL.length);
    }, 1700);
    return () => window.clearInterval(id);
  }, [heroPaused, viewMode]);

  const heroSlide = HERO_SHOWCASE_POOL[heroIdx];

  const heroPinRef = useRef<HTMLElement | null>(null);
  const heroLine1Ref = useRef<HTMLDivElement | null>(null);
  const heroLine2Ref = useRef<HTMLDivElement | null>(null);
  const heroRevealCardRef = useRef<HTMLDivElement | null>(null);

  const railSectionRef = useRef<HTMLElement | null>(null);
  const railTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette);
  }, [palette]);

  useEffect(() => {
    const url = new URL(window.location.href);
    if (viewMode === '3d') url.searchParams.delete('mode');
    else url.searchParams.set('mode', viewMode);
    window.history.replaceState({}, '', url.toString());
  }, [viewMode]);

  // Native scroll progress tracker (works on both mobile touch & desktop)
  // + Lenis buttery smooth momentum scroll on desktop fine-pointer devices only
  useEffect(() => {
    const updateNativeProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollPct(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    updateNativeProgress();
    window.addEventListener('scroll', updateNativeProgress, { passive: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (prefersReduced || !isFinePointer) {
      return () => {
        window.removeEventListener('scroll', updateNativeProgress);
      };
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });

    lenis.on('scroll', (e: { progress?: number }) => {
      ScrollTrigger.update();
      if (typeof e.progress === 'number') {
        setScrollPct(e.progress);
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      window.removeEventListener('scroll', updateNativeProgress);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [viewMode]);

  // GSAP ScrollTrigger with matchMedia(): Desktop Pinned Hero + Horizontal Rail, Mobile Native Flow
  useLayoutEffect(() => {
    if (viewMode === 'overview') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      if (heroRevealCardRef.current) {
        gsap.set(heroRevealCardRef.current, { opacity: 1, scale: 1, y: 0 });
      }
      return;
    }

    const mm = gsap.matchMedia();

    // Desktop (>= 960px): Full pinned curtain split & horizontal project rail
    mm.add('(min-width: 960px)', () => {
      if (heroPinRef.current && heroLine1Ref.current && heroLine2Ref.current && heroRevealCardRef.current) {
        const heroTl = gsap.timeline({
          scrollTrigger: {
            trigger: heroPinRef.current,
            start: 'top top',
            end: '+=125%',
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          },
        });

        heroTl
          .to(heroLine1Ref.current, { xPercent: -26, opacity: 0.14, ease: 'none' }, 0)
          .to(heroLine2Ref.current, { xPercent: 26, opacity: 0.14, ease: 'none' }, 0)
          .fromTo(
            heroRevealCardRef.current,
            { scale: 0.56, y: 120, opacity: 0 },
            { scale: 1, y: 0, opacity: 1, ease: 'power2.out' },
            0.05
          );
      }

      gsap.utils.toArray<HTMLElement>('.highlight-row').forEach((row) => {
        const num = row.querySelector('.highlight-num');
        const copy = row.querySelector('.highlight-copy');
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: 'top 88%',
            end: 'top 45%',
            scrub: 0.7,
          },
        });
        if (num) {
          tl.fromTo(num, { x: -48, opacity: 0.12 }, { x: 0, opacity: 1, ease: 'power3.out' }, 0);
        }
        if (copy) {
          tl.fromTo(copy, { y: 36, opacity: 0 }, { y: 0, opacity: 1, ease: 'power3.out' }, 0.08);
        }
      });

      if (railSectionRef.current && railTrackRef.current && visibleProjects.length > 1) {
        const track = railTrackRef.current;
        const getScrollAmount = () => -Math.max(0, track.scrollWidth - window.innerWidth + 96);

        gsap.to(track, {
          x: getScrollAmount,
          ease: 'none',
          scrollTrigger: {
            trigger: railSectionRef.current,
            start: 'top top',
            end: () => `+=${Math.max(600, track.scrollWidth - window.innerWidth)}`,
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(
                visibleProjects.length - 1,
                Math.floor(self.progress * visibleProjects.length)
              );
              setActiveRailIdx(idx);
            },
          },
        });
      }
    });

    // Mobile & Tablet (< 960px): Smooth, unpinned native touch scroll with crisp reveals
    mm.add('(max-width: 959px)', () => {
      if (heroRevealCardRef.current) {
        gsap.fromTo(
          heroRevealCardRef.current,
          { opacity: 0, y: 24, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: 'power3.out', delay: 0.1 }
        );
      }

      gsap.utils.toArray<HTMLElement>('.highlight-row').forEach((row) => {
        gsap.fromTo(
          row,
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('.rail-card').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
              onEnter: () => setActiveRailIdx(idx),
            },
          }
        );
      });
    });

    return () => mm.revert();
  }, [viewMode, projectFilter, visibleProjects.length]);

  const activePalette = PALETTES.find((p) => p.id === palette) ?? PALETTES[0];

  return (
    <div className={`app-shell mode-${viewMode}`}>
      <CustomCursor />
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      {/* Electric Top Scroll Progress Bar */}
      <div
        className="scroll-progress-bar no-print"
        style={{ transform: `scaleX(${scrollPct})` }}
        aria-hidden="true"
      />

      {/* Lazy-Loaded Scroll-Driven 3D WebGL Backdrop (0 bytes in Plain mode) */}
      {viewMode === '3d' && (
        <Suspense fallback={null}>
          <ScrollWorld3D accentHex={activePalette.hex} />
        </Suspense>
      )}

      {/* FIXED HEADER */}
      <header className="site-header no-print">
        <div className="header-inner">
          <a
            href="#top"
            className="brand-mark"
            onClick={(e) => {
              if (viewMode === 'overview') {
                e.preventDefault();
                setViewMode('plain');
              }
            }}
          >
            <span>AARAV AWASTHI</span>
          </a>

          {viewMode !== 'overview' && (
            <nav className="header-nav" aria-label="Primary sections">
              <a href="#about" className={activeSection === 'about' ? 'is-active' : undefined}>
                {t.nav.about}
              </a>
              <a href="#highlights" className={activeSection === 'highlights' ? 'is-active' : undefined}>
                {t.nav.highlights}
              </a>
              <a href="#projects" className={activeSection === 'projects' ? 'is-active' : undefined}>
                {t.nav.projects}
              </a>
              <a href="#contact" className={activeSection === 'contact' ? 'is-active' : undefined}>
                {t.nav.contact}
              </a>
            </nav>
          )}

          <div className="header-controls">
            <div className="desktop-only-controls">
              <SoundPicker
                playing={musicOn}
                trackId={trackId}
                labelOn={t.audio.on}
                labelOff={t.audio.off}
                onTogglePlay={toggleMusic}
                onSelectTrack={handleSelectTrack}
              />

              <LanguagePicker value={lang} onChange={setLang} />

              <div className="palette-dots" role="group" aria-label="Color palette">
                {PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    title={p.label}
                    aria-label={p.label}
                    aria-pressed={palette === p.id}
                    className={palette === p.id ? 'palette-dot is-active' : 'palette-dot'}
                    style={{ background: p.swatch }}
                    onClick={() => setPalette(p.id)}
                  />
                ))}
              </div>
            </div>

            <div className="mode-toggle" role="group" aria-label="Portfolio view mode">
              <button
                type="button"
                className={viewMode === '3d' ? 'mode-btn is-active' : 'mode-btn'}
                aria-pressed={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
              >
                {t.modes.scroll3d}
              </button>
              <button
                type="button"
                className={viewMode === 'plain' ? 'mode-btn is-active' : 'mode-btn'}
                aria-pressed={viewMode === 'plain'}
                onClick={() => setViewMode('plain')}
              >
                {t.modes.plain}
              </button>
              <button
                type="button"
                className={viewMode === 'overview' ? 'mode-btn is-active' : 'mode-btn'}
                aria-pressed={viewMode === 'overview'}
                onClick={() => setViewMode('overview')}
              >
                {t.modes.overview}
              </button>
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((v) => !v)}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION & CONTROLS DRAWER */}
        {mobileMenuOpen && (
          <div className="mobile-nav-drawer" role="dialog" aria-label="Mobile menu">
            {viewMode !== 'overview' && (
              <nav className="mobile-nav-links" aria-label="Mobile sections">
                <a href="#about" onClick={() => setMobileMenuOpen(false)}>
                  {t.nav.about}
                </a>
                <a href="#highlights" onClick={() => setMobileMenuOpen(false)}>
                  {t.nav.highlights}
                </a>
                <a href="#projects" onClick={() => setMobileMenuOpen(false)}>
                  {t.nav.projects}
                </a>
                <a href="#contact" onClick={() => setMobileMenuOpen(false)}>
                  {t.nav.contact}
                </a>
              </nav>
            )}

            <div className="mobile-drawer-row">
              <span className="mono-dim">THEME</span>
              <div className="palette-dots is-mobile" role="group" aria-label="Color palette">
                {PALETTES.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    title={p.label}
                    aria-label={p.label}
                    aria-pressed={palette === p.id}
                    className={palette === p.id ? 'palette-dot is-active' : 'palette-dot'}
                    style={{ background: p.swatch }}
                    onClick={() => setPalette(p.id)}
                  />
                ))}
              </div>
            </div>

            <div className="mobile-drawer-row">
              <span className="mono-dim">CONTROLS</span>
              <div className="mobile-drawer-pickers">
                <SoundPicker
                  playing={musicOn}
                  trackId={trackId}
                  labelOn={t.audio.on}
                  labelOff={t.audio.off}
                  onTogglePlay={toggleMusic}
                  onSelectTrack={handleSelectTrack}
                />
                <LanguagePicker value={lang} onChange={setLang} />
              </div>
            </div>
          </div>
        )}
      </header>

      {viewMode === 'overview' ? (
        <ReviewerDossier
          onSelectProject={setSelectedProject}
          onExitReviewerMode={() => setViewMode('plain')}
        />
      ) : (
        <main id="main-content" className="main-flow">
          {/* 1. PINNED GSAP SCROLLTRIGGER CINEMA HERO */}
          <section id="top" ref={heroPinRef} className="hero-pin-stage">
            <div className="hero-grid-bg" aria-hidden="true" />

            <div className="hero-top-telemetry">
              <span>LUCKNOW, INDIA · 26.85°N 80.95°E</span>
              <span>{t.hero.telemetryRight}</span>
            </div>

            <div className="hero-split-center">
              <div ref={heroLine1Ref} className="hero-split-line line-left">
                {t.hero.line1}
              </div>
              <div ref={heroLine2Ref} className="hero-split-line line-right">
                {t.hero.line2}
              </div>

              {/* Zooms smoothly out of the center as HI, I'M / AARAV split apart on scroll */}
              <div ref={heroRevealCardRef} className="hero-reveal-showcase">
                <Magnet padding={120} strength={5}>
                  <div
                    className="hero-showcase-card"
                    data-cursor-label="NEXT"
                    onMouseEnter={() => setHeroPaused(true)}
                    onMouseLeave={() => setHeroPaused(false)}
                    onClick={() => setHeroIdx((prev) => (prev + 1) % HERO_SHOWCASE_POOL.length)}
                    style={{ cursor: 'pointer' }}
                  >
                    <img key={heroSlide.src} src={heroSlide.src} alt={heroSlide.alt} />
                    <div className="hero-showcase-bar">
                      <span>{heroSlide.left}</span>
                      <span className="mono-accent">
                        {String(heroIdx + 1).padStart(2, '0')} / {String(HERO_SHOWCASE_POOL.length).padStart(2, '0')} · {heroSlide.right}
                      </span>
                    </div>
                  </div>
                </Magnet>
              </div>
            </div>

            <div className="hero-bottom-bar">
              <div className="hero-scroll-cue">
                <span>{t.hero.scrollCue}</span>
                <ArrowDown size={14} />
              </div>

              <div className="hero-cta-group">
                <button
                  type="button"
                  className="btn-ghost-pill"
                  onClick={() => setViewMode('overview')}
                >
                  <FileText size={14} /> Resume / PDF
                </button>
                <a href="#contact" className="btn-primary-glow">
                  {t.hero.contactCta} <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </section>

          {/* 2. CONTINUOUSLY REVOLVING DUAL-ROW MARQUEE */}
          <section className="marquee-section" aria-label="Selected builds reel">
            <div className="marquee-row marquee-anim-right">
              {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((tile, i) =>
                tile.kind === 'img' ? (
                  <div key={`r1-${i}`} className="marquee-tile marquee-tile-img">
                    <img src={tile.src} alt={tile.alt} loading="lazy" />
                    <span className="marquee-tag">{tile.tag}</span>
                  </div>
                ) : (
                  <div key={`r1-${i}`} className="marquee-tile marquee-tile-card">
                    <div className="marquee-card-top">
                      <span className="mono-dim">{tile.index}</span>
                      <span className="status-pill">{tile.status}</span>
                    </div>
                    <strong>{tile.title}</strong>
                    <span>{tile.meta}</span>
                  </div>
                )
              )}
            </div>

            <div className="marquee-row marquee-anim-left">
              {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((tile, i) =>
                tile.kind === 'img' ? (
                  <div key={`r2-${i}`} className="marquee-tile marquee-tile-img">
                    <img src={tile.src} alt={tile.alt} loading="lazy" />
                    <span className="marquee-tag">{tile.tag}</span>
                  </div>
                ) : (
                  <div key={`r2-${i}`} className="marquee-tile marquee-tile-card">
                    <div className="marquee-card-top">
                      <span className="mono-dim">{tile.index}</span>
                      <span className="status-pill">{tile.status}</span>
                    </div>
                    <strong>{tile.title}</strong>
                    <span>{tile.meta}</span>
                  </div>
                )
              )}
            </div>
          </section>

          {/* 3. SPRING-SMOOTHED WORD-REVEAL ABOUT */}
          <section id="about" className="about-scroll-section">
            <div className="container about-scroll-inner">
              <FadeIn y={36}>
                <h2 className="section-giant-heading">{t.about.heading}</h2>
              </FadeIn>

              <AnimatedText key={lang} text={t.about.paragraph} />

              <div className="about-proof-grid">
                <div className="proof-metric">
                  <strong>95.2%</strong>
                  <span>ICSE Class X · St. Fidelis</span>
                </div>
                {CERTIFICATIONS.map((c) => (
                  <div key={c.name} className="proof-metric">
                    <strong>{c.score}</strong>
                    <span>{c.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. HIGH-CONTRAST WHITE CURTAIN — HIGHLIGHTS (01–06) */}
          <section id="highlights" className="highlights-curtain">
            <div className="container">
              <FadeIn y={36}>
                <h2 className="highlights-giant-heading">{t.highlights.heading}</h2>
              </FadeIn>

              <div className="highlights-list">
                {DISCIPLINES.map((item) => (
                  <div key={item.num} className="highlight-row">
                    <span className="highlight-num">{item.num}</span>
                    <div className="highlight-copy">
                      <h3>{item.name}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. GSAP SCROLLTRIGGER PINNED HORIZONTAL PROJECT RAIL */}
          <section id="projects" ref={railSectionRef} className="projects-rail-section">
            <div className="rail-header container">
              <div>
                <p className="mono-label">{t.projects.kicker}</p>
                <h2 className="rail-heading">{t.projects.heading}</h2>
                <div className="rail-filters" role="group" aria-label="Filter projects by category">
                  {(
                    [
                      { id: 'all', label: `All (${PROJECTS.length})` },
                      { id: 'hardware', label: 'Hardware' },
                      { id: 'space', label: 'Space & AI' },
                      { id: 'fullstack', label: 'Full-Stack' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={projectFilter === cat.id ? 'filter-pill is-active' : 'filter-pill'}
                      aria-pressed={projectFilter === cat.id}
                      onClick={() => {
                        setProjectFilter(cat.id);
                        setActiveRailIdx(0);
                      }}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="rail-counter">
                <span className="rail-counter-active">
                  {String(Math.min(activeRailIdx + 1, visibleProjects.length)).padStart(2, '0')}
                </span>
                <span className="mono-dim">/ {String(visibleProjects.length).padStart(2, '0')}</span>
              </div>
            </div>

            <div className="rail-viewport">
              <div ref={railTrackRef} className="rail-track">
                {visibleProjects.map((project) => {
                  const isWip =
                    project.status.toLowerCase().includes('progress') ||
                    project.status.toLowerCase().includes('concept');
                  return (
                    <article key={project.id} className="rail-card">
                      <div className="rail-card-top">
                        <span className="rail-num">{project.index}</span>
                        <span className={isWip ? 'status-pill is-wip' : 'status-pill'}>
                          {project.status}
                        </span>
                      </div>

                      <div className="rail-media">
                        {project.heroImage ? (
                          <img
                            src={project.heroImage.url}
                            alt={project.heroImage.alt}
                            loading="lazy"
                            decoding="async"
                          />
                        ) : project.schematicId ? (
                          <div className="rail-schematic">
                            <ProjectSchematic id={project.schematicId} dark />
                          </div>
                        ) : null}
                      </div>

                      <div className="rail-card-body">
                        <span className="mono-dim">
                          {project.categoryLabel} · {project.year}
                        </span>
                        <h3 className="rail-title">{project.title}</h3>
                        <div className="rail-stack-row" aria-label="Tech stack">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span key={tech} className="stack-chip">
                              {tech}
                            </span>
                          ))}
                        </div>
                        <p className="rail-problem">{project.problem}</p>
                        <div className="rail-friction">
                          <strong>{t.projects.engineeringNote}</strong> {project.whatBroke}
                        </div>

                        <div className="rail-actions">
                          <button
                            type="button"
                            className="btn-primary-glow"
                            data-cursor-label="SPEC"
                            onClick={() => setSelectedProject(project)}
                          >
                            {t.projects.inspectSpec}
                          </button>
                          {project.links[0] && (
                            <a
                              href={project.links[0].url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-ghost-pill"
                            >
                              {project.links[0].label} <ArrowUpRight size={14} />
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

          {/* 6. CONTACT */}
          <section id="contact" className="contact-section">
            <div className="container contact-box">
              <p className="mono-label">{t.contact.kicker}</p>
              <h2 className="contact-title">{t.contact.heading}</h2>
              <div className="contact-cta-row">
                <a href={`mailto:${PROFILE.email}`} className="btn-primary-glow">
                  {PROFILE.email} <ArrowUpRight size={15} />
                </a>
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-pill"
                >
                  GitHub <ArrowUpRight size={15} />
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-pill"
                >
                  LinkedIn <ArrowUpRight size={15} />
                </a>
                <a
                  href={PROFILE.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost-pill"
                >
                  Instagram <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </section>
        </main>
      )}

      {/* MINIMAL FOOTER */}
      <footer className="site-footer no-print">
        <div className="container footer-inner">
          <div className="footer-brand-row">
            <span>© 2026 {PROFILE.name}</span>
            <span className="footer-loc">Lucknow</span>
          </div>
          <div className="footer-links">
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
              @Skygliders_ (81K+)
            </a>
            <a href={PROFILE.links.youtubeZenith} target="_blank" rel="noopener noreferrer">
              @zeni_th_vibe (5K+)
            </a>
          </div>
        </div>
      </footer>

      <ProjectDrawer project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
