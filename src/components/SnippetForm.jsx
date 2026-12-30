import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const LANGUAGES = ['javascript', 'python', 'java', 'cpp', 'sql', 'bash'];

export default function SnippetForm({ onSave, onCancel, editingSnippet }) {
  const [title, setTitle] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [tags, setTags] = useState('');
  const [notes, setNotes] = useState('');
  const [code, setCode] = useState('');

  useEffect(() => {
    if (editingSnippet) {
      setTitle(editingSnippet.title);
      setLanguage(editingSnippet.language);
      setTags(editingSnippet.tags.join(', '));
      setNotes(editingSnippet.notes || '');
      setCode(editingSnippet.code);
    }
  }, [editingSnippet]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;

    const tagArray = tags
      .split(',')
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean);

    onSave({
      id: editingSnippet ? editingSnippet.id : Date.now().toString(),
      title: title.trim(),
      language,
      tags: tagArray,
      notes: notes.trim(),
      code,
      createdAt: editingSnippet ? editingSnippet.createdAt : new Date().toISOString(),
    });
  };

  return (
    <div className="modal-overlay">
      <form className="snippet-form" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2>{editingSnippet ? 'Edit Snippet' : 'New Snippet'}</h2>
          <button type="button" onClick={onCancel} className="icon-btn">
            <X size={20} />
          </button>
        </div>

        <label>
          Title *
          <input
            type="text"
            placeholder="e.g., JWT Auth Middleware"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </label>

        <div className="form-row">
          <label>
            Language
            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
              {LANGUAGES.map((lang) => (
                <option key={lang} value={lang}>
                  {lang}
                </option>
              ))}
            </select>
          </label>

          <label>
            Tags (comma-separated)
            <input
              type="text"
              placeholder="react, hooks, auth"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
            />
          </label>
        </div>

        <label>
          Notes (optional)
          <input
            type="text"
            placeholder="Short reminder about when to use this..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </label>

        <label>
          Code *
          <textarea
            rows="8"
            placeholder="Paste your code snippet here..."
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
        </label>

        <div className="form-actions">
          <button type="button" onClick={onCancel} className="btn secondary">
            Cancel
          </button>
          <button type="submit" className="btn primary">
            {editingSnippet ? 'Update Snippet' : 'Save Snippet'}
          </button>
        </div>
      </form>
    </div>
  );
}