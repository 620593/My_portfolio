import { useState } from 'react';
import { ArrowUpRight, Copy, Download } from 'lucide-react';
import { PERSONAL_INFO as profile, EXPERIENCE, EDUCATION_DATA, PROJECTS_DATA, LEADERSHIP_DATA, SKILL_CATEGORIES, MILESTONES_DATA } from '../data/portfolioData';
import { ContactLinks } from './ContactModal';
import { Modal } from './Modal';

export function ResumeModal({ onClose }: { onClose: () => void }) {
  const [status, setStatus] = useState('');
  async function copy() {
    const summary = [
      profile.name, profile.title, profile.location, profile.email, profile.phone, profile.github, profile.linkedin,
      profile.profileObjective, 'Experience', [EXPERIENCE.role, EXPERIENCE.company, EXPERIENCE.period].join(' · '),
      ...EXPERIENCE.highlights, 'Skills', ...SKILL_CATEGORIES.map(c => c.category + ' — ' + c.skills.join(', ')),
      'Education', ...EDUCATION_DATA.map(e => [e.title, e.institution, e.period, e.grade].join(' · ')),
      'Projects', ...PROJECTS_DATA.map(p => [p.title, p.approach, p.outcome, p.githubUrl].filter(Boolean).join('\n')),
      'Leadership', ...LEADERSHIP_DATA.map(l => [l.role, l.organization, l.period, l.description].join(' · ')),
      'Achievements', ...MILESTONES_DATA.map(m => m.title + ' — ' + m.subtitle),
    ];
    try {
      await navigator.clipboard.writeText(summary.join('\n'));
      setStatus('Summary copied');
    } catch {
      setStatus('Clipboard unavailable. Select the text to copy it manually.');
    }
  }
  return (
    <Modal title="Resume" onClose={onClose} className="cv">
      <div className="modal-body" tabIndex={0} role="region" aria-label="Resume content">
        <div className="cv-actions">
          <a href={profile.resume} className="pdf-download" download><Download />Download PDF</a>
          <a href={profile.resume} target="_blank" rel="noreferrer"><ArrowUpRight />Open PDF</a>
          <button onClick={copy}><Copy />Copy summary</button>
          <span role="status">{status}</span>
        </div>
        <h3>{profile.name}</h3>
        <p>{profile.title} · {profile.location}</p>
        <ContactLinks />
        <p>{profile.profileObjective}</p>
        <h3>Work experience</h3>
        <article>
          <h4>{EXPERIENCE.role} · {EXPERIENCE.company}</h4>
          <p>{EXPERIENCE.period}</p>
          <ul className="highlights">{EXPERIENCE.highlights.map(line => <li key={line}>{line}</li>)}</ul>
        </article>
        <h3>Skills</h3>
        {SKILL_CATEGORIES.map(c => <p key={c.category}><strong>{c.category}</strong> · {c.skills.join(', ')}</p>)}
        <h3>Education</h3>
        {EDUCATION_DATA.map(e => (
          <article key={e.period}>
            <h4>{e.title}</h4>
            <p>{e.institution} · {e.period} · {e.grade}</p>
            <p>{e.description}</p>
          </article>
        ))}
        <h3>Projects</h3>
        {PROJECTS_DATA.map(p => (
          <article key={p.id}>
            <h4>{p.githubUrl ? <a href={p.githubUrl} target="_blank" rel="noreferrer">{p.title}</a> : p.title}</h4>
            <p>{p.approach} {p.outcome}</p>
            <p>{p.tags.join(' · ')}</p>
          </article>
        ))}
        <h3>Leadership &amp; activities</h3>
        {LEADERSHIP_DATA.map(l => (
          <article key={l.id}>
            <h4>{l.role}</h4>
            <p>{l.organization} · {l.period}</p>
            <p>{l.description}</p>
          </article>
        ))}
        <h3>Achievements</h3>
        {MILESTONES_DATA.map(m => <p key={m.id}>{m.title} · {m.subtitle}</p>)}
      </div>
    </Modal>
  );
}
