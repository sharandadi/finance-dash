import { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function MiniSparkline({ data = [], color = '#6366f1', height = 32, width = 80 }) {
  const points = useMemo(() => {
    if (data.length < 2) return '';
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const padding = 2;
    const usableH = height - padding * 2;
    const step = width / (data.length - 1);

    return data
      .map((val, i) => {
        const x = i * step;
        const y = padding + usableH - ((val - min) / range) * usableH;
        return `${x},${y}`;
      })
      .join(' ');
  }, [data, height, width]);

  const areaPath = useMemo(() => {
    if (data.length < 2) return '';
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const padding = 2;
    const usableH = height - padding * 2;
    const step = width / (data.length - 1);

    const pts = data.map((val, i) => {
      const x = i * step;
      const y = padding + usableH - ((val - min) / range) * usableH;
      return `${x},${y}`;
    });

    return `M0,${height} L${pts.join(' L')} L${width},${height} Z`;
  }, [data, height, width]);

  if (data.length < 2) return null;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`spark-${color.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity={0.2} />
          <stop offset="100%" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill={`url(#spark-${color.replace('#', '')})`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      />
      <motion.polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, ease: 'easeOut' }}
      />
    </svg>
  );
}
