export default function CodeBlock({ lang = 'JSX', file, children, small = false }) {
  return (
    <div className={`code-block${small ? ' code-small' : ''}`}>
      {(lang || file) && (
        <div className="code-header">
          {lang && <span className="code-lang">{lang}</span>}
          {file && <span className="code-file">{file}</span>}
        </div>
      )}
      <pre>
        <code dangerouslySetInnerHTML={{ __html: children }} />
      </pre>
    </div>
  );
}
