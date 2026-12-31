// Libros de la web: los de la tabla `books` y los que se publican desde el repositorio
// (src/content/libros-propios.json, con sus ediciones en otros idiomas en `editions`: cada una es una fila). Si un libro propio llega a la tabla, manda la tabla.
import { supabase } from '@/lib/supabase';
import { publicSlug } from '@/lib/bookTitles';
import PROPIOS from '@/content/libros-propios.json';
// Correcciones de la tabla por id: enlaces de Payhip que cambiaron o edición que no existe (""). Igual en scripts/prerender/books.mjs.
import ENLACES from '@/content/enlaces.json';

export type BookRow = Record<string, unknown> & { id: string; title: string; slug: string; language?: string };

const key = (slug: unknown) => publicSlug(slug).toLowerCase();

const OWN = (PROPIOS as (BookRow & { editions?: Record<string, object> })[]).flatMap(({ editions = {}, ...b }) => [
  b as BookRow,
  ...Object.entries(editions).map(([language, e]) => ({ ...b, buy_url_es: undefined, ...e, language }) as BookRow),
]);

export const isOwnBook = (slug: unknown) => PROPIOS.some((p) => key(p.slug) === key(slug));

function withOwn(data: unknown): BookRow[] {
  const table = ((data ?? []) as BookRow[]).filter((b) => b.slug).map((b) => ({ ...b, ...(ENLACES as Record<string, object>)[b.id], slug: publicSlug(b.slug) }));
  return [...OWN.filter((p) => !table.some((b) => key(b.slug) === key(p.slug))), ...table];
}

async function live(): Promise<BookRow[] | null> {
  try {
    const { data, error } = await supabase.from('books').select('*');
    return error || !data?.length ? null : withOwn(data);
  } catch {
    return null;
  }
}

// Copia de la tabla escrita al construir la web (scripts/prerender/books.mjs). En desarrollo no existe.
let saved: Promise<BookRow[] | null> | undefined;
const copy = () => (saved ??= fetch('/libros.json')
  .then((r) => (r.ok ? r.json() : null))
  .then((d) => (Array.isArray(d) && d.length ? withOwn(d) : null))
  .catch(() => null)
  .then((d) => { if (!d) saved = undefined; return d; }));

/**
 * Entrega primero la copia de la web, sin esperar a la base de datos, y después la tabla en vivo si responde.
 * `done` es falso mientras la tabla puede traer algo más. Con `failed` no hay copia ni tabla: solo los libros del repositorio.
 */
export function watchBooks(on: (r: { books: BookRow[]; done: boolean; failed: boolean }) => void): () => void {
  let alive = true;
  let settled = false;
  const table = live();
  copy().then((books) => { if (alive && !settled && books) on({ books, done: false, failed: false }); });
  table.then(async (rows) => {
    if (rows) settled = true;
    const books = rows ?? (await copy());
    if (alive) on({ books: books ?? withOwn([]), done: true, failed: !books });
  });
  return () => { alive = false; };
}
