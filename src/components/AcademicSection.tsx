import { Panel } from './Motion';
import { CalendarDays, GraduationCap, Palette, School } from 'lucide-react';
import { EDUCATION_DATA, SKILL_CATEGORIES, LEADERSHIP_DATA } from '../data/portfolioData';
import { SectionTitle } from './SectionTitle';

export function AcademicSection() {
  return (
    <>
      <section id="education" className="wrap section">
        <SectionTitle label="Education" title="Academic" accent="Log" />
        <div className="card-grid">
          {EDUCATION_DATA.map((item, index) => (
            <Panel index={index} key={item.period}>
              <div className="meta">
                {item.status === 'active' ? <GraduationCap /> : <School />}
                {item.period}
              </div>
              <h3>{item.title}</h3>
              <p className="institution">{item.institution}</p>
              <p>{item.description}</p>
              <strong className="grade">{item.grade}</strong>
            </Panel>
          ))}
        </div>
      </section>
      <section id="skills" className="wrap section">
        <SectionTitle label="Skills" title="Technical" accent="Core" />
        <div className="skills-grid">
          {SKILL_CATEGORIES.map((item, index) => (
            <Panel index={index} color={item.colorTheme} key={item.category}>
              <h3 className="meta">{item.category}</h3>
              <ul className="tags">{item.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>
            </Panel>
          ))}
        </div>
      </section>
      <section id="leadership" className="wrap section">
        <SectionTitle label="Community & initiatives" title="Leadership &" accent="Activities" />
        <div className="card-grid">
          {LEADERSHIP_DATA.map((item, index) => (
            <Panel index={index} key={item.id}>
              <div className="meta">{item.icon === 'palette' ? <Palette /> : <CalendarDays />}{item.period}</div>
              <h3>{item.role}</h3>
              <p className="institution">{item.organization}</p>
              <p>{item.description}</p>
            </Panel>
          ))}
        </div>
      </section>
    </>
  );
}
