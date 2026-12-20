import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform, MotionValue } from 'framer-motion';

interface FadeInProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
}

export const FadeIn: React.FC<FadeInProps> = ({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className,
}) => (
  <motion.div
    initial={{ opacity: 0, x, y }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, margin: '50px', amount: 0 }}
    transition={{ duration, delay, ease: [0.25, 0.1, 0.25, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface MagnetProps {
  children: React.ReactNode;
  padding?: number;
  strength?: number;
  className?: string;
}

export const Magnet: React.FC<MagnetProps> = ({
  children,
  padding = 120,
  strength = 4,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const distX = Math.abs(e.clientX - cx);
    const distY = Math.abs(e.clientY - cy);

    if (distX < rect.width / 2 + padding && distY < rect.height / 2 + padding) {
      setPos({
        x: (e.clientX - cx) / strength,
        y: (e.clientY - cy) / strength,
        active: true,
      });
    } else if (pos.active) {
      setPos({ x: 0, y: 0, active: false });
    }
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0, active: false });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
        transition: pos.active ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out',
        willChange: 'transform',
      }}
    >
      {children}
    </div>
  );
};

interface WordRevealProps {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}

const WordReveal: React.FC<WordRevealProps> = ({ word, range, progress }) => {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <motion.span className="animated-word" style={{ opacity }}>
      {word}
    </motion.span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '' }) => {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.88', 'end 0.42'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.35,
  });

  const words = text.split(' ');
  const total = words.length;

  return (
    <p ref={containerRef} className={`animated-scroll-text ${className}`}>
      {words.map((word, idx) => {
        const start = (idx / total) * 0.78;
        const end = Math.min(1, start + 0.24);
        return (
          <WordReveal
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={smoothProgress}
          />
        );
      })}
    </p>
  );
};
