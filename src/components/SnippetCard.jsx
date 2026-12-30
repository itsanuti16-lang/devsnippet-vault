import { useState } from 'react';
import { Copy, Check, Trash2, Edit2 } from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function SnippetCard({ snippet, onDelete, onEdit }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="snippet-card">
      <div className="card-header">
        <div>
          <h3>{snippet.title}</h3>
          <span className="lang-badge">{snippet.language}</span>
        </div>
        <div className="card-actions">
          <button onClick={handleCopy} title="Copy code" className="icon-btn">
            {copied ? <Check size={16} color="#4ade80" /> : <Copy size={16} />}
          </button>
          <button onClick={() => onEdit(snippet)} title="Edit" className="icon-btn">
            <Edit2 size={16} />
          </button>
          <button onClick={() => onDelete(snippet.id)} title="Delete" className="icon-btn danger">
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {snippet.notes && <p className="snippet-notes">{snippet.notes}</p>}

      <div className="code-wrapper">
        <SyntaxHighlighter
          language={snippet.language}
          style={vscDarkPlus}
          customStyle={{ margin: 0, borderRadius: '8px', fontSize: '0.88rem' }}
          showLineNumbers
        >
          {snippet.code}
        </SyntaxHighlighter>
      </div>

      {snippet.tags.length > 0 && (
        <div className="tags-row">
          {snippet.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}