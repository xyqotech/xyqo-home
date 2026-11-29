import type { PipelineStep } from '@/content/types';

export default function Pipeline({ steps }: { steps: PipelineStep[] }) {
  return (
    <ol className="mt-4 flex flex-wrap items-center gap-2 font-code text-sm">
      {steps.map((step, index) => (
        <li key={`${index}-${step.label}`} className="flex items-center gap-2">
          <span className="rounded-md border border-console-line bg-console-surface px-3 py-2">
            <span className="block text-console-text">{step.label}</span>
            {step.detail ? <span className="block text-xs text-console-muted">{step.detail}</span> : null}
          </span>
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="text-console-accent">
              →
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
