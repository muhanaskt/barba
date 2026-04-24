import React from 'react';
import TransitionLink from '../TransitionLink';
import { navItems } from '../../utils/routeConfig';

export default function SiteNav({ currentPath }) {
  return (
    <nav className="fixed top-12 right-12 z-50">
      <ul className="flex gap-10 m-0 p-0 list-none">
        {navItems.map((item) => {
          const isActive = currentPath === item.path;
          return (
            <li key={item.path} className="m-0">
              <TransitionLink
                href={item.path}
                className={`relative text-[0.7rem] tracking-[0.1em] uppercase no-underline transition-opacity duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-40 hover:opacity-100'
                } text-[var(--chrome-foreground)] after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-full after:h-[1px] after:bg-current after:origin-right after:scale-x-0 after:transition-transform after:duration-300 hover:after:origin-left hover:after:scale-x-100`}
              >
                {item.label}
              </TransitionLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
