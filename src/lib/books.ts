// Libros de la web: los de la tabla `books` y los que se publican desde el repositorio
// (src/content/libros-propios.json, con sus ediciones en otros idiomas en `editions`: cada una es una fila). Si un libro propio llega a la tabla, manda la tabla.
import { supabase } from '@/lib/supabase';
import { publicSlug } from '@/lib/bookTitles';
import PROPIOS from '@/content/libros-propios.json';

export type BookRow = Record<string, unknown> & { id: string; title: string; slug: string; language?: string };

const key = (slug: unknown) => publicSlug(slug).toLowerCase();

const OWN = (PROPIOS as (BookRow & { editions?: Record<string, object> })[]).flatMap(({ editions = {}, ...b }) => [
  b as BookRow,
  ...Object.entries(editions).map(([language, e]) => ({ ...b, buy_url_es: undefined, ...e, language }) as BookRow),
]);

export const isOwnBook = (slug: unknown) => PROPIOS.some((p) => key(p.slug) === key(slug));

export async function fetchBooks(): Promise<{ books: BookRow[]; failed: boolean }> {
  const { data, error } = await supabase.from('books').select('*');
  const table = ((data ?? []) as BookRow[]).filter((b) => b.slug).map((b) => ({ ...b, slug: publicSlug(b.slug) }));
  const own = OWN.filter((p) => !table.some((b) => key(b.slug) === key(p.slug)));
  return { books: [...own, ...table], failed: !!error };
}
