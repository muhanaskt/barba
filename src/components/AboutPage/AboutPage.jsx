import React from 'react';
import AnimatedTitle from '../AnimatedTitle';

export default function AboutPage() {
  return (
    <section className="relative min-h-screen pt-[12vh] px-12 pb-16 bg-[#f5f2ee]">
      <p className="page-label m-0 mb-6 text-[#8a7a65] text-[0.72rem] tracking-[0.22em] opacity-80 uppercase">
        About
      </p>
      <AnimatedTitle
        className="about-title mb-12"
        lines={[
          'Passion',
          <em key="1" className="text-[#c8b89a] italic">for design</em>,
          '& code.'
        ]}
      />
      <p className="about-body max-w-[560px] m-0 text-[1.05rem] leading-[1.8] opacity-65">
        The combination of design, code, and interaction places this studio in a sweet spot:
        thoughtful visual systems, precise motion, and tailor-made digital experiences built
        for the modern web.
      </p>
      <div className="flex gap-16 mt-20">
        <div className="stat-block m-0">
          <div className="text-[2rem] font-light tracking-[-0.03em] m-0">07+</div>
          <div className="mt-2 text-[#8a7a65] text-[0.7rem] tracking-[0.1em] uppercase opacity-80 m-0">
            Years experience
          </div>
        </div>
        <div className="stat-block m-0">
          <div className="text-[2rem] font-light tracking-[-0.03em] m-0">60+</div>
          <div className="mt-2 text-[#8a7a65] text-[0.7rem] tracking-[0.1em] uppercase opacity-80 m-0">
            Projects delivered
          </div>
        </div>
        <div className="stat-block m-0">
          <div className="text-[2rem] font-light tracking-[-0.03em] m-0">12</div>
          <div className="mt-2 text-[#8a7a65] text-[0.7rem] tracking-[0.1em] uppercase opacity-80 m-0">
            Awards won
          </div>
        </div>
      </div>
    </section>
  );
}
