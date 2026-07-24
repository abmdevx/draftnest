import type { JSONContent } from "@tiptap/react"

import { supabase } from "@/lib/supabase"
import {
  EMPTY_DOCUMENT_CONTENT,
  type DocumentRow,
  type DocumentSummary,
} from "@/types/document"

const TABLE = "documents"
const SUMMARY_COLUMNS = "id, title, created_at, updated_at"

/**
 * Lists all documents, most recently updated first. Deliberately excludes
 * `content` — the list view doesn't need the full editor payload.
 */
export async function listDocuments(): Promise<DocumentSummary[]> {
  const { data, error } = await supabase
    .from(TABLE)
    .select(SUMMARY_COLUMNS)
    .order("updated_at", { ascending: false })

  if (error) {
    throw new Error(`Failed to load documents: ${error.message}`)
  }

  return data as DocumentSummary[]
}

/**
 * Fetches a single document by id, including its content.
 * Returns null if no document with that id exists.
 */
export async function getDocument(id: string): Promise<DocumentRow | null> {
  const { data, error } = await supabase
    .from(TABLE)
    .select("*")
    .eq("id", id)
    .maybeSingle()

  if (error) {
    throw new Error(`Failed to load document: ${error.message}`)
  }

  return data as DocumentRow | null
}

/**
 * Creates a new, empty document and returns it. Supabase generates the id.
 */
export async function createDocument(
  title = "Untitled document"
): Promise<DocumentRow> {
  const { data, error } = await supabase
    .from(TABLE)
    .insert({ title, content: EMPTY_DOCUMENT_CONTENT })
    .select("*")
    .single()

  if (error) {
    throw new Error(`Failed to create document: ${error.message}`)
  }

  return data as DocumentRow
}

/**
 * Persists the editor's Tiptap JSON content for a document.
 */
export async function updateDocumentContent(
  id: string,
  content: JSONContent
): Promise<void> {
  const { error } = await supabase
    .from(TABLE)
    .update({ content })
    .eq("id", id)

  if (error) {
    throw new Error(`Failed to save document: ${error.message}`)
  }
}

/**
 * Renames a document.
 */
export async function updateDocumentTitle(
  id: string,
  title: string
): Promise<void> {
  const { error } = await supabase
    .from(TABLE)
    .update({ title })
    .eq("id", id)

  if (error) {
    throw new Error(`Failed to rename document: ${error.message}`)
  }
}

/**
 * Permanently deletes a document.
 *
 * Supabase/Postgres RLS quirk: if a DELETE policy is missing or doesn't
 * match, the delete matches 0 rows but the request itself still "succeeds"
 * with no error — so we explicitly select the deleted row back and treat
 * an empty result as a failure (most likely a missing RLS delete policy).
 */
export async function deleteDocument(id: string): Promise<void> {
  const { data, error } = await supabase
    .from(TABLE)
    .delete()
    .eq("id", id)
    .select("id")

  if (error) {
    throw new Error(`Failed to delete document: ${error.message}`)
  }

  if (!data || data.length === 0) {
    throw new Error(
      "Failed to delete document: no rows were deleted. This usually means " +
        "your Supabase table is missing a DELETE row-level-security policy " +
        "(see supabase/schema.sql)."
    )
  }
}
