import type { Book } from "../types/book";
import { supabase } from "../lib/supabase";

export async function fetchBooks(): Promise<Book[]> {
  if (!supabase) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to your .env file.",
    );
  }

  const { data, error } = await supabase
    .from("book")
    .select(`
      id,
      title,
      book_status,
      category,
      author_id,
      author (
        id,
        name,
        country
      )
    `)
    .order("id", { ascending: true });

  if (error) {
    throw new Error(`Could not retrieve books: ${error.message}`);
  }

  // Supabase returns the many-to-one author relationship as an object.
  // The cast keeps the app's domain type explicit; adjust if your FK relationship differs.
  return (data ?? []).map((row: any) => ({
    id: Number(row.id),
    title: String(row.title ?? "Untitled"),
    book_status: row.book_status ?? null,
    category: row.category ?? null,
    author_id: row.author_id == null ? null : Number(row.author_id),
    author: row.author
      ? {
          id: Number(row.author.id),
          name: String(row.author.name ?? "Unknown author"),
          country: row.author.country ?? null,
        }
      : null,
  })) as Book[];
}
