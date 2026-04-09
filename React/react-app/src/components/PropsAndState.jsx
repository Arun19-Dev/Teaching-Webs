import { useState } from 'react';
import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';
import CodeBlock from './CodeBlock';

function PropsCard() {
  const ref = useScrollReveal();
  const code = `<span class="kw">function</span> <span class="fn">UserCard</span>({ <span class="param">name</span>, <span class="param">role</span>, <span class="param">avatar</span> }) {
  <span class="kw">return</span> (
    <span class="syn-tag">&lt;div <span class="attr">className</span>=<span class="str">"user-card"</span>&gt;</span>
      <span class="syn-tag">&lt;img <span class="attr">src</span>=<span class="expr">{avatar}</span> /&gt;</span>
      <span class="syn-tag">&lt;h3&gt;</span><span class="expr">{name}</span><span class="syn-tag">&lt;/h3&gt;</span>
      <span class="syn-tag">&lt;p&gt;</span><span class="expr">{role}</span><span class="syn-tag">&lt;/p&gt;</span>
    <span class="syn-tag">&lt;/div&gt;</span>
  );
}

<span class="comment">// Parent passes data as props</span>
<span class="syn-tag">&lt;UserCard
  <span class="attr">name</span>=<span class="str">"Alice"</span>
  <span class="attr">role</span>=<span class="str">"Developer"</span>
  <span class="attr">avatar</span>=<span class="str">"/alice.jpg"</span>
/&gt;</span>`;

  return (
    <div className="ps-card glass-card reveal-card" ref={ref}>
      <div className="ps-header props-header">
        <i className="fa-solid fa-gift" />
        <h3>Props (Properties)</h3>
      </div>
      <div className="ps-body">
        <p>Props are <strong>inputs</strong> passed to a component from its parent — like function arguments. They are <strong>read-only</strong> (immutable).</p>
        <div className="ps-features">
          <div className="ps-feature"><i className="fa-solid fa-arrow-down" /> Passed from parent → child</div>
          <div className="ps-feature"><i className="fa-solid fa-lock" /> Read-only (cannot be changed)</div>
          <div className="ps-feature"><i className="fa-solid fa-sliders" /> Used to configure components</div>
        </div>
        <CodeBlock lang="JSX" file="UserCard.jsx">{code}</CodeBlock>
      </div>
    </div>
  );
}

function StateCard() {
  const ref = useScrollReveal();
  const code = `<span class="kw">import</span> { useState } <span class="kw">from</span> <span class="str">"react"</span>;

<span class="kw">function</span> <span class="fn">Counter</span>() {
  <span class="kw">const</span> [<span class="param">count</span>, <span class="fn">setCount</span>] = <span class="fn">useState</span>(<span class="num">0</span>);

  <span class="kw">return</span> (
    <span class="syn-tag">&lt;div&gt;</span>
      <span class="syn-tag">&lt;p&gt;</span>Count: <span class="expr">{count}</span><span class="syn-tag">&lt;/p&gt;</span>
      <span class="syn-tag">&lt;button <span class="attr">onClick</span>=<span class="expr">{() =&gt; setCount(count + 1)}</span>&gt;</span>
        Increment
      <span class="syn-tag">&lt;/button&gt;</span>
    <span class="syn-tag">&lt;/div&gt;</span>
  );
}`;

  return (
    <div className="ps-card glass-card reveal-card" ref={ref}>
      <div className="ps-header state-header">
        <i className="fa-solid fa-database" />
        <h3>State</h3>
      </div>
      <div className="ps-body">
        <p>State is <strong>internal data</strong> that a component manages itself. When state changes, React <strong>re-renders</strong> the component to reflect the new data.</p>
        <div className="ps-features">
          <div className="ps-feature"><i className="fa-solid fa-house" /> Owned by the component</div>
          <div className="ps-feature"><i className="fa-solid fa-pen" /> Can be changed (mutable)</div>
          <div className="ps-feature"><i className="fa-solid fa-rotate" /> Triggers re-render on change</div>
        </div>
        <CodeBlock lang="JSX" file="Counter.jsx">{code}</CodeBlock>
      </div>
    </div>
  );
}

function PropsStateComparison() {
  const ref = useScrollReveal();
  const rows = [
    { aspect: 'Owned by', props: 'Parent component', state: 'The component itself' },
    { aspect: 'Mutable?', propsTag: { text: 'No (read-only)', type: 'old' }, stateTag: { text: 'Yes (via setter)', type: 'new' } },
    { aspect: 'Purpose', props: 'Configure / pass data down', state: 'Track internal data changes' },
    { aspect: 'Triggers re-render?', props: 'When parent re-renders', state: 'Yes, on every state change' },
    { aspect: 'Analogy', props: 'Function parameters', state: 'Local variables' },
  ];

  return (
    <div className="ps-comparison glass-card reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-scale-balanced" /> Props vs State — Quick Reference</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Aspect</th>
              <th><i className="fa-solid fa-gift" /> Props</th>
              <th><i className="fa-solid fa-database" /> State</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.aspect}>
                <td>{row.aspect}</td>
                <td>{row.propsTag ? <span className={`tag tag-${row.propsTag.type}`}>{row.propsTag.text}</span> : row.props}</td>
                <td>{row.stateTag ? <span className={`tag tag-${row.stateTag.type}`}>{row.stateTag.text}</span> : row.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InteractiveDemo() {
  const ref = useScrollReveal();
  const [name, setName] = useState('Student');
  const [color, setColor] = useState('#61dafb');
  const [clicks, setClicks] = useState(0);

  const colorOptions = [
    { value: '#61dafb', label: 'React Blue' },
    { value: '#f472b6', label: 'Pink' },
    { value: '#34d399', label: 'Green' },
    { value: '#fbbf24', label: 'Amber' },
  ];

  return (
    <div className="interactive-demo glass-card reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-gamepad" /> Interactive Demo: Props &amp; State</h3>
      <p>See how props and state work together. Change the props and click the button to update state!</p>
      <div className="demo-controls">
        <div className="demo-input-group">
          <label htmlFor="demoName">Name (prop):</label>
          <input
            type="text"
            id="demoName"
            value={name}
            onChange={(e) => setName(e.target.value || 'Student')}
            placeholder="Enter a name"
          />
        </div>
        <div className="demo-input-group">
          <label htmlFor="demoColor">Theme (prop):</label>
          <select id="demoColor" value={color} onChange={(e) => setColor(e.target.value)}>
            {colorOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="demo-output">
        <div
          className="demo-card"
          style={{ borderColor: color, background: color + '12' }}
        >
          <h4>Hello, {name}!</h4>
          <p>Clicks (state): {clicks}</p>
          <button
            className="btn btn-primary btn-small"
            style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
            onClick={() => setClicks((c) => c + 1)}
          >
            Click me!
          </button>
        </div>
      </div>
      <div className="demo-explanation">
        <div className="demo-exp-item">
          <span className="demo-exp-label">Props:</span> name = "{name}", theme ={' '}
          <span className="demo-color-dot" style={{ background: color }} />
        </div>
        <div className="demo-exp-item">
          <span className="demo-exp-label">State:</span> clicks = {clicks}
        </div>
      </div>
    </div>
  );
}

export default function PropsAndState() {
  return (
    <section className="content-section alt-bg" id="props-state">
      <div className="section-container">
        <SectionHeader number="06" subtitle="Data is the lifeblood of every React component.">
          <span className="gradient-text">Props</span> &amp; <span className="gradient-text">State</span>
        </SectionHeader>
        <div className="props-state-grid">
          <PropsCard />
          <StateCard />
        </div>
        <PropsStateComparison />
        <InteractiveDemo />
      </div>
    </section>
  );
}
