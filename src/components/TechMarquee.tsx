import React from 'react';
import { MARQUEE_ITEMS } from '../data/portfolioData';

export const TechMarquee: React.FC = () => {
  return (
    <section className="w-full overflow-hidden py-10 md:py-14 border-y border-white/5 bg-[#0e0e13]/40 backdrop-blur-md relative my-16 z-10">
      <div className="flex w-max animate-marquee select-none">
        {/* Set 1 */}
        <div className="flex shrink-0 items-center gap-12 md:gap-20 px-6 font-display text-2xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
          {MARQUEE_ITEMS.map((item, idx) => (
            <React.Fragment key={`marquee-1-${idx}`}>
              <span
                className={`shrink-0 whitespace-nowrap ${
                  idx % 2 === 0 ? 'gradient-text' : 'outline-text'
                }`}
              >
                {item}
              </span>
              <span className="text-[#00f0ff] opacity-40 text-xl font-code shrink-0">✦</span>
            </React.Fragment>
          ))}
        </div>

        {/* Set 2 (Identical for seamless infinite scroll) */}
        <div className="flex shrink-0 items-center gap-12 md:gap-20 px-6 font-display text-2xl md:text-4xl lg:text-5xl font-bold tracking-tighter">
          {MARQUEE_ITEMS.map((item, idx) => (
            <React.Fragment key={`marquee-2-${idx}`}>
              <span
                className={`shrink-0 whitespace-nowrap ${
                  idx % 2 === 0 ? 'gradient-text' : 'outline-text'
                }`}
              >
                {item}
              </span>
              <span className="text-[#00f0ff] opacity-40 text-xl font-code shrink-0">✦</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </section>
  );
};

