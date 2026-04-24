'use client';
import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import TransitionLink from '../TransitionLink';
import { socialLinks } from './data';
import AnimatedTitle from '../AnimatedTitle';

function ContactContent() {
  const searchParams = useSearchParams();
  
  return (
    <section className="relative min-h-screen pt-[12vh] px-12 pb-16 bg-[#f5f2ee]">
      <p className="page-label m-0 mb-6 text-[#8a7a65] text-[0.72rem] tracking-[0.22em] opacity-80 uppercase">
        Contact
      </p>
      <AnimatedTitle
        className="contact-title mb-12"
        lines={[
          "Let's",
          <em key="1" className="text-[#c8b89a] italic">work</em>,
          'together.'
        ]}
      />
      <a
        href="mailto:hello@dennis.co"
        className="contact-email inline-block pb-1.5 border-b border-[#8a7a65]/50 text-[#8a7a65] text-[clamp(1rem,2.5vw,1.5rem)] tracking-[-0.01em] no-underline transition-[border-color,color] duration-300 hover:border-[#8a7a65] hover:text-[#0a0a0a] interactive m-0"
      >
        hello@dennis.co
      </a>
      <p className="contact-note max-w-[320px] mt-12 text-[#8a7a65] text-[0.85rem] leading-[1.6] m-0">
        Currently available for freelance projects. Reach out if you have an exciting
        idea in mind.
      </p>
      <ul className="flex gap-8 mt-16 m-0 p-0 list-none">
        {socialLinks.map((link) => (
          <li key={link.label} className="m-0">
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="social-link text-[0.75rem] tracking-[0.1em] uppercase no-underline transition-opacity duration-300 opacity-50 hover:opacity-100 interactive text-[#0a0a0a]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ContactContent />
    </Suspense>
  );
}
