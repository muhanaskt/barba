import React from 'react';
import TransitionLink from '../TransitionLink';
import AnimatedTitle from '../AnimatedTitle';

export default function HomePage() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center pt-32 px-12 pb-16 bg-[#f5f2ee]">
      <p className="home-eyebrow mb-6 text-[#8a7a65] text-[0.75rem] tracking-[0.2em] overflow-hidden uppercase m-0">
        Freelance Designer &amp; Developer
      </p>
      <AnimatedTitle
        className="home-title"
        lines={[
          'Creative',
          <em key="1" className="text-[#c8b89a] italic">Digital</em>,
          'Work.'
        ]}
      />
      <p className="home-sub max-w-[420px] mt-12 text-[0.95rem] leading-[1.75] opacity-50 m-0">
        Building interactive websites and digital experiences that live at the intersection
        of design and code.
      </p>
      <div className="home-cta mt-16 m-0">
        <TransitionLink
          href="/work"
          className="inline-block pb-1.5 border-b border-[#0a0a0a]/20 text-[#0a0a0a] text-[0.75rem] tracking-[0.15em] uppercase no-underline transition-[border-color] duration-300 hover:border-[#0a0a0a] interactive"
        >
          View Projects
        </TransitionLink>
      </div>
      <div className="home-counter absolute bottom-12 right-12 text-[#8a7a65] text-[2rem] font-light leading-none tracking-[-0.03em] m-0">
        24&mdash;25
      </div>
    </section>
  );
}
