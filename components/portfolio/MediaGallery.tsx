import Image from 'next/image';
import type { Media } from '@/content/types';

export default function MediaGallery({ media, title }: { media: Media[]; title: string }) {
  if (media.length === 0) return null;
  return (
    <section aria-label={title} className="mt-10 grid gap-6 md:grid-cols-2">
      {media.map((item) => {
        const image = (
          <Image
            src={item.src}
            alt={item.alt}
            width={item.width}
            height={item.height}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full rounded-lg border border-console-line"
          />
        );
        return (
          <figure key={item.src}>
            {item.href ? <a href={item.href}>{image}</a> : image}
            <figcaption className="mt-2 text-sm text-console-muted">{item.caption}</figcaption>
          </figure>
        );
      })}
    </section>
  );
}
