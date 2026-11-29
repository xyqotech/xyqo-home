export default function Terminal({ lines, caption }: { lines: string[]; caption: string }) {
  return (
    <figure className="mt-6 overflow-hidden rounded-lg border border-console-line bg-black/40">
      <div aria-hidden="true" className="flex gap-1.5 border-b border-console-line px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-console-fail" />
        <span className="h-2.5 w-2.5 rounded-full bg-console-warn" />
        <span className="h-2.5 w-2.5 rounded-full bg-console-pass" />
      </div>
      {/* tabIndex : une zone qui défile doit être atteignable au clavier (règle axe scrollable-region-focusable). */}
      <pre tabIndex={0} className="overflow-x-auto p-4 font-code text-sm leading-relaxed text-console-text">
        <code>{lines.join('\n')}</code>
      </pre>
      <figcaption className="border-t border-console-line px-4 py-2 text-xs text-console-muted">{caption}</figcaption>
    </figure>
  );
}
