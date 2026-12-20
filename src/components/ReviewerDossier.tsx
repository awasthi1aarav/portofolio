import React from 'react';
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  ProjectItem,
} from '../data/portfolioData';

interface ReviewerDossierProps {
  onSelectProject: (project: ProjectItem) => void;
  onExitReviewerMode: () => void;
}

export const ReviewerDossier: React.FC<ReviewerDossierProps> = ({
  onSelectProject,
  onExitReviewerMode,
}) => {
  return (
    <main className="dossier-shell" id="main-content">
      <div className="container">
        <div className="dossier-topbar">
          <div>
            <p className="mono-label">QUICK OVERVIEW // 2-MINUTE SUMMARY</p>
            <h1 className="dossier-title">{PROFILE.name} — Engineering Dossier</h1>
            <p className="dossier-meta">
              {PROFILE.school} · {PROFILE.icse} · {PROFILE.location}
            </p>
          </div>
          <div className="dossier-actions no-print">
            <button type="button" className="btn-solid-dark" onClick={() => window.print()}>
              Print / Save PDF
            </button>
            <button type="button" className="btn-outline-dark" onClick={onExitReviewerMode}>
              Back to Plain Portfolio
            </button>
          </div>
        </div>

        <section className="dossier-section">
          <h2 className="mono-label">01 // SUMMARY &amp; BUILD STATUS</h2>
          <div className="dossier-two-col">
            <p>
              <strong>Summary:</strong> {PROFILE.aboutParagraph}
            </p>
            <p>
              <strong>Build Status:</strong> Every hardware prototype, live link, certification score, and
              status label below reflects current state. <em>Shakti Tag</em> is a physical bench prototype;{' '}
              <em>AURA</em> and <em>LC-41</em> were built with Orbital Five for NASA Space Apps 2026;{' '}
              <em>ARGUS</em>, <em>Solar Sun Tracker</em>, and <em>Orderly Bites</em> are active works in progress;{' '}
              <em>Ped-Rakshak</em> is concept/design stage with no field prototype yet.
            </p>
          </div>
        </section>

        <section className="dossier-section">
          <h2 className="mono-label">02 // PROJECT MATRIX</h2>
          <div className="table-wrap">
            <table className="dossier-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Project</th>
                  <th>Status</th>
                  <th>Role / Scope</th>
                  <th>Key Engineering Detail / Limitation</th>
                  <th className="no-print">Inspect</th>
                </tr>
              </thead>
              <tbody>
                {PROJECTS.map((project) => (
                  <tr key={project.id}>
                    <td className="mono-cell">{project.index}</td>
                    <td>
                      <strong>{project.title}</strong>
                      <div className="table-sub">{project.subtitle}</div>
                    </td>
                    <td>
                      <span className="status-pill-dark">{project.status}</span>
                    </td>
                    <td>{project.role}</td>
                    <td>{project.whatBroke}</td>
                    <td className="no-print">
                      <div className="table-actions">
                        <button
                          type="button"
                          className="text-link-dark"
                          onClick={() => onSelectProject(project)}
                        >
                          {project.title.split(' ')[0]} spec
                        </button>
                        {project.links[0] ? (
                          <a
                            href={project.links[0].url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-link-dark"
                          >
                            {project.links[0].label} ↗
                          </a>
                        ) : (
                          <span className="table-wip-note">Local WIP</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="dossier-section">
          <h2 className="mono-label">03 // CREDENTIALS, LEADERSHIP &amp; BEYOND CS</h2>
          <div className="dossier-grid-3">
            <div className="dossier-box">
              <h3>Oracle Cloud Certifications (4×)</h3>
              <ul className="dossier-list">
                {CERTIFICATIONS.map((c) => (
                  <li key={c.name}>
                    <span>{c.name}</span>
                    <strong>{c.score}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div className="dossier-box">
              <h3>Leadership &amp; Recognition</h3>
              <ul className="dossier-plain-list">
                <li>Co-Founder &amp; Operations In-Charge, NACT (NCC community initiative)</li>
                <li>Best Cadet at CATC-230 (NCC 64 UP Battalion, Grade A)</li>
                <li>Presented Shakti Tag &amp; submitted Ped-Rakshak at DST INSPIRE MANAK</li>
                <li>2× Inter-School Coding Competition Winner · Olympiad podiums</li>
              </ul>
            </div>
            <div className="dossier-box">
              <h3>Music, Athletics &amp; Contact</h3>
              <ul className="dossier-plain-list">
                <li>Piano: 1st Place U.P. Mahotsav, 3rd Place Lucknow Mahotsav; Guitar</li>
                <li>Swimming: 1st Place School; Zonal Swimming &amp; Tennis</li>
                <li>YouTube: @Skygliders_ (81K+) &amp; @zeni_th_vibe (5K+) — 86K+ total</li>
                <li>Email: {PROFILE.email}</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
};
