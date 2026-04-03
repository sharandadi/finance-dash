import { useEffect, useRef, useState } from 'react';

export default function AnimatedCounter({ value, duration = 1200, prefix = '', suffix = '', isCurrency = true }) {
  const [displayValue, setDisplayValue] = useState(0);
  const previousValue = useRef(0);
  const animationRef = useRef(null);

  useEffect(() => {
    const startValue = previousValue.current;
    const endValue = value;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = startValue + (endValue - startValue) * eased;

      setDisplayValue(current);

      if (progress < 1) {
        animationRef.current = requestAnimationFrame(animate);
      } else {
        previousValue.current = endValue;
      }
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [value, duration]);

  const formatted = new Intl.NumberFormat('en-US', isCurrency ? {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  } : {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(Math.abs(displayValue));

  return (
    <span>
      {prefix}{value < 0 ? '- ' : ''}{formatted}{suffix}
    </span>
  );
}
