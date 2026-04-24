'use client';
import React, { useContext } from 'react';
import { usePathname } from 'next/navigation';
import { TransitionContext } from '../../context/TransitionContext';

export default function TransitionLink({ href, children, className }) {
  const navigateWithTransition = useContext(TransitionContext);
  const pathname = usePathname();

  const handleClick = (e) => {
    e.preventDefault();
    if (pathname !== href) {
      navigateWithTransition(href);
    }
  };

  return (
    <a href={href} onClick={handleClick} className={className}>
      {children}
    </a>
  );
}
