import { MARQUEE_ITEMS } from '../data/portfolioData';
import { useSiteMotion } from './Motion';

export function TechMarquee() {
  const { enabled } = useSiteMotion();
  const items = MARQUEE_ITEMS.map(item => <span key={item}>{item.replaceAll('_', ' ')}</span>);
  return (
    <div className="stack-strip" aria-hidden="true">
      {enabled ? (
        <div className="marquee">
          <div>{items}</div><div>{items}</div>
        </div>
      ) : <div className="wrap">{items}</div>}
    </div>
  );
}
