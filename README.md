<div align="center">

<img src="public/logo.svg" alt="Draftnest logo" width="72" height="72" />

# Draftnest

**A quiet place to write: a distraction-free rich-text editor with cloud saving, offline drafts and automatic sync.**

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Tiptap](https://img.shields.io/badge/Tiptap-3-0B0C0F?logo=prosemirror&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL-3ECF8E?logo=supabase&logoColor=white)

<br />

<img src="public/screenshots/00-cover-2400x1350.png" alt="Draftnest preview: document editor, document dashboard and mobile layout" width="100%" />

</div>

---

## Table of contents

- [Overview](#overview)
- [Preview](#preview)
- [Features](#features)
- [Brand and design system](#brand-and-design-system)
- [Tech stack](#tech-stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Available scripts](#available-scripts)
- [Project structure](#project-structure)
- [Pages and routes](#pages-and-routes)
- [How it works](#how-it-works)
- [Database](#database)
- [Future improvements](#future-improvements)

## Overview

Draftnest is a dark, distraction-free writing app. Documents are written in a Tiptap rich-text editor, stored as JSON in
Supabase (PostgreSQL), and saved on demand. Every save keeps a local copy first, so a draft that could not reach the
server is flagged on the dashboard and synced again once you are back online.

The app is a single responsive React page application with two screens: a dashboard of your documents and the editor.

## Preview

### Your documents

The dashboard lists every document, most recently edited first, with search, a "New document" button and a card for each
document that shows when it was last updated.

<p align="center">
  <img src="public/screenshots/01-documents.png" alt="Document dashboard" width="85%" />
</p>

### The editor

A focused writing surface with a compact toolbar, an editable title, a clear save status, a Save button with a keyboard
shortcut and a live word and character count.

<p align="center">
  <img src="public/screenshots/02-editor.png" alt="Document editor" width="85%" />
</p>

### Manage documents

Open, rename or delete a document from its card menu. Deleting always asks for confirmation first.

<table>
  <tr>
    <td width="50%"><img src="public/screenshots/03-document-menu.png" alt="Document card menu" /><br /><sub><b>Card menu</b></sub></td>
    <td width="50%"><img src="public/screenshots/04-delete-dialog.png" alt="Delete confirmation dialog" /><br /><sub><b>Delete confirmation</b></sub></td>
  </tr>
</table>

### Offline drafts and empty state

When the connection drops, an Offline badge appears and any document with local changes that have not reached the server
is marked "Unsynced draft". A new account starts with a friendly empty state.

<table>
  <tr>
    <td width="50%"><img src="public/screenshots/05-offline-draft.png" alt="Offline badge and unsynced draft" /><br /><sub><b>Offline and unsynced draft</b></sub></td>
    <td width="50%"><img src="public/screenshots/06-empty-state.png" alt="Empty state" /><br /><sub><b>Empty state</b></sub></td>
  </tr>
</table>

## Features

- **Rich text editing:** bold, italic, underline, strikethrough, highlight, headings, bullet and numbered lists, quotes,
  code blocks, text alignment, font family and size, and undo and redo.
- **Manual save:** save with the button or `Cmd/Ctrl + S`, with clear states: unsaved changes, saving, saved, saved
  locally, offline and failed. A warning appears before you leave a page with unsaved changes.
- **Offline drafts:** every save is written to local storage first. A draft that could not be sent is marked as unsynced
  and retried when the connection returns.
- **Document dashboard:** create, search, rename and delete documents, with an "Unsynced draft" badge on cards that have
  local changes.
- **Live counts:** word and character count that stays out of the way.
- **Polished interface:** skeleton loading states, empty and error states, confirmation dialogs and an offline banner.
- **Responsive and accessible:** works on phones and desktops, supports keyboard use and respects
  `prefers-reduced-motion`.
- **Installable:** includes a web manifest and app icons.

## Brand and design system

| Element               | Choice                                                                          |
| --------------------- | ------------------------------------------------------------------------------- |
| Name                  | **Draftnest**: a safe, warm place where drafts take shape                       |
| Logo                  | A "D" page with a smaller solid "D" nested inside it (`public/logo.svg`, also the favicon) |
| Surfaces              | Warm graphite, from `#0b0c0f` to `#272c34`                                      |
| Text                  | Bone white `#eceae4`, muted `#a6a9b0` and `#71757d`                             |
| Accent                | Amber "ember" `#e9b872` (gradient `#f7d9a2` to `#d9983d` in the logo)           |
| Display type          | [Fraunces](https://fonts.google.com/specimen/Fraunces): wordmark, page titles, document headings |
| Interface and body    | [Inter](https://fonts.google.com/specimen/Inter)                                |
| Code                  | JetBrains Mono                                                                  |

Styling uses Tailwind CSS v4 utility classes. Design tokens (colors, fonts, radii, shadows, animations) are defined once
in the `@theme` block of `src/index.css`, so they are available as utilities such as `bg-surface-2`, `text-ink-2`,
`border-line` and `font-display`. Plain CSS is used only for Tiptap's generated document elements
(`src/styles/editor.css`), global base rules and one custom `select-chevron` utility. The product name and tagline live
in one place: `src/lib/brand.ts`.

Fonts load from Google Fonts (see `index.html`) and fall back to system fonts when unavailable, for example offline.

## Tech stack

| Area      | Technology                                   |
| --------- | -------------------------------------------- |
| Framework | React 19, TypeScript                         |
| Build tool| Vite                                         |
| Styling   | Tailwind CSS v4                              |
| Editor    | Tiptap 3 (ProseMirror)                       |
| Database  | Supabase (PostgreSQL, `jsonb` document storage) |
| Routing   | React Router                                 |
| Quality   | ESLint, TypeScript                           |

## Getting started

### Requirements

- Node.js 20.19 or newer (required by Vite 8)
- A free [Supabase](https://supabase.com) project

### Installation

```bash
# 1. Clone the repository and go into it
git clone https://github.com/abmdevx/draftnest.git
cd draftnest

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env

# 4. Add your Supabase values to .env, then start the dev server
npm run dev
```

On Windows PowerShell, use `copy .env.example .env`.

The app is now available at **http://localhost:5173**.

### Set up the database

Open your Supabase project, go to **SQL Editor**, create a new query, paste the contents of
[`supabase/schema.sql`](supabase/schema.sql) and run it once.

### Production build

```bash
npm run build      # type-check, then build into dist/
npm run preview    # serve the production build locally
```

## Environment variables

Set these in `.env` (copy it from `.env.example`). You can find both values in Supabase under **Settings, API**.

| Variable                        | Purpose                                      |
| ------------------------------- | -------------------------------------------- |
| `VITE_SUPABASE_URL`             | Your Supabase project URL                    |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable (anon) key         |

The app stops with a clear error message if either value is missing. Never put a service role or secret key in a
`VITE_` variable, because those values are bundled into the browser build.

## Available scripts

| Command           | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Start the dev server                  |
| `npm run build`   | Type-check, then build for production |
| `npm run preview` | Serve the production build locally    |
| `npm run lint`    | Lint with ESLint                      |

## Project structure

```text
.
├── README.md
├── public/                  # Favicon, logo, app icons, web manifest
│   └── screenshots/         # Images used in this README
├── supabase/
│   └── schema.sql           # Table, trigger and row level security policies
└── src/
    ├── components/
    │   ├── brand/           # Logo and mark
    │   ├── documents/       # DocumentCard
    │   ├── editor/          # TiptapEditor, EditorToolbar, EditorStatusBar
    │   ├── layout/          # TopBar, AppHeader, Header, SaveStatusIndicator
    │   └── ui/              # Button, Icon set, Badge, Spinner, Skeleton, ConfirmDialog, StatePanel
    ├── hooks/               # useDocument, useDocumentList, useManualSave, useOfflineSync, useOnlineStatus
    ├── lib/                 # Supabase client and brand constants
    ├── pages/               # DocumentListPage, DocumentPage
    ├── services/            # documentService: all Supabase queries
    ├── styles/              # editor.css (ProseMirror content styles)
    ├── types/               # Shared TypeScript models
    ├── utils/               # Offline draft storage, relative time formatting
    ├── App.tsx              # Routes
    └── main.tsx             # Entry point
```

## Pages and routes

| Page      | Route             | What it does                                                          |
| --------- | ----------------- | --------------------------------------------------------------------- |
| Dashboard | `/`               | List, search, create, rename and delete documents                     |
| Editor    | `/documents/:id`  | Write and format a document, rename it and save it                    |

## How it works

- **JSON storage:** the editor stores Tiptap JSON instead of HTML, directly in a PostgreSQL `jsonb` column, so documents
  load back exactly as they were written.

  ```json
  {
    "type": "doc",
    "content": [
      { "type": "paragraph", "content": [{ "type": "text", "text": "Hello World!" }] }
    ]
  }
  ```

- **Manual saving:** the editor only tracks changes while you type. The Save button (or `Cmd/Ctrl + S`) compares the
  current content with the last saved version and does nothing if nothing changed.
- **Offline drafts:** each save first writes a copy to local storage, then sends it to Supabase. If the request cannot
  complete, the draft stays flagged as unsynced. It is sent again when the browser comes back online or the next time you
  open the document, and the dashboard shows an "Unsynced draft" badge until then. While offline, the Save button is
  disabled and a banner explains why.
- **Document list:** the list loads only titles and dates, not content, so it stays fast. Deleting is optimistic and
  restores the card if the server refuses.
- **Titles:** rename a document from the editor header or from its card menu.

## Database

Run [`supabase/schema.sql`](supabase/schema.sql) once in the Supabase SQL Editor. It creates:

- a `documents` table with `id`, `title`, `content` (`jsonb`), `created_at` and `updated_at`
- a trigger that keeps `updated_at` fresh on every update
- row level security policies for read, insert, update and delete

> **Note:** this version has no sign-in, so the included policies allow public read and write access to make the demo
> work. Before using it in production, add authentication and scope the policies to the signed-in user, for example with
> a `user_id` column and `auth.uid()`.

## Future improvements

- Image uploads
- Link management
- Tables
- Slash commands
- Collaborative editing
- Version history
- Markdown import and export
- Keyboard shortcut customization
- User authentication
- Real-time synchronization