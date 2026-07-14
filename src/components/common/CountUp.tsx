import React, { useRef, useEffect, useState } from 'react';
import { useInView } from 'framer-motion';

interface CountUpProps {
  /** Target number to count to */
  target: number;
  /** Duration in milliseconds */
  duration?: number;
  /** Suffix appended after the number (e.g. '+', '%') */
  suffix?: string;
  /** Prefix before the number (e.g. '$') */
  prefix?: string;
  /** Number of decimal places */
  decimals?: number;
  /** CSS class for the number */
  className?: string;
}

export const CountUp: React.FC<CountUpProps> = ({
  target,
  duration = 1500,
  suffix = '',
  prefix = '',
  decimals = 0,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: false, amount: 0.2 });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) {
      setValue(0);
      return;
    }

    const steps = 45;
    const stepTime = duration / steps;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      // easeOutCubic for smooth deceleration
      const progress = 1 - Math.pow(1 - currentStep / steps, 3);
      const current = target * progress;
      setValue(current);

      if (currentStep >= steps) {
        clearInterval(timer);
        setValue(target);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  const display = decimals > 0
    ? value.toFixed(decimals)
    : Math.round(value).toLocaleString();

  return (
    <span ref={ref} className={className}>
      {prefix}{display}{suffix}
    </span>
  );
};
