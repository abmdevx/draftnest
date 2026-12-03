<p align="center">
  <img src="public/logo.svg" width="72" alt="Draftnest logo" />
</p>

<h1 align="center">Draftnest</h1>
<p align="center"><em>A quiet place to write.</em></p>

Draftnest is a premium dark, distraction-free writing app built with **React**, **TypeScript**, **Vite**, **Tiptap** and **Supabase**. Documents are stored as Tiptap JSON, saved manually, kept as offline drafts when you lose connection, and synced automatically when you reconnect.

---

## ✨ Features

- Rich text editing with Tiptap: bold, italic, underline, strike, highlight, headings, bullet/numbered lists, quotes, code blocks, text alignment, font family and size, undo/redo
- Manual save (button or `Cmd/Ctrl + S`) with clear save states: unsaved, saving, saved, saved locally, offline, error
- Offline draft storage in Local Storage with automatic sync when connectivity returns
- Document dashboard: create, search, rename and delete documents, with an "Unsynced draft" badge on cards that have local changes
- Live word and character count
- Fully responsive layout, keyboard-accessible, respects `prefers-reduced-motion`

## 🎨 Brand & design system

| Element | Choice |
| --- | --- |
| Name | **Draftnest**: a safe, warm place where drafts take shape |
| Logo | A "D" page with a smaller solid "D" nested inside it (`public/logo.svg`, also the favicon) |
| Surfaces | Warm graphite: `#0b0c0f` → `#272c34` |
| Text | Bone white `#eceae4`, muted `#a6a9b0` / `#71757d` |
| Accent | Amber "ember" `#e9b872` (gradient `#f7d9a2 → #d9983d` in the logo) |
| Display type | [Fraunces](https://fonts.google.com/specimen/Fraunces): wordmark, page titles, document headings |
| Interface / body type | [Inter](https://fonts.google.com/specimen/Inter) |
| Code type | JetBrains Mono |

The UI is styled with **Tailwind CSS v4 utility classes**. Design tokens (colors, fonts, radii, shadows, animations) are defined once in the `@theme` block of `src/index.css`, so they are available as utilities such as `bg-surface-2`, `text-ink-2`, `border-line` and `font-display`. Plain CSS is used only where utilities can't reach: Tiptap's generated document elements (`src/styles/editor.css`), global base rules and one custom `select-chevron` utility. Shared button styles live in `src/components/ui/button-styles.ts`. The product name and tagline come from a single place: `src/lib/brand.ts`.

Fonts load from Google Fonts (see `index.html`) and fall back to system fonts if unavailable, e.g. when offline.

---

## 🛠️ Tech Stack

- React 19, TypeScript, Vite
- Tiptap (ProseMirror)
- Supabase (PostgreSQL)
- React Router
- Tailwind CSS v4 (utility-first styling with a custom theme)

---

## 📂 Project Structure

```text
public/                  favicon, logo, app icons, web manifest
src/
├── components/
│   ├── brand/           Logo + mark
│   ├── documents/       DocumentCard
│   ├── editor/          TiptapEditor, EditorToolbar, EditorStatusBar
│   ├── layout/          TopBar, AppHeader, Header, SaveStatusIndicator
│   └── ui/              Button, Icon set, Badge, Spinner, Skeleton, ConfirmDialog, StatePanel
├── hooks/
├── lib/                 supabase client, brand constants
├── pages/
├── services/
├── styles/              editor.css (ProseMirror content styles)
├── types/
└── utils/

supabase/
└── schema.sql
```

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
git clone <your-repository-url>
cd draftnest
```

### Install dependencies

```bash
npm install
```

### Configure environment variables

Create a `.env` file using `.env.example`.

```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_publishable_key
```

### Start the development server

```bash
npm run dev
```

### Production build and lint

```bash
npm run build
npm run lint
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