import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

const metrics = [
  { value: 1, suffix: '+', label: 'Years Industry Experience' },
  { value: 500, suffix: '+', label: 'DSA Problems Solved' },
  { value: 2, suffix: '', label: 'Production Applications' },
  { value: 10, suffix: '+', label: 'Backend APIs Developed' },
  { value: 100, suffix: '+', label: 'Git Commits' },
];

const Counter = ({ value, suffix }: { value: number; suffix: string }) => {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          let start = 0;
          const duration = 2000;
          const increment = value / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(Math.floor(start));
            }
          }, 16);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    if (nodeRef.current) observer.observe(nodeRef.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <span ref={nodeRef} className="text-4xl md:text-5xl font-bold text-text">
      {count}{suffix}
    </span>
  );
};

export const EngineeringMetrics = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section ref={containerRef} className="py-24 border-t border-white/5 bg-surface/30 relative overflow-hidden">
      <motion.div style={{ y }} className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {metrics.map((metric, i) => (
            <div key={i} className="flex flex-col items-center justify-center text-center space-y-2 p-6 glass rounded-2xl">
              <Counter value={metric.value} suffix={metric.suffix} />
              <p className="text-sm text-secondaryText font-medium">{metric.label}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
