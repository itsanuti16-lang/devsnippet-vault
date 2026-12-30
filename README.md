# DevSnippet Vault

A fast, dark-mode code snippet organizer built with React and Vite. Save, tag, search, filter, and copy reusable code snippets (React hooks, C++ CP templates, Spring Boot configs, etc.) right in your browser with automatic `localStorage` persistence.

## Features
- **Full CRUD:** Create, edit, and delete snippets with title, language, notes, tags, and code body.
- **Syntax Highlighting:** Multi-line code blocks with line numbers using `react-syntax-highlighter`.
- **Instant Search & Filtering:** Search across titles, tags, notes, and code, or filter by language pill.
- **One-Click Copy:** Copy any snippet straight to your clipboard with visual feedback.
- **Persistent Storage:** Automatically saves changes to `localStorage`.

## Tech Stack
- **Frontend:** React, Vite
- **Icons:** Lucide React
- **Syntax Highlighting:** React Syntax Highlighter (Prism / VS Code Dark Plus)
- **Styling:** Custom CSS (Dark Mode)

## Getting Started

```bash
# 1. Clone the repository
git clone [https://github.com/itsanuti16-lang/devsnippet-vault.git](https://github.com/itsanuti16-lang/devsnippet-vault.git)

# 2. Navigate into the folder
cd devsnippet-vault

# 3. Install dependencies
npm install

# 4. Run the development server
npm run dev