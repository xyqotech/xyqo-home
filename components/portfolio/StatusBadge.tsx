import type { Tone } from '@/content/types';

const styles: Record<Tone, string> = {
  pass: 'bg-emerald-950 text-console-pass',
  info: 'bg-sky-950 text-sky-200',
  warn: 'bg-amber-950 text-console-warn',
};

export default function StatusBadge({ label, tone }: { label: string; tone: Tone }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded px-2 py-1 font-code text-xs ${styles[tone]}`}>
      <span aria-hidden="true">●</span>
      {label}
    </span>
  );
}
