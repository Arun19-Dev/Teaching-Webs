import { useState, useEffect } from 'react';

const NAV_ITEMS = [
  { label: 'Home', section: 'hero' },
  { label: 'What is React?', section: 'what-is-react' },
  { label: 'Why React?', section: 'why-react' },
  { label: 'How It Works', section: 'how-it-works' },
  { label: 'Components', section: 'components' },
  { label: 'JSX', section: 'jsx' },
  { label: 'Props & State', section: 'props-state' },
  // { label: 'Lifecycle', section: 'lifecycle' },
  { label: 'Quiz', section: 'quiz' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id], .hero[id]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { root: null, rootMargin: '-30% 0px -60% 0px', threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (sectionId) => {
    setMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
      <div className="nav-brand">
        <i className="fa-brands fa-react nav-logo" />
        <span>Learn React</span>
      </div>
      <ul className={`nav-links${menuOpen ? ' open' : ''}`} id="navLinks">
        {NAV_ITEMS.map((item) => (
          <li key={item.section}>
            <a
              href={`#${item.section}`}
              className={`nav-link${activeSection === item.section ? ' active' : ''}`}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.section);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
      <button
        className={`nav-toggle${menuOpen ? ' active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}
