import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

/**
 * Awwwards-style GSAP-lagged custom cursor with contextual labels.
 * Automatically disabled on touch devices (pointer: coarse) and reduced motion.
 */
export const CustomCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>('');
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFine || reduced) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.34, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.34, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || window.innerWidth < 960) return;
      if (!visible) setVisible(true);
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);

      const target = e.target as HTMLElement | null;
      const labelled = target?.closest<HTMLElement>('[data-cursor-label]');
      if (labelled) {
        setLabel(labelled.dataset.cursorLabel || '');
        setHovering(true);
        return;
      }

      const interactive = target?.closest('a, button, [role="button"], input');
      setLabel('');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => {
      setVisible(false);
      setHovering(false);
      setLabel('');
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  return (
    <>
      <div
        ref={dotRef}
        className={`custom-cursor-dot ${visible ? 'is-visible' : ''} ${hovering ? 'is-hovering' : ''}`}
        aria-hidden="true"
      />
      <div
        ref={ringRef}
        className={`custom-cursor-ring ${visible ? 'is-visible' : ''} ${hovering ? 'is-hovering' : ''} ${label ? 'has-label' : ''}`}
        aria-hidden="true"
      >
        {label && <span className="custom-cursor-label">{label}</span>}
      </div>
    </>
  );
};
