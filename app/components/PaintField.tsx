'use client';

import { useEffect, useRef } from 'react';

/**
 * Fixed atmosphere layer: slow olive and crimson pigment washes, outlined
 * institutional words drifting at different depths, and a film of canvas
 * grain. Pointer movement shifts the layers on separate planes for parallax.
 */
export default function PaintField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;

    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const x = (event.clientX / window.innerWidth - 0.5) * 2;
        const y = (event.clientY / window.innerHeight - 0.5) * 2;
        node.style.setProperty('--px', x.toFixed(3));
        node.style.setProperty('--py', y.toFixed(3));
      });
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="paint-field" ref={ref} aria-hidden>
      <span className="paint-field__wash paint-field__wash--a" />
      <span className="paint-field__wash paint-field__wash--b" />
      <span className="paint-field__wash paint-field__wash--c" />
      <span className="paint-field__word paint-field__word--a">GOVERN</span>
      <span className="paint-field__word paint-field__word--b">VERIFY</span>
      <span className="paint-field__word paint-field__word--c">REPLAY</span>
      <span className="paint-field__grain" />
    </div>
  );
}
