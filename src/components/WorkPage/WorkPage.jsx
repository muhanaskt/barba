import React from 'react';
import TransitionLink from '../TransitionLink';
import { workItems } from './data';
import AnimatedTitle from '../AnimatedTitle';

export default function WorkPage() {
  return (
    <section className="relative min-h-screen pt-[12vh] px-12 pb-16 bg-[#f5f2ee]">
      <p className="page-label m-0 mb-6 text-[#8a7a65] text-[0.72rem] tracking-[0.22em] opacity-80 uppercase">
        Selected Work
      </p>
      <AnimatedTitle
        className="work-title mb-16"
        lines={['Projects.']}
      />
      <div className="grid grid-cols-2 gap-px bg-[#0a0a0a]/10">
        {workItems.map((item) => (
          <TransitionLink
            key={item.id}
            href={`/work/${item.id}`}
            className="work-item relative flex flex-col justify-between p-12 bg-[#f5f2ee] aspect-[4/3] no-underline transition-colors duration-500 interactive before:content-[''] before:absolute before:inset-0 before:bg-[#0a0a0a] before:opacity-0 before:transition-opacity before:duration-500 before:z-0 hover:before:opacity-[0.03]"
          >
            <div className="relative z-10 flex justify-between text-[#8a7a65] text-[0.65rem] tracking-[0.1em] uppercase">
              <span>{item.client}</span>
              <span>{item.year}</span>
            </div>
            <div className="relative z-10 text-[clamp(1.5rem,3vw,2.5rem)] font-normal tracking-[-0.01em] leading-[1.1] m-0 text-[#0a0a0a]">
              {item.title}
            </div>
          </TransitionLink>
        ))}
      </div>
    </section>
  );
}
