import 'server-only';
import { remark } from 'remark';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeHighlight from 'rehype-highlight';
import rehypeStringify from 'rehype-stringify';

/**
 * Converte Markdown in HTML: remark (con GFM: tabelle, liste di attività...) e rehype,
 * con evidenziazione della sintassi dei blocchi di codice.
 * L'HTML grezzo presente nel Markdown (commenti compresi) viene scartato.
 *
 * @param markdown - Corpo Markdown, senza front-matter.
 * @returns L'HTML risultante.
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  const processed = await remark()
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeHighlight)
    .use(rehypeStringify)
    .process(markdown);
  return processed.toString();
}
