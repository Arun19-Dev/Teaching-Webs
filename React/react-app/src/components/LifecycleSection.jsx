import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';
import CodeBlock from './CodeBlock';

const PHASES = [
  {
    id: 'mount',
    icon: 'fa-solid fa-seedling',
    title: 'Mounting',
    desc: 'Component is created & added to the DOM',
    type: 'mount',
    hooks: [
      { code: 'constructor()', desc: 'Initialize state' },
      { code: 'render()', desc: 'Return JSX' },
      { code: 'componentDidMount()', desc: 'After first render (API calls, etc.)' },
    ],
    modern: 'Modern: useEffect(() => {}, [])',
  },
  {
    id: 'update',
    icon: 'fa-solid fa-arrows-rotate',
    title: 'Updating',
    desc: 'Component re-renders due to state/prop changes',
    type: 'update',
    hooks: [
      { code: 'shouldComponentUpdate()', desc: 'Optimize re-renders' },
      { code: 'render()', desc: 'Re-render with new data' },
      { code: 'componentDidUpdate()', desc: 'After re-render completes' },
    ],
    modern: 'Modern: useEffect(() => {}) (no deps)',
  },
  {
    id: 'unmount',
    icon: 'fa-solid fa-trash-can',
    title: 'Unmounting',
    desc: 'Component is removed from the DOM',
    type: 'unmount',
    hooks: [
      { code: 'componentWillUnmount()', desc: 'Cleanup (timers, listeners, etc.)' },
    ],
    modern: 'Modern: useEffect(() => { return () => cleanup })',
  },
];

function LifecyclePhase({ phase }) {
  return (
    <div className="lifecycle-phase" id={`phase-${phase.id}`}>
      <div className={`phase-header ${phase.type}`}>
        <i className={phase.icon} />
        <h3>{phase.title}</h3>
        <span>{phase.desc}</span>
      </div>
      <div className="phase-hooks">
        {phase.hooks.map((hook) => (
          <div className="hook-item" key={hook.code}>
            <code>{hook.code}</code>
            <span>{hook.desc}</span>
          </div>
        ))}
        <div className="hook-modern">
          <i className="fa-solid fa-bolt" /> {phase.modern}
        </div>
      </div>
    </div>
  );
}

const HOOKS = [
  {
    name: 'useState',
    desc: 'Add state to functional components',
    code: `<span class="kw">const</span> [value, setValue] = <span class="fn">useState</span>(initialValue);`,
  },
  {
    name: 'useEffect',
    desc: 'Run side effects (API calls, timers, subscriptions)',
    code: `<span class="fn">useEffect</span>(() => {
  <span class="comment">// runs after render</span>
  <span class="kw">return</span> () => { <span class="comment">/* cleanup */</span> };
}, [dependencies]);`,
  },
  {
    name: 'useContext',
    desc: 'Access context values without prop drilling',
    code: `<span class="kw">const</span> theme = <span class="fn">useContext</span>(ThemeContext);`,
  },
  {
    name: 'useRef',
    desc: 'Reference DOM elements or persist values',
    code: `<span class="kw">const</span> inputRef = <span class="fn">useRef</span>(<span class="kw">null</span>);
<span class="comment">// inputRef.current → DOM element</span>`,
  },
];

function HookCard({ hook }) {
  return (
    <div className="hook-ref-card">
      <h4><code>{hook.name}</code></h4>
      <p>{hook.desc}</p>
      <CodeBlock small>{hook.code}</CodeBlock>
    </div>
  );
}

function HooksReference() {
  const ref = useScrollReveal();
  return (
    <div className="hooks-ref glass-card reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-anchor" /> Essential React Hooks</h3>
      <p>Modern React uses <strong>Hooks</strong> instead of lifecycle methods. Here are the most important ones:</p>
      <div className="hooks-grid">
        {HOOKS.map((hook) => (
          <HookCard key={hook.name} hook={hook} />
        ))}
      </div>
    </div>
  );
}

export default function LifecycleSection() {
  const ref = useScrollReveal();
  return (
    <section className="content-section" id="lifecycle">
      <div className="section-container">
        {/* <SectionHeader number="07" subtitle="Every component goes through a lifecycle — from birth to removal.">
          Component <span className="gradient-text">Lifecycle</span>
        </SectionHeader> */}
{/* 
        <div className="lifecycle-visual reveal-card" ref={ref}>
          {PHASES.map((phase, i) => (
            <div key={phase.id}>
              <LifecyclePhase phase={phase} />
              {i < PHASES.length - 1 && (
                <div className="lifecycle-connector">
                  <i className="fa-solid fa-arrow-down" />
                </div>
              )}
            </div>
          ))}
        </div> */}

        <HooksReference />
      </div>
    </section>
  );
}
