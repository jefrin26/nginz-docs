
import { useClipboardViewModel } from "../../viewmodels/useClipboardViewModel";
interface CodeExampleProps {
  title: string;
  language: string;
  code: string;
}

function CodeExample({
  title,
  language,
  code,
}: CodeExampleProps) {
  const { copied, copy } = useClipboardViewModel();
  return (
    <div className="code-panel">
      <div className="code-header">
        <div>
          <span className="code-dot" />
          <strong>{title}</strong>
          <span className="code-language">{language}</span>
        </div>

        <button
          className="copy-button"
          onClick={() => copy(code)}
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      <pre className="code-content">
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default CodeExample;
