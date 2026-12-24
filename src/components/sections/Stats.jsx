import React, { useEffect, useRef, useState } from 'react';
import { useLangue } from '../../lib/langue.jsx';
import './Stats.css';

// Compte de 0 jusqu'à la valeur quand le chiffre devient visible
const Counter = ({ value, suffix }) => {
  const [calme] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [count, setCount] = useState(value);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (calme) return undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const duration = 1500;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        setCount(Math.round(value * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, calme]);

  return <span ref={ref} className="stat-value">{count}{suffix}</span>;
};

const Stats = () => {
  const { stats } = useLangue().t;
  return (
    <section id="stats" className="stats">
      <div className="container stats-grid">
        {stats.map((stat, i) => (
          <div key={i} className="stat-item">
            <Counter value={stat.value} suffix={stat.suffix} />
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
