import useScrollReveal from './useScrollReveal';
import SectionHeader from './SectionHeader';

function InfoCard({ icon, title, children }) {
  const ref = useScrollReveal();
  return (
    <div className="info-card glass-card reveal-card" ref={ref}>
      <div className="info-icon"><i className={icon} /></div>
      <h3>{title}</h3>
      <p>{children}</p>
    </div>
  );
}

function AnalogyBox() {
  const ref = useScrollReveal();
  return (
    <div className="analogy-box glass-card reveal-card" ref={ref}>
      <div className="analogy-icon"><i className="fa-solid fa-lightbulb" /></div>
      <div className="analogy-content">
        <h3>Think of it like LEGO blocks 🧱</h3>
        <p>
          Imagine building a house with LEGO. Each LEGO block is a <strong>component</strong> — a button, a header, a card.
          You build small pieces, then snap them together to create the full application. If one block breaks, you replace
          just that block — not the whole house!
        </p>
      </div>
    </div>
  );
}

export default function WhatIsReact() {
  return (
    <section className="content-section" id="what-is-react">
      <div className="section-container">
        <SectionHeader number="01" subtitle="Understanding the library that changed front-end development forever.">
          What is <span className="gradient-text">React</span>?
        </SectionHeader>

        <div className="info-grid">
          <InfoCard icon="fa-solid fa-book-open" title="Definition">
            React is an <strong>open-source JavaScript library</strong> for building user interfaces.
            Created by <strong>Meta (Facebook)</strong> in 2013, it lets developers build fast, interactive
            web apps using reusable pieces of code called <strong>components</strong>.
          </InfoCard>
          <InfoCard icon="fa-solid fa-bullseye" title="Purpose">
            React focuses on the <strong>view layer</strong> (what users see). It makes it easy to create{' '}
            <strong>dynamic, data-driven UIs</strong> that update efficiently without reloading the entire page.
          </InfoCard>
          <InfoCard icon="fa-solid fa-users" title="Who Uses It?">
            Used by <strong>millions of developers</strong> worldwide. Companies like{' '}
            <strong>Facebook, Instagram, Netflix, Airbnb, Uber,</strong> and <strong>Twitter</strong> all
            use React in production.
          </InfoCard>
        </div>

        <AnalogyBox />
      </div>
    </section>
  );
}
