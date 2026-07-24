import { createClient } from "@supabase/supabase-js"

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    "Missing Supabase environment variables. Please set VITE_SUPABASE_URL and " +
      "VITE_SUPABASE_PUBLISHABLE_KEY in your .env file (see .env.example)."
  )
}

/**
 * Shared Supabase client for the whole app.
 * Credentials are read from Vite env vars — never hardcode keys here.
 */
export const supabase = createClient(supabaseUrl, supabasePublishableKey)
