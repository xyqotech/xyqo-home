import type { CodeExcerpt as Excerpt } from '@/content/types';

/** Extrait d'un vrai fichier de test : nom du fichier, code tel quel, légende. */
export default function CodeExcerpt({ excerpt }: { excerpt: Excerpt }) {
  return (
    <figure data-excerpt="" className="mt-4 overflow-hidden rounded-lg border border-console-line bg-black/40">
      <div className="border-b border-console-line px-4 py-2 font-code text-xs text-console-muted">{excerpt.file}</div>
      {/* tabIndex : une zone qui défile doit être atteignable au clavier (règle axe scrollable-region-focusable). */}
      <pre tabIndex={0} className="overflow-x-auto p-4 font-code text-xs leading-relaxed text-console-text md:text-sm">
        <code>{excerpt.code}</code>
      </pre>
      <figcaption className="border-t border-console-line px-4 py-2 text-xs text-console-muted">
        {excerpt.caption}
      </figcaption>
    </figure>
  );
}
