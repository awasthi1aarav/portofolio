import React, { useEffect, useRef } from 'react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectSchematic } from './Schematics';

interface ProjectDrawerProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDrawer: React.FC<ProjectDrawerProps> = ({ project, onClose }) => {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!project) return;
    const prevFocus = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      prevFocus?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="drawer-panel">
        <div className="drawer-header">
          <div>
            <p className="mono-label">
              TECHNICAL SPEC // CH.{project.index} · {project.status.toUpperCase()}
            </p>
            <h2 id="drawer-project-title" className="drawer-title">
              {project.title}
            </h2>
            <p className="drawer-subtitle">{project.subtitle}</p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            className="btn-outline drawer-close"
            onClick={onClose}
            aria-label="Close technical specification drawer"
          >
            CLOSE [ESC]
          </button>
        </div>

        <div className="drawer-body">
          <div className="drawer-spec-grid">
            {project.specs.map((spec) => (
              <div key={spec.label} className="spec-cell">
                <span className="mono-label">{spec.label}</span>
                <span className="spec-value">{spec.value}</span>
              </div>
            ))}
          </div>

          <div className="drawer-section">
            <h3 className="mono-label">01 // PROBLEM &amp; REAL-WORLD CONSTRAINTS</h3>
            <p>{project.problem}</p>
            <p className="drawer-secondary-p">{project.constraints}</p>
          </div>

          <div className="drawer-section">
            <h3 className="mono-label">02 // ARCHITECTURE &amp; IMPLEMENTATION</h3>
            <p>{project.architectureSummary}</p>
          </div>

          {project.codeSnippet && (
            <div className="drawer-section">
              <h3 className="mono-label">03 // SOURCE EXCERPT — {project.codeTitle}</h3>
              <pre className="code-block">
                <code>{project.codeSnippet}</code>
              </pre>
            </div>
          )}

          {project.schematicId && (
            <div className="drawer-section">
              <h3 className="mono-label">03 // SYSTEM SCHEMATIC</h3>
              <div className="drawer-schematic-frame">
                <ProjectSchematic id={project.schematicId} dark={true} />
              </div>
            </div>
          )}

          <div className="drawer-section drawer-callout">
            <h3 className="mono-label">04 // WHAT BROKE &amp; WHAT IS STILL OPEN</h3>
            <p>{project.whatBroke}</p>
          </div>

          {project.gallery && project.gallery.length > 0 && (
            <div className="drawer-section">
              <h3 className="mono-label">05 // VERIFIED HARDWARE PHOTOS (GITHUB REPO)</h3>
              <div className="drawer-gallery">
                {project.gallery.map((img) => (
                  <figure key={img.url} className="drawer-figure">
                    <img src={img.url} alt={img.alt} loading="lazy" />
                    <figcaption>{img.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          )}

          <div className="drawer-actions">
            {project.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={link.primary ? 'btn-solid' : 'btn-outline'}
              >
                {link.label} ↗
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
