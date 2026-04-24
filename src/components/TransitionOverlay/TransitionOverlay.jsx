import React from 'react';

export default function TransitionOverlay({ panelRefs }) {
  return (
    <div id="transition-overlay" className="fixed inset-0 z-[1000] pointer-events-none overflow-hidden">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          ref={(el) => (panelRefs.current[i] = el)}
          className="overlay-panel absolute inset-0 bg-[#0a0a0a] origin-bottom scale-y-0"
        />
      ))}
    </div>
  );
}
