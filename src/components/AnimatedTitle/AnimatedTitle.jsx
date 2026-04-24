import React from 'react';

export default function AnimatedTitle({ className = '', lines = [] }) {
  return (
    <h1 className={`m-0 font-normal tracking-[-0.02em] text-[clamp(3.5rem,10vw,9rem)] leading-[0.95] overflow-hidden ${className}`}>
      {lines.map((line, index) => (
        <span key={index} className="title-line block overflow-hidden pb-[0.3em] -mb-[0.3em]">
          <span className="title-inner block">
            {line}
          </span>
        </span>
      ))}
    </h1>
  );
}
