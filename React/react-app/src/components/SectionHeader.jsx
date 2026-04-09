export default function SectionHeader({ number, title, subtitle, children }) {
  return (
    <div className="section-header">
      <span className="section-number">{number}</span>
      <h2 className="section-title">{children || title}</h2>
      <p className="section-subtitle">{subtitle}</p>
    </div>
  );
}
