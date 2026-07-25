# React Tiptap Editor

A modern rich text editor built with **React**, **TypeScript**, **Tiptap**, and **Supabase**. This project was created to explore how rich text editors work under the hood by implementing editor features, JSON document storage, offline draft support, and manual document persistence.

---

## ✨ Features

- 📝 Rich text editing with Tiptap
- **Bold**, *Italic*, ~~Strike~~ formatting
- Headings (H1–H6)
- Bullet & Ordered Lists
- Blockquotes
- Code Blocks
- Text Alignment
- Text Highlighting
- Undo / Redo
- JSON-based document model
- Manual Save functionality
- Offline draft support using Local Storage
- Automatic sync when connection is restored
- Multiple document management
- Document list page
- Relative "Last Saved" timestamps
- Supabase integration for persistent storage

---

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Tiptap
- ProseMirror
- Supabase
- React Router

---

## 📂 Project Structure

```text
src/
├── components/
│   ├── documents/
│   ├── editor/
│   └── layout/
├── hooks/
├── lib/
├── pages/
├── services/
├── types/
└── utils/

supabase/
└── schema.sql
```

---

## 📖 What I Learned

This project helped me understand:

- How Tiptap is built on top of ProseMirror
- Creating and configuring editor instances
- Working with Tiptap extensions
- Building a reusable toolbar
- Managing editor state in React
- Saving editor content as JSON
- Persisting documents in Supabase
- Implementing offline-first behavior
- Synchronizing local drafts with a remote database
- Organizing a scalable React project

---

## 💾 JSON Document Storage

Instead of storing HTML, the editor stores documents in Tiptap's JSON format.

Example:

```json
{
  "type": "doc",
  "content": [
    {
      "type": "paragraph",
      "content": [
        {
          "type": "text",
          "text": "Hello World!"
        }
      ]
    }
  ]
}
```

This JSON is stored directly inside a PostgreSQL `jsonb` column in Supabase.

---

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/abdullahbutt09/react-tiptap-editor.git
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file using `.env.example`.

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Start the development server

```bash
npm run dev
```

---

## 📁 Database

Import the SQL schema located at:

```text
supabase/schema.sql
```

into your Supabase project.

---

## 🔮 Future Improvements

- Image uploads
- Link management
- Tables
- Slash commands
- Collaborative editing
- Version history
- Markdown import/export
- Keyboard shortcuts customization
- User authentication
- Real-time synchronization

---

## 📄 License

This project is available under the MIT License.