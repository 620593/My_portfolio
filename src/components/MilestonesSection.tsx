import { Panel } from './Motion';
import { Award, CloudCheck, GraduationCap, Trophy } from 'lucide-react';
import { MILESTONES_DATA } from '../data/portfolioData';
import { SectionTitle } from './SectionTitle';

const icons = { emoji_events: Trophy, cloud_done: CloudCheck, psychology_alt: Award, grade: GraduationCap };

export function MilestonesSection() {
  return (
    <section id="achievements" className="wrap section">
      <SectionTitle label="Achievements" title="Key" accent="Milestones" />
      <div className="honors">
        {MILESTONES_DATA.map((item, index) => {
          const Icon = icons[item.icon];
          return (
            <Panel index={index} key={item.id} color={item.colorTheme}>
              <Icon size={30} />
              <h3>{item.title}</h3>
              <p className="meta">{item.badge}</p>
              {item.id === 'gate-2026' && <p>{item.subtitle}</p>}
            </Panel>
          );
        })}
      </div>
    </section>
  );
}
