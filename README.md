# Document Editor

A rich text editor built with React, TypeScript, Vite, Tiptap, and Supabase.
Content is autosaved to Supabase as Tiptap's native JSON (not HTML), with a
2-second debounce and Saving/Saved/Failed status.

This version is intentionally kept simple: **no UI component library and no
Tailwind CSS**. Every element is a plain HTML tag (`<button>`, `<select>`,
`<input>`), styled with regular CSS classes in `src/index.css`. The goal is
to make the actual functionality (routing, Supabase reads/writes, autosave,
the editor) easy to read and step through, without a component-library layer
in the way.

## Tech stack

- React 19 + TypeScript + Vite
- Plain CSS (`src/index.css`) -- no Tailwind, no shadcn/ui, no Radix
- Tiptap v3
- Supabase (`@supabase/supabase-js`)
- ESLint (flat config)

## 1. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com) (or use an existing one).
2. Open **SQL Editor** in your Supabase dashboard, paste the contents of
   [`supabase/schema.sql`](./supabase/schema.sql), and run it. This creates the
   `documents` table, an `updated_at` trigger, and permissive RLS policies for
   this single-document demo.
3. Go to **Project Settings -> API** and copy:
   - **Project URL** -> `VITE_SUPABASE_URL`
   - **Publishable key** (formerly "anon key") -> `VITE_SUPABASE_PUBLISHABLE_KEY`

> **Already ran an earlier version of `schema.sql`?** It was missing the
> `DELETE` policy, which silently made deletes a no-op under RLS (the row
> looked deleted in the UI but reappeared on refresh). Just run this once to
> patch it:
> ```sql
> create policy "Public delete access"
>   on public.documents for delete
>   using (true);
> ```

## 2. Configure environment variables

Copy the example file and fill in your credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

`.env` is git-ignored -- only `.env.example` is committed. Never commit real keys.

## 3. Install and run

```bash
npm install
npm run dev
```

Open the printed local URL. On first load the app fetches a well-known document
id from Supabase; if it doesn't exist yet, it's created automatically as an
empty document.

## Other scripts

```bash
npm run build     # type-check + production build
npm run lint       # ESLint
npm run preview    # preview the production build locally
```

## Project structure

```text
src/
 |- components/
 |   |- editor/       # TiptapEditor, EditorToolbar (toolbar button is inline), options
 |   |- documents/     # DocumentCard (list item: open / rename / delete)
 |   `- layout/        # Header, SaveStatusIndicator
 |- lib/                # supabase.ts client
 |- services/            # documentService.ts -- all Supabase reads/writes
 |- hooks/               # useDocumentList, useDocument, useAutosave
 |- pages/               # DocumentListPage (home), DocumentPage (editor)
 |- types/               # DocumentRow, DocumentSummary, SaveStatus
 |- utils/               # debounce(), formatRelativeTime()
 |- index.css            # every style in the app lives here, in plain CSS
 |- App.tsx              # routes: "/" and "/documents/:id"
 `- main.tsx
supabase/
 `- schema.sql          # run once in the Supabase SQL editor
```

## Multi-document support

- `/` -- list of all documents, most recently updated first, with a **New
  document** button.
- `/documents/:id` -- the editor for a single document.
- Each document card has **Open**, **Rename** (inline, commits on blur/Enter),
  and **Delete** buttons. Delete asks for confirmation with the browser's
  built-in `window.confirm()`, applied optimistically then rolled back if the
  request fails.
- Deleting/creating/renaming updates Supabase directly; the list re-fetches
  or patches local state accordingly -- no extra state management library
  needed for this scale.

## How autosave works

`useAutosave` (`src/hooks/useAutosave.ts`):

- Debounces saves by 2000ms of inactivity (`AUTOSAVE_DELAY_MS`) -- it never
  saves on every keystroke.
- Skips the save entirely if the incoming content is byte-identical (via a
  JSON-serialized comparison) to what was last successfully saved.
- Exposes `status`: `"idle" | "saving" | "saved" | "error"`, rendered by
  `SaveStatusIndicator` as "Saving...", "Saved", or "Failed to save".
- Flushes any pending save on unmount / `beforeunload` so edits aren't lost.

## Notes on production-readiness

- The Supabase RLS policies in `schema.sql` allow public read/write, matching
  this app's no-auth, single-document demo. Add authentication and scope rows
  by `auth.uid()` before using this with real user data.
- The editor content is typed end-to-end (`JSONContent` from `@tiptap/react`)
  and stored as `jsonb`, so there's no lossy HTML round-trip.
