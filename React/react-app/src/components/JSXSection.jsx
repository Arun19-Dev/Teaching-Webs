import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';
import CodeBlock from './CodeBlock';

function JSXIntro() {
  const ref = useScrollReveal();
  return (
    <div className="jsx-intro glass-card reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-code" /> What is JSX?</h3>
      <p>
        <strong>JSX (JavaScript XML)</strong> is a syntax extension that lets you write HTML-like code inside
        JavaScript. It looks like HTML but has the full power of JavaScript. Behind the scenes, JSX gets
        compiled to regular JavaScript function calls.
      </p>
    </div>
  );
}

const RULES = [
  {
    num: 1,
    title: 'Return a Single Root',
    desc: <>Every component must return <strong>one root element</strong>. Wrap siblings in a <code>&lt;div&gt;</code> or <code>&lt;&gt;...&lt;/&gt;</code> (Fragment).</>,
    code: `<span class="comment">// ✅ Correct</span>
<span class="kw">return</span> (
  <span class="syn-tag">&lt;&gt;</span>
    <span class="syn-tag">&lt;h1&gt;</span>Title<span class="syn-tag">&lt;/h1&gt;</span>
    <span class="syn-tag">&lt;p&gt;</span>Content<span class="syn-tag">&lt;/p&gt;</span>
  <span class="syn-tag">&lt;/&gt;</span>
);`,
  },
  {
    num: 2,
    title: 'Use className',
    desc: <>HTML's <code>class</code> becomes <code>className</code> in JSX because <code>class</code> is a reserved word in JavaScript.</>,
    code: `<span class="comment">// ✅ JSX</span>
<span class="syn-tag">&lt;div <span class="attr">className</span>=<span class="str">"card"</span>&gt;</span>

<span class="comment">// ❌ HTML (won't work)</span>
<span class="syn-tag">&lt;div <span class="attr">class</span>=<span class="str">"card"</span>&gt;</span>`,
  },
  {
    num: 3,
    title: 'JavaScript in Curly Braces',
    desc: <>Embed any JavaScript expression inside <code>{'{}'}</code> curly braces within JSX.</>,
    code: `<span class="kw">const</span> name = <span class="str">"React"</span>;
<span class="kw">return</span> <span class="syn-tag">&lt;h1&gt;</span>Hello <span class="expr">{name}</span>!<span class="syn-tag">&lt;/h1&gt;</span>;

<span class="comment">// Also works with expressions</span>
<span class="syn-tag">&lt;p&gt;</span><span class="expr">{2 + 2}</span><span class="syn-tag">&lt;/p&gt;</span>  <span class="comment">// → 4</span>`,
  },
  {
    num: 4,
    title: 'Close All Tags',
    desc: <>Every tag must be closed. Self-closing tags need a forward slash: <code>&lt;img /&gt;</code>, <code>&lt;br /&gt;</code>, <code>&lt;input /&gt;</code>.</>,
    code: `<span class="comment">// ✅ Correct</span>
<span class="syn-tag">&lt;img <span class="attr">src</span>=<span class="str">"logo.png"</span> /&gt;</span>
<span class="syn-tag">&lt;input <span class="attr">type</span>=<span class="str">"text"</span> /&gt;</span>

<span class="comment">// ❌ Will cause an error</span>
<span class="syn-tag">&lt;img <span class="attr">src</span>=<span class="str">"logo.png"</span>&gt;</span>`,
  },
];

function JSXRules() {
  const ref = useScrollReveal();
  return (
    <div className="jsx-rules reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-list-check" /> JSX Rules to Remember</h3>
      <div className="rules-grid">
        {RULES.map((rule) => (
          <div className="rule-card glass-card" key={rule.num}>
            <div className="rule-num">{rule.num}</div>
            <h4>{rule.title}</h4>
            <p>{rule.desc}</p>
            <CodeBlock small>{rule.code}</CodeBlock>
          </div>
        ))}
      </div>
    </div>
  );
}

function JSXTransform() {
  const ref = useScrollReveal();
  return (
    <div className="jsx-transform glass-card reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-arrows-rotate" /> JSX → JavaScript Transformation</h3>
      <p>JSX is just <strong>syntactic sugar</strong>. Babel compiles it into <code>React.createElement()</code> calls:</p>
      <div className="transform-demo">
        <div className="transform-side">
          <h4>✍️ You Write (JSX)</h4>
          <CodeBlock>{`<span class="syn-tag">&lt;h1 <span class="attr">className</span>=<span class="str">"title"</span>&gt;</span>
  Hello, <span class="expr">{name}</span>!
<span class="syn-tag">&lt;/h1&gt;</span>`}</CodeBlock>
        </div>
        <div className="transform-arrow"><i className="fa-solid fa-arrow-right" /></div>
        <div className="transform-side">
          <h4>⚙️ Browser Sees (JS)</h4>
          <CodeBlock>{`React.<span class="fn">createElement</span>(
  <span class="str">"h1"</span>,
  { <span class="attr">className</span>: <span class="str">"title"</span> },
  <span class="str">"Hello, "</span>, name, <span class="str">"!"</span>
)`}</CodeBlock>
        </div>
      </div>
    </div>
  );
}

export default function JSXSection() {
  return (
    <section className="content-section" id="jsx">
      <div className="section-container">
        <SectionHeader number="05" subtitle="The syntax that makes React code beautiful and intuitive.">
          Understanding <span className="gradient-text">JSX</span>
        </SectionHeader>
        <JSXIntro />
        <JSXRules />
        <JSXTransform />
      </div>
    </section>
  );
}
