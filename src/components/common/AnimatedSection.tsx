import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: 'up' | 'down' | 'left' | 'right';
  distance?: number;
  once?: boolean;
  /** Set to 0 to trigger as soon as pixel enters viewport */
  threshold?: number;
}

export const AnimatedSection: React.FC<AnimatedSectionProps> = ({
  children,
  className = '',
  delay = 0,
  duration = 0.6,
  direction = 'up',
  distance = 30,
  once = false,
  threshold = 0.20,
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once, amount: threshold });

  const directionMap = {
    up: { y: distance, x: 0 },
    down: { y: -distance, x: 0 },
    left: { x: distance, y: 0 },
    right: { x: -distance, y: 0 },
  };

  const offset = directionMap[direction];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offset }}
      animate={isInView ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={{
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1], // cubic-bezier easeOut
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Staggered children wrapper — staggers AnimatedSection children
 * by a configurable interval.
 */
interface StaggerContainerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  baseDelay?: number;
}

export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  className = '',
  stagger = 0.1,
  baseDelay = 0,
}) => {
  const childArray = React.Children.toArray(children);
  return (
    <div className={className}>
      {childArray.map((child, i) => (
        <AnimatedSection key={i} delay={baseDelay + i * stagger}>
          {child}
        </AnimatedSection>
      ))}
    </div>
  );
};
