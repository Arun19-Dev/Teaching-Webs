import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';
import CodeBlock from './CodeBlock';

function ComponentIntro() {
  const ref = useScrollReveal();
  return (
    <div className="component-intro glass-card reveal-card" ref={ref}>
      <div className="component-intro-text">
        <h3><i className="fa-solid fa-puzzle-piece" /> What is a Component?</h3>
        <p>
          A component is an <strong>independent, reusable piece of UI</strong>. Think of it like a custom HTML
          element that you define yourself. Each component can have its own:
        </p>
        <ul className="styled-list">
          <li><i className="fa-solid fa-check" /> <strong>Structure</strong> — the HTML (via JSX)</li>
          <li><i className="fa-solid fa-check" /> <strong>Style</strong> — its own CSS</li>
          <li><i className="fa-solid fa-check" /> <strong>Logic</strong> — its own JavaScript behavior</li>
          <li><i className="fa-solid fa-check" /> <strong>Data</strong> — props &amp; state</li>
        </ul>
      </div>
      <ComponentDiagram />
    </div>
  );
}

function ComponentDiagram() {
  return (
    <div className="component-visual">
      <div className="comp-diagram">
        <div className="comp-box comp-app">
          <span>&lt;App /&gt;</span>
          <div className="comp-children">
            <div className="comp-box comp-header"><span>&lt;Header /&gt;</span></div>
            <div className="comp-box comp-main">
              <span>&lt;Main /&gt;</span>
              <div className="comp-children">
                <div className="comp-box comp-card">&lt;Card /&gt;</div>
                <div className="comp-box comp-card">&lt;Card /&gt;</div>
              </div>
            </div>
            <div className="comp-box comp-footer"><span>&lt;Footer /&gt;</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComponentTypes() {
  const ref = useScrollReveal();
  const functionalCode = `<span class="kw">function</span> <span class="fn">Greeting</span>(<span class="param">props</span>) {
  <span class="kw">return</span> (
    <span class="syn-tag">&lt;div <span class="attr">className</span>=<span class="str">"greeting"</span>&gt;</span>
      <span class="syn-tag">&lt;h2&gt;</span>Hello, <span class="expr">{props.name}</span>!<span class="syn-tag">&lt;/h2&gt;</span>
      <span class="syn-tag">&lt;p&gt;</span>Welcome to React.<span class="syn-tag">&lt;/p&gt;</span>
    <span class="syn-tag">&lt;/div&gt;</span>
  );
}

<span class="comment">// Usage</span>
<span class="syn-tag">&lt;Greeting <span class="attr">name</span>=<span class="str">"Alice"</span> /&gt;</span>`;

  return (
    <div className="component-types">
      <div className="type-card glass-card reveal-card" ref={ref}>
        <h3><i className="fa-solid fa-bolt" /> Functional Components</h3>
        <p>Simple JavaScript functions that return JSX. With <strong>Hooks</strong>, they can do everything.</p>
        <CodeBlock lang="JSX" file="Greeting.jsx">{functionalCode}</CodeBlock>
      </div>
    </div>
  );
}

function RealWorldExamples() {
  const ref = useScrollReveal();
  return (
    <div className="real-world-examples reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-shapes" /> Real-World Component Examples</h3>
      <p>Here's how a typical web page is broken into React components:</p>
      <div className="page-decomposition">
        <div className="decomp-preview">
          <div className="mock-page">
            <div className="mock-navbar" data-comp="Navbar">
              <span className="mock-logo">🚀 MyApp</span>
              <span className="mock-links">Home &nbsp; About &nbsp; Contact</span>
            </div>
            <div className="mock-hero" data-comp="HeroBanner">
              <h4>Welcome to MyApp</h4>
              <p>Build amazing things</p>
            </div>
            <div className="mock-cards-row">
              {['Feature 1', 'Feature 2', 'Feature 3'].map((f) => (
                <div className="mock-card" data-comp="Card" key={f}>
                  <div className="mock-card-img" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
            <div className="mock-footer" data-comp="Footer">© 2026 MyApp</div>
          </div>
        </div>
        <div className="decomp-tree">
          <div className="tree-node tree-root">&lt;App /&gt;</div>
          <div className="tree-branch">
            <div className="tree-node tree-comp1">&lt;Navbar /&gt;</div>
            <div className="tree-node tree-comp2">&lt;HeroBanner /&gt;</div>
            <div className="tree-node tree-comp3">&lt;CardList /&gt;
              <div className="tree-branch-inner">
                <div className="tree-node tree-comp4">&lt;Card /&gt;</div>
                <div className="tree-node tree-comp4">&lt;Card /&gt;</div>
                <div className="tree-node tree-comp4">&lt;Card /&gt;</div>
              </div>
            </div>
            <div className="tree-node tree-comp5">&lt;Footer /&gt;</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ReactComponents() {
  return (
    <section className="content-section alt-bg" id="components">
      <div className="section-container">
        <SectionHeader number="04" subtitle="The building blocks of every React application.">
          React <span className="gradient-text">Components</span>
        </SectionHeader>
        <ComponentIntro />
        <ComponentTypes />
        <RealWorldExamples />
      </div>
    </section>
  );
}
