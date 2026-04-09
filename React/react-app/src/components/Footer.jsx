export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <i className="fa-brands fa-react footer-logo" />
          <span>Learn React</span>
          <p>An interactive guide to React &amp; Components for students.</p>
        </div>
        <div className="footer-links">
          <h4>Topics Covered</h4>
          <ul>
            <li><a href="#what-is-react">What is React?</a></li>
            <li><a href="#why-react">Why React?</a></li>
            <li><a href="#components">Components</a></li>
            <li><a href="#jsx">JSX</a></li>
            <li><a href="#props-state">Props &amp; State</a></li>
          </ul>
        </div>
        <div className="footer-links">
          <h4>Resources</h4>
          <ul>
            <li><a href="https://react.dev" target="_blank" rel="noreferrer">Official React Docs</a></li>
            <li><a href="https://react.dev/learn" target="_blank" rel="noreferrer">React Tutorial</a></li>
            <li><a href="https://github.com/facebook/react" target="_blank" rel="noreferrer">React GitHub</a></li>
            <li><a href="https://nextjs.org" target="_blank" rel="noreferrer">Next.js</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 Learn React Guide. Built for learning purposes.</p>
      </div>
    </footer>
  );
}
