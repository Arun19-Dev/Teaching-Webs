import { useEffect, useRef } from 'react';

function HeroBadge() {
  return (
    <div className="hero-badge">
      <i className="fa-brands fa-react" /> Open Source Library by Meta
    </div>
  );
}

function HeroStats() {
  const statsRef = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const container = statsRef.current;
    if (!container) return;
    const counters = container.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animated.current) {
          animated.current = true;
          counters.forEach((counter) => {
            const target = +counter.dataset.target;
            const duration = 1500;
            const start = performance.now();
            function update(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              counter.textContent = Math.round(eased * target);
              if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
          });
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="hero-stats" ref={statsRef}>
      <div className="stat">
        <span className="stat-number" data-target="7">0</span>
        <span className="stat-label">Topics</span>
      </div>
      <div className="stat">
        <span className="stat-number" data-target="15">0</span>
        <span className="stat-label">Code Examples</span>
      </div>
      <div className="stat">
        <span className="stat-number" data-target="7">0</span>
        <span className="stat-label">Quiz Questions</span>
      </div>
    </div>
  );
}

function FloatingCards() {
  return (
    <div className="hero-visual">
      <div className="floating-card card-1">
        <i className="fa-brands fa-react" /><span>React</span>
      </div>
      <div className="floating-card card-2">
        <i className="fa-solid fa-cubes" /><span>Components</span>
      </div>
      <div className="floating-card card-3">
        <i className="fa-solid fa-code" /><span>JSX</span>
      </div>
      <div className="floating-card card-4">
        <i className="fa-solid fa-arrows-rotate" /><span>State</span>
      </div>
      <div className="floating-card card-5">
        <i className="fa-solid fa-puzzle-piece" /><span>Props</span>
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        <HeroBadge />
        <h1 className="hero-title">
          Master <span className="gradient-text">React</span> &amp;{' '}
          <span className="gradient-text">Components</span>
        </h1>
        <p className="hero-subtitle">
          The complete interactive guide to understanding React — from the basics of what it is,
          to building reusable UI components that power modern web applications.
        </p>
        <div className="hero-actions">
          <a href="#what-is-react" className="btn btn-primary">
            <i className="fa-solid fa-rocket" /> Start Learning
          </a>
          <a href="#components" className="btn btn-secondary">
            <i className="fa-solid fa-cubes" /> Jump to Components
          </a>
        </div>
        <HeroStats />
      </div>
      <FloatingCards />
    </section>
  );
}
