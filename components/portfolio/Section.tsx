import type { ReactNode } from 'react';

export default function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-6xl scroll-mt-28 px-4 py-16 md:scroll-mt-20">
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight">
        {title}
      </h2>
      {intro ? <p className="mt-3 max-w-3xl text-console-muted">{intro}</p> : null}
      <div className="mt-10">{children}</div>
    </section>
  );
}
