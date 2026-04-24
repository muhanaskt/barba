'use client';

import React, { useRef, useLayoutEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import gsap from 'gsap';
import SiteNav from '../SiteNav';
import TransitionOverlay from '../TransitionOverlay';
import CustomCursor from '../CustomCursor';
import { TransitionContext } from '../../context/TransitionContext';
import { getRouteConfig } from '../../utils/routeConfig';

export default function TransitionProvider({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const currentRoute = getRouteConfig(pathname);

  const pageStageRef = useRef(null);
  const panelRefs = useRef([]);

  const animatePageIn = (namespace) => {
    const timeline = gsap.timeline();
    
    if (namespace === 'home') {
      timeline
        .from('.home-eyebrow', { yPercent: 100, duration: 0.8, ease: 'power3.out' })
        .from('.title-inner', { yPercent: 105, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '-=0.45')
        .from('.home-sub', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.45')
        .from('.home-cta', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .from('.home-counter', { opacity: 0, duration: 0.6 }, '-=0.25');
      return timeline;
    }

    if (namespace === 'work') {
      timeline
        .from('.page-label', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.work-title .title-inner', { yPercent: 105, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '-=0.3')
        .from('.work-item', { y: 40, opacity: 0, duration: 0.7, ease: 'power3.out', stagger: 0.1 }, '-=0.35');
      return timeline;
    }

    if (namespace === 'about') {
      timeline
        .from('.page-label', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.about-title .title-inner', { yPercent: 105, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '-=0.3')
        .from('.about-body', { y: 24, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.45')
        .from('.stat-block', { y: 20, opacity: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, '-=0.35');
      return timeline;
    }

    if (namespace === 'contact') {
      timeline
        .from('.page-label', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
        .from('.contact-title .title-inner', { yPercent: 105, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.12 }, '-=0.3')
        .from('.contact-email', { y: 20, opacity: 0, duration: 0.7, ease: 'power3.out' }, '-=0.4')
        .from('.contact-note', { y: 16, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.35')
        .from('.social-link', { y: 16, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out' }, '-=0.25');
      return timeline;
    }

    timeline
      .from('.page-label', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' })
      .from('.missing-title', { yPercent: 105, opacity: 0, duration: 0.9, ease: 'power3.out' }, '-=0.25')
      .from('.missing-copy', { y: 20, opacity: 0, duration: 0.6, ease: 'power3.out' }, '-=0.3');

    return timeline;
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(pageStageRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' });
      animatePageIn(currentRoute.namespace);
    });
    return () => ctx.revert();
  }, [pathname]);

  const navigateWithTransition = (href) => {
    if (href === pathname) return;
    
    gsap.set(panelRefs.current, { transformOrigin: 'bottom center' });
    
    const leaveTl = gsap.timeline({
      onComplete: () => {
        router.push(href);
        setTimeout(() => {
          gsap.set(panelRefs.current, { transformOrigin: 'top center' });
          gsap.to(panelRefs.current, {
            scaleY: 0,
            duration: 0.45,
            ease: 'power3.inOut',
            stagger: 0.04
          });
        }, 100);
      }
    });

    leaveTl.to(panelRefs.current, {
      scaleY: 1,
      duration: 0.45,
      ease: 'power3.inOut',
      stagger: 0.04
    });
  };

  return (
    <TransitionContext.Provider value={navigateWithTransition}>
      <div className={`min-h-screen font-[var(--font-display)] shell--${currentRoute.chromeTone}`}>
        <CustomCursor />
        <TransitionOverlay panelRefs={panelRefs} />
        <SiteNav currentPath={pathname} />
        <div className="fixed left-12 bottom-[2.8rem] z-50 text-[var(--chrome-foreground)] text-[0.65rem] tracking-[0.15em] opacity-[0.28] uppercase transition-colors duration-300">
          {currentRoute.number}
        </div>
        <main ref={pageStageRef} className="page-stage">
          {children}
        </main>
      </div>
    </TransitionContext.Provider>
  );
}
