import { useState, useEffect } from 'react';
import { Plus, Search, Code2 } from 'lucide-react';
import SnippetCard from './components/SnippetCard';
import SnippetForm from './components/SnippetForm';
import { starterSnippets } from './data/starterSnippets';
import './App.css';

const STORAGE_KEY = 'devsnippet_vault_data';

export default function App() {
  const [snippets, setSnippets] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : starterSnippets;
  });
  const [search, setSearch] = useState('');
  const [selectedLang, setSelectedLang] = useState('all');
  const [showForm, setShowForm] = useState(false);
  const [editingSnippet, setEditingSnippet] = useState(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(snippets));
  }, [snippets]);

  const handleSave = (snippetData) => {
    if (editingSnippet) {
      setSnippets((prev) =>
        prev.map((item) => (item.id === snippetData.id ? snippetData : item))
      );
    } else {
      setSnippets((prev) => [snippetData, ...prev]);
    }
    setShowForm(false);
    setEditingSnippet(null);
  };

  const handleDelete = (id) => {
    setSnippets((prev) => prev.filter((item) => item.id !== id));
  };

  const handleEdit = (snippet) => {
    setEditingSnippet(snippet);
    setShowForm(true);
  };

  const filteredSnippets = snippets.filter((s) => {
    const matchesLang = selectedLang === 'all' || s.language === selectedLang;
    const q = search.toLowerCase();
    const matchesSearch =
      s.title.toLowerCase().includes(q) ||
      s.notes.toLowerCase().includes(q) ||
      s.tags.some((t) => t.includes(q)) ||
      s.code.toLowerCase().includes(q);
    return matchesLang && matchesSearch;
  });

  const languages = ['all', ...new Set(snippets.map((s) => s.language))];

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <Code2 size={28} color="#38bdf8" />
          <h1>DevSnippet Vault</h1>
        </div>
        <button
          className="btn primary"
          onClick={() => {
            setEditingSnippet(null);
            setShowForm(true);
          }}
        >
          <Plus size={18} /> New Snippet
        </button>
      </header>

      <div className="controls">
        <div className="search-box">
          <Search size={18} color="#94a3b8" />
          <input
            type="text"
            placeholder="Search by title, tag, or code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-pills">
          {languages.map((lang) => (
            <button
              key={lang}
              className={`pill ${selectedLang === lang ? 'active' : ''}`}
              onClick={() => setSelectedLang(lang)}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      <main className="snippet-grid">
        {filteredSnippets.length > 0 ? (
          filteredSnippets.map((snippet) => (
            <SnippetCard
              key={snippet.id}
              snippet={snippet}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        ) : (
          <p className="empty-state">No snippets match your search. Try adding one!</p>
        )}
      </main>

      {showForm && (
        <SnippetForm
          onSave={handleSave}
          onCancel={() => {
            setShowForm(false);
            setEditingSnippet(null);
          }}
          editingSnippet={editingSnippet}
        />
      )}
    </div>
  );
}