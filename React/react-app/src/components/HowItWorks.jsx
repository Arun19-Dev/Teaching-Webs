import { useState, useRef } from 'react';
import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';

const STEPS = [
  { icon: 'fa-solid fa-pen-to-square', title: '1. Write JSX', desc: 'You write your UI in JSX — HTML-like syntax inside JavaScript.' },
  { icon: 'fa-solid fa-tree', title: '2. Virtual DOM Created', desc: 'React creates a Virtual DOM tree — a lightweight mirror of the real DOM.' },
  { icon: 'fa-solid fa-code-compare', title: '3. Diffing Algorithm', desc: 'When state changes, React compares the new Virtual DOM with the old one (called reconciliation).' },
  { icon: 'fa-solid fa-paintbrush', title: '4. Minimal Updates', desc: 'React patches only the changed nodes in the real DOM. No full-page reloads!' },
];

function ProcessFlow() {
  const ref = useScrollReveal();
  return (
    <div className="process-flow reveal-card" ref={ref}>
      {STEPS.map((step, i) => (
        <div key={step.title}>
          <div className="process-step">
            <div className="step-icon"><i className={step.icon} /></div>
            <div className="step-content">
              <h4>{step.title}</h4>
              <p>{step.desc}</p>
            </div>
          </div>
          {i < STEPS.length - 1 && (
            <div className="process-arrow"><i className="fa-solid fa-chevron-down" /></div>
          )}
        </div>
      ))}
    </div>
  );
}

function VDOMVisual() {
  const ref = useScrollReveal();
  const [count, setCount] = useState(0);
  const newNodeRef = useRef(null);

  const handleClick = () => {
    setCount((prev) => prev + 1);
    if (newNodeRef.current) {
      newNodeRef.current.style.transform = 'scale(1.15)';
      newNodeRef.current.style.boxShadow = '0 0 20px rgba(52, 211, 153, 0.4)';
      setTimeout(() => {
        if (newNodeRef.current) {
          newNodeRef.current.style.transform = 'scale(1)';
          newNodeRef.current.style.boxShadow = 'none';
        }
      }, 600);
    }
  };

  return (
    <div className="vdom-visual glass-card reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-diagram-project" /> Virtual DOM in Action</h3>
      <div className="vdom-demo">
        <div className="vdom-side">
          <h4>Virtual DOM (Before)</h4>
          <div className="dom-tree">
            <div className="dom-node root">App</div>
            <div className="dom-children">
              <div className="dom-node">Header</div>
              <div className="dom-node highlight-old">Counter: {count > 0 ? count - 1 : 0}</div>
              <div className="dom-node">Footer</div>
            </div>
          </div>
        </div>
        <div className="vdom-arrow">
          <i className="fa-solid fa-right-left" />
          <span>DIFF</span>
        </div>
        <div className="vdom-side">
          <h4>Virtual DOM (After)</h4>
          <div className="dom-tree">
            <div className="dom-node root">App</div>
            <div className="dom-children">
              <div className="dom-node">Header</div>
              <div className="dom-node highlight-new" ref={newNodeRef}>Counter: {count > 0 ? count : 1}</div>
              <div className="dom-node">Footer</div>
            </div>
          </div>
        </div>
      </div>
      <p className="vdom-caption">
        <i className="fa-solid fa-arrow-up" /> Only the <strong>Counter</strong> node re-renders — Header &amp; Footer stay untouched!
      </p>
      <button className="btn btn-primary btn-small" onClick={handleClick}>
        <i className="fa-solid fa-play" /> Simulate State Change
      </button>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section className="content-section" id="how-it-works">
      <div className="section-container">
        <SectionHeader number="03" subtitle="Understanding the engine under the hood.">
          How React <span className="gradient-text">Works</span>
        </SectionHeader>
        <ProcessFlow />
        <VDOMVisual />
      </div>
    </section>
  );
}
