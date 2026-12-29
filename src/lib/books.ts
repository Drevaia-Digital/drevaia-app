// Libros de la web: los de la tabla `books` y los que se publican desde el repositorio
// (src/content/libros-propios.json). Si un libro propio llega a la tabla, manda la tabla.
import { supabase } from '@/lib/supabase';
import { publicSlug } from '@/lib/bookTitles';
import PROPIOS from '@/content/libros-propios.json';

export type BookRow = Record<string, unknown> & { id: string; title: string; slug: string; language?: string };

const key = (slug: unknown) => publicSlug(slug).toLowerCase();

export const isOwnBook = (slug: unknown) => PROPIOS.some((p) => key(p.slug) === key(slug));

export async function fetchBooks(): Promise<{ books: BookRow[]; failed: boolean }> {
  const { data, error } = await supabase.from('books').select('*');
  const table = ((data ?? []) as BookRow[]).filter((b) => b.slug).map((b) => ({ ...b, slug: publicSlug(b.slug) }));
  const own = (PROPIOS as BookRow[]).filter((p) => !table.some((b) => key(b.slug) === key(p.slug)));
  return { books: [...own, ...table], failed: !!error };
}
