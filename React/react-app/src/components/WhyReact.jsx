import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';

const FEATURES = [
  { num: '01', icon: 'fa-solid fa-gauge-high', title: 'Virtual DOM', text: 'React uses a <strong>Virtual DOM</strong> — a lightweight copy of the real DOM. When data changes, React compares the virtual DOM with the real one and updates only what changed. This makes updates <strong>blazing fast</strong>.' },
  { num: '02', icon: 'fa-solid fa-cubes', title: 'Component-Based', text: 'Build encapsulated components that manage their own state, then compose them to build complex UIs. Components are <strong>reusable</strong> — write once, use everywhere.' },
  { num: '03', icon: 'fa-solid fa-wand-magic-sparkles', title: 'Declarative', text: 'You describe <strong>what</strong> the UI should look like, not <strong>how</strong> to create it. React handles the rest. This makes code more predictable and easier to debug.' },
  { num: '04', icon: 'fa-solid fa-arrow-right', title: 'One-Way Data Flow', text: 'Data flows in <strong>one direction</strong> — from parent to child. This makes it easier to track how data changes and debug your application.' },
  { num: '05', icon: 'fa-solid fa-globe', title: 'Rich Ecosystem', text: 'React has a massive ecosystem — React Router for navigation, Redux for state management, Next.js for server-side rendering, and <strong>thousands</strong> of community packages.' },
  { num: '06', icon: 'fa-solid fa-people-group', title: 'Huge Community', text: 'With millions of developers, extensive documentation, and countless tutorials, you\'ll <strong>never be stuck</strong>. Stack Overflow has 400K+ React questions answered.' },
];

function FeatureCard({ num, icon, title, text }) {
  const ref = useScrollReveal();
  return (
    <div className="feature-card glass-card reveal-card" ref={ref}>
      <div className="feature-number">{num}</div>
      <div className="feature-icon"><i className={icon} /></div>
      <h3>{title}</h3>
      <p dangerouslySetInnerHTML={{ __html: text }} />
    </div>
  );
}

function ComparisonTable() {
  const ref = useScrollReveal();
  const rows = [
    { feature: 'DOM Manipulation', old: 'Manual — document.getElementById', new: 'Automatic via Virtual DOM' },
    { feature: 'Code Reuse', old: 'Copy-paste functions', new: 'Reusable Components' },
    { feature: 'UI Updates', old: 'Full page reload or manual updates', new: 'Only changed parts re-render' },
    { feature: 'State Management', old: 'Global variables', new: 'Built-in state & hooks' },
    { feature: 'Data Flow', old: 'Hard to track', new: 'Unidirectional — easy to debug' },
  ];

  return (
    <div className="comparison-table reveal-card" ref={ref}>
      <h3><i className="fa-solid fa-scale-balanced" /> React vs Traditional JavaScript</h3>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Traditional JS</th>
              <th>React</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.feature}>
                <td>{row.feature}</td>
                <td><span className="tag tag-old">{row.old}</span></td>
                <td><span className="tag tag-new">{row.new}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function WhyReact() {
  return (
    <section className="content-section alt-bg" id="why-react">
      <div className="section-container">
        <SectionHeader number="02" subtitle="The key advantages that make React the go-to choice for modern UIs.">
          Why Choose <span className="gradient-text">React</span>?
        </SectionHeader>

        <div className="features-grid">
          {FEATURES.map((f) => (
            <FeatureCard key={f.num} {...f} />
          ))}
        </div>

        <ComparisonTable />
      </div>
    </section>
  );
}
