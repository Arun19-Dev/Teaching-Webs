import { useEffect, useRef } from 'react';

const COLORS = ['#61dafb', '#a78bfa', '#f472b6', '#34d399', '#fbbf24'];

export default function BackgroundParticles({ count = 30 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 6 + 2;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (Math.random() * 20 + 15) + 's';
      p.style.animationDelay = (Math.random() * 15) + 's';
      p.style.background = COLORS[Math.floor(Math.random() * COLORS.length)];
      container.appendChild(p);
    }

    return () => {
      container.innerHTML = '';
    };
  }, [count]);

  return <div className="bg-particles" ref={containerRef} />;
}
