import React from 'react';
import TransitionLink from '../TransitionLink';
import AnimatedTitle from '../AnimatedTitle';

export default function MissingPage() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-12 py-16 bg-[#f5f2ee]">
      <p className="page-label m-0 mb-6 text-[#8a7a65] text-[0.72rem] tracking-[0.22em] opacity-80 uppercase">
        Missing page
      </p>
      <AnimatedTitle
        className="missing-title mb-8"
        lines={[
          'Nothing',
          <em key="1" className="text-[#c8b89a] italic">lives</em>,
          'here.'
        ]}
      />
      <p className="missing-copy max-w-[420px] mt-8 m-0 text-base leading-[1.8] opacity-55">
        The route does not exist, but the home page is one transition away.
      </p>
      <div className="mt-16 m-0">
        <TransitionLink
          href="/"
          className="inline-block pb-1 border-b border-[#0a0a0a]/20 text-[0.7rem] tracking-[0.15em] uppercase no-underline transition-[border-color] duration-300 hover:border-[#0a0a0a] interactive text-[#0a0a0a]"
        >
          Return Home
        </TransitionLink>
      </div>
    </section>
  );
}
