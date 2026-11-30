'use client';

import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import type { KeyboardEvent } from 'react';
import type {
  ArchitectureFlow as Flow,
  FlowBox,
  FlowLabels,
  FlowPoint,
  FlowScenarioLayout,
  FlowScenarioText,
  FlowTone,
} from '@/content/types';

const TONES: Record<FlowTone, { fill: string; stroke: string; dash?: string }> = {
  people: { fill: '#13213a', stroke: '#3a5275' },
  // Fonds opaques (l'accent à 10 % sur le fond du site) : le trajet orange, dessiné dessous, ne barre aucun texte.
  app: { fill: '#0d2636', stroke: 'rgba(34, 195, 214, 0.6)' },
  data: { fill: '#132732', stroke: 'rgba(95, 211, 181, 0.6)' },
  external: { fill: '#0b1424', stroke: '#3a5275', dash: '4 3' },
};
const EDGE = '#3a5275';
const TOKEN = { fill: '#f2b45c', alert: '#f87171', ink: '#04212b' };

const translate = ([x, y]: FlowPoint) => `translate(${x} ${y})`;

/** Où l'objet s'arrête à l'étape i : le dernier point parcouru, ou son point d'apparition. */
function restAt(scenario: FlowScenarioLayout, i: number): FlowPoint {
  for (let k = i; k > 0; k--) {
    const via = scenario.steps[k].via;
    if (via.length) return via[via.length - 1];
  }
  return scenario.birth;
}

/** Nom de l'objet, état et alerte à l'étape i : chaque étape hérite de ce que les précédentes ont posé. */
function itemAt(layout: FlowScenarioLayout, text: FlowScenarioText, i: number) {
  let state = 0;
  let token = '';
  for (let k = 0; k <= i; k++) {
    state = layout.steps[k].state ?? state;
    token = text.steps[k].token ?? token;
  }
  return { state, token, alert: Boolean(layout.steps[i].alert) };
}

/** Temps de lecture d'une étape, selon la longueur de sa phrase. */
const holdMs = (sentence: string) => Math.min(7000, 2400 + sentence.length * 24);

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const button =
  'rounded-md border border-console-line px-3 py-1.5 text-sm text-console-text transition-colors hover:border-console-accent';
const pressed = 'aria-pressed:border-console-accent aria-pressed:bg-console-accent/15 aria-pressed:text-console-accent';

/**
 * Schéma d'architecture animé : un objet nommé suit les flèches, de bloc en bloc, et change d'état.
 * La lecture démarre seule et tourne en boucle sur tous les parcours ; Pause l'arrête (WCAG 2.2.2), et rien ne
 * démarre pour qui a demandé moins d'animations. Sans JavaScript, la version texte reste lisible.
 */
export default function ArchitectureFlow({
  flow,
  labels,
  showExchanges = true,
}: {
  flow: Flow;
  labels: FlowLabels;
  /** Afficher ce qu'un bloc reçoit et envoie : utile pour une architecture, inutile pour une méthode. */
  showExchanges?: boolean;
}) {
  const { layout, text } = flow;
  const markerId = `flow-arrow-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => true,
  );
  const [position, setPosition] = useState({ sc: 0, i: 0, advanced: false });
  const [mode, setMode] = useState<'auto' | 'playing' | 'paused'>('auto');
  const [visible, setVisible] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [announce, setAnnounce] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const tokenRef = useRef<SVGGElement>(null);
  const regionRef = useRef<HTMLDivElement>(null);
  const [initialTransform] = useState(() => translate(layout.scenarios[0].birth));

  const { sc, i, advanced } = position;
  const scenario = layout.scenarios[sc];
  const scenarioText = text.scenarios[sc];
  const step = scenario.steps[i];
  const stepText = scenarioText.steps[i];
  const item = itemAt(scenario, scenarioText, i);
  const playing = !selected && (mode === 'playing' || (mode === 'auto' && !reduced));
  const hold = holdMs(stepText.text);
  const trail = advanced && i > 0 && step.via.length ? [restAt(scenario, i - 1), ...step.via] : null;

  const used = useMemo(() => new Set(scenario.steps.flatMap((s) => [s.at, ...(s.also ?? [])])), [scenario]);

  /** Ce que chaque bloc reçoit et envoie, tous parcours confondus. */
  const exchanges = useMemo(() => {
    const result = new Map<string, { receives: Set<string>; sends: Set<string> }>();
    const entry = (id: string) => {
      if (!result.has(id)) result.set(id, { receives: new Set(), sends: new Set() });
      return result.get(id)!;
    };
    layout.scenarios.forEach((s, si) => {
      s.steps.forEach((st, k) => {
        if (k === 0 || !st.via.length) return;
        const from = s.steps[k - 1].at;
        if (from === st.at) return;
        const { token } = itemAt(s, text.scenarios[si], k);
        entry(st.at).receives.add(`${token} (${labels.from} ${text.nodes[from].title})`);
        entry(from).sends.add(`${token} (${labels.to} ${text.nodes[st.at].title})`);
      });
    });
    return result;
  }, [layout.scenarios, text, labels.from, labels.to]);

  // Le déplacement de l'objet, image par image ; un saut sans animation quand on ne fait pas « suivant ».
  useEffect(() => {
    const node = tokenRef.current;
    if (!node) return;
    const target = restAt(scenario, i);
    // Sur petit écran, le schéma défile de côté : on garde l'objet en vue, sans jamais bouger la page.
    const region = regionRef.current;
    const svg = region?.querySelector('svg');
    if (region && svg && region.scrollWidth > region.clientWidth) {
      const left = (target[0] * svg.clientWidth) / 680 - region.clientWidth / 2;
      region.scrollTo({ left: Math.max(0, left), behavior: reduced ? 'auto' : 'smooth' });
    }
    if (!trail || reduced) {
      node.setAttribute('transform', translate(target));
      return;
    }
    const lengths = trail.slice(1).map((p, k) => Math.hypot(p[0] - trail[k][0], p[1] - trail[k][1]));
    const total = lengths.reduce((a, b) => a + b, 0);
    const duration = Math.min(1500, Math.max(500, total * 2.2));
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const q = Math.min(1, (now - start) / duration);
      const eased = q < 0.5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2;
      let d = eased * total;
      let k = 0;
      while (k < lengths.length - 1 && d > lengths[k]) d -= lengths[k++];
      const r = lengths[k] ? d / lengths[k] : 1;
      const [ax, ay] = trail[k];
      const [bx, by] = trail[k + 1];
      node.setAttribute('transform', translate([ax + (bx - ax) * r, ay + (by - ay) * r]));
      if (q < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // Ne rejouer que quand l'étape change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sc, i, reduced]);

  // Lecture automatique, en boucle sur tous les parcours ; suspendue hors de l'écran.
  useEffect(() => {
    if (!playing || !visible) return;
    const timer = window.setTimeout(() => {
      setPosition((p) => {
        const steps = layout.scenarios[p.sc].steps.length;
        if (p.i < steps - 1) return { sc: p.sc, i: p.i + 1, advanced: true };
        return { sc: (p.sc + 1) % layout.scenarios.length, i: 0, advanced: false };
      });
    }, hold);
    return () => window.clearTimeout(timer);
  }, [playing, visible, position, hold, layout.scenarios]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let onScreen = true;
    const update = () => setVisible(onScreen && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      update();
    });
    observer.observe(root);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  const describe = (s: number, k: number) => {
    const st = layout.scenarios[s].steps[k];
    const { token } = itemAt(layout.scenarios[s], text.scenarios[s], k);
    return `${text.scenarios[s].title}, ${labels.step} ${k + 1} ${labels.of} ${layout.scenarios[s].steps.length}. ${token} → ${text.nodes[st.at].title}${labels.colon}${text.scenarios[s].steps[k].text}`;
  };

  const goTo = (s: number, k: number, forward = false) => {
    setSelected(null);
    setPosition({ sc: s, i: k, advanced: forward });
    setAnnounce(describe(s, k));
  };
  const pause = () => setMode('paused');
  const next = () => {
    pause();
    if (i < scenario.steps.length - 1) goTo(sc, i + 1, true);
  };
  const previous = () => {
    pause();
    if (i > 0) goTo(sc, i - 1);
  };
  const togglePlay = () => {
    if (playing) return pause();
    setSelected(null);
    setMode('playing');
  };
  const chooseScenario = (s: number) => {
    setSelected(null);
    setPosition({ sc: s, i: 0, advanced: false });
    if (!playing) setAnnounce(describe(s, 0));
  };
  const selectBox = (id: string) => {
    pause();
    setSelected(id);
    setAnnounce(`${text.nodes[id].title}${labels.colon}${text.nodes[id].role}`);
  };
  const onRootKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if ((event.target as Element).closest('[data-flow-box]')) return;
    if (event.key === 'ArrowRight') next();
    if (event.key === 'ArrowLeft') previous();
  };

  const chipWidth = Math.round(item.token.length * 7 + 22);
  const node = selected ? text.nodes[selected] : null;
  const io = selected ? exchanges.get(selected) : undefined;
  const list = (values?: Set<string>) => (values && values.size ? [...values].join(', ') : labels.none);

  return (
    <div ref={rootRef} onKeyDown={onRootKey} className="mt-4">
      <div role="group" aria-label={labels.scenarios} className="flex flex-wrap gap-2">
        {text.scenarios.map((s, k) => (
          <button
            key={s.title}
            type="button"
            aria-pressed={k === sc}
            onClick={() => chooseScenario(k)}
            className={`${button} ${pressed}`}
          >
            {s.title}
          </button>
        ))}
      </div>

      <ol aria-label={labels.states} className="mt-3 flex min-h-7 flex-wrap items-center gap-1.5 text-xs">
        {scenarioText.states.map((state, k) => {
          const now = k === item.state && !selected;
          const tone = now
            ? item.alert
              ? 'border-console-fail bg-console-fail text-console-accent-ink'
              : 'border-console-warn bg-console-warn text-console-accent-ink'
            : k < item.state
              ? 'border-console-line text-console-muted'
              : 'border-dashed border-console-line text-console-muted';
          return (
            <li key={state} className="flex items-center gap-1.5" aria-current={now ? 'step' : undefined}>
              {k > 0 && (
                <span aria-hidden="true" className="text-console-muted">
                  →
                </span>
              )}
              <span className={`rounded-full border px-2.5 py-0.5 ${tone}`}>
                {k < item.state && <span aria-hidden="true">✓ </span>}
                {state}
                {now && <span className="sr-only"> ({labels.current})</span>}
              </span>
            </li>
          );
        })}
      </ol>

      <div
        ref={regionRef}
        role="region"
        aria-label={labels.region}
        tabIndex={0}
        className="mt-3 overflow-x-auto rounded-xl border border-console-line bg-console-bg/60 p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-console-accent"
      >
        <svg
          viewBox={`0 0 680 ${layout.height}`}
          role="group"
          aria-label={text.summary}
          className="block h-auto w-full min-w-[600px]"
        >
          <defs>
            <marker
              id={markerId}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M2 1L8 5L2 9" fill="none" stroke={EDGE} strokeWidth="1.5" strokeLinecap="round" />
            </marker>
          </defs>
          {layout.frame && (
            <g aria-hidden="true">
              <rect
                x={layout.frame.x}
                y={layout.frame.y}
                width={layout.frame.w}
                height={layout.frame.h}
                rx="16"
                fill="none"
                stroke={EDGE}
                strokeDasharray="4 4"
              />
              <text
                x={layout.frame.labelX}
                y={layout.frame.labelY}
                textAnchor="end"
                dominantBaseline="central"
                fontSize="12"
                fill="#9fc0d4"
              >
                {text.frame}
              </text>
            </g>
          )}
          <g aria-hidden="true" opacity="0.8">
            {layout.edges.map((edge) => (
              <path
                key={edge.d}
                d={edge.d}
                fill="none"
                stroke={EDGE}
                strokeWidth="1.2"
                strokeDasharray={edge.dashed ? '4 3' : undefined}
                markerEnd={edge.end === false ? undefined : `url(#${markerId})`}
                markerStart={edge.start ? `url(#${markerId})` : undefined}
              />
            ))}
          </g>
          {trail && (
            <polyline
              aria-hidden="true"
              points={trail.map((p) => p.join(',')).join(' ')}
              fill="none"
              stroke={TOKEN.fill}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.9"
            />
          )}
          {layout.boxes.map((box: FlowBox) => {
            const tone = TONES[box.tone];
            const t = text.nodes[box.id];
            const active = selected ? selected === box.id : step.at === box.id || (step.also ?? []).includes(box.id);
            const dim = selected ? selected !== box.id : !used.has(box.id);
            const cx = box.x + box.w / 2;
            return (
              <g
                key={box.id}
                data-flow-box={box.id}
                role="button"
                tabIndex={0}
                aria-label={`${t.title} ${t.subtitle}`}
                aria-pressed={selected === box.id}
                onClick={() => selectBox(box.id)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    selectBox(box.id);
                  }
                }}
                opacity={dim ? 0.35 : 1}
                className="cursor-pointer outline-none transition-opacity [&:focus-visible>rect]:stroke-console-accent"
              >
                <rect
                  x={box.x}
                  y={box.y}
                  width={box.w}
                  height={box.h}
                  rx="8"
                  fill={tone.fill}
                  stroke={active ? '#22c3d6' : tone.stroke}
                  strokeWidth={active ? 2.5 : 1}
                  strokeDasharray={active ? undefined : tone.dash}
                />
                <text
                  x={cx}
                  y={box.y + box.h / 2 - 9}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="14"
                  fontWeight="600"
                  fill="#e6f6fb"
                >
                  {t.title}
                </text>
                {/* Une espace entre titre et sous-titre : le texte lu égale le nom accessible (WCAG 2.5.3). */}{' '}
                <text
                  x={cx}
                  y={box.y + box.h / 2 + 10}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="12"
                  fill="#9fc0d4"
                >
                  {t.subtitle}
                </text>
              </g>
            );
          })}
          <g ref={tokenRef} transform={initialTransform} aria-hidden="true" pointerEvents="none">
            <rect
              x={-chipWidth / 2}
              y="-12"
              width={chipWidth}
              height="24"
              rx="12"
              fill={item.alert ? TOKEN.alert : TOKEN.fill}
              stroke={TOKEN.ink}
              strokeWidth="1"
            />
            <text textAnchor="middle" dominantBaseline="central" fontSize="12" fontWeight="600" fill={TOKEN.ink}>
              {item.token}
            </text>
          </g>
        </svg>
      </div>

      <div className="mt-1.5 h-0.5 overflow-hidden rounded bg-console-line" aria-hidden="true">
        {playing && visible && (
          <div
            key={`${sc}-${i}`}
            className="h-full origin-left bg-console-accent"
            style={{ animation: `flow-progress ${hold}ms linear forwards` }}
          />
        )}
      </div>

      <div className="mt-3 min-h-44 rounded-xl border border-console-line bg-console-surface p-4">
        {node ? (
          <>
            <p className="text-xs text-console-muted">{labels.block}</p>
            <p className="mt-1 font-semibold">{node.title}</p>
            <p className="mt-1 leading-relaxed">{node.role}</p>
            <dl className="mt-3 space-y-1 text-sm text-console-muted">
              {showExchanges && (
                <>
                  <div>
                    <dt className="inline font-semibold text-console-text">
                      {labels.receives}
                      {labels.colon}
                    </dt>
                    <dd className="inline">{list(io?.receives)}</dd>
                  </div>
                  <div>
                    <dt className="inline font-semibold text-console-text">
                      {labels.sends}
                      {labels.colon}
                    </dt>
                    <dd className="inline">{list(io?.sends)}</dd>
                  </div>
                </>
              )}
              <div>
                <dt className="inline font-semibold text-console-text">
                  {labels.tested}
                  {labels.colon}
                </dt>
                <dd className="inline">{node.tested}</dd>
              </div>
            </dl>
          </>
        ) : (
          <>
            <p className="text-xs text-console-muted">
              {scenarioText.title} · {labels.step} {i + 1} {labels.of} {scenario.steps.length}
            </p>
            <p className="mt-1 font-semibold">
              <span className="text-console-warn">{item.token}</span> → {text.nodes[step.at].title}
            </p>
            <p className="mt-1 leading-relaxed">{stepText.text}</p>
            <details className="mt-2 text-sm text-console-muted">
              <summary className="cursor-pointer">{labels.detail}</summary>
              <p className="mt-1">{stepText.detail}</p>
            </details>
          </>
        )}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button type="button" onClick={togglePlay} className={button}>
          {playing ? labels.pause : labels.play}
        </button>
        <button type="button" onClick={previous} className={button}>
          {labels.previous}
        </button>
        <button type="button" onClick={next} className={button}>
          {labels.next}
        </button>
        <div role="group" aria-label={labels.steps} className="ml-auto flex gap-1">
          {scenario.steps.map((_, k) => (
            <button
              key={k}
              type="button"
              aria-label={`${labels.step} ${k + 1}`}
              aria-current={k === i && !selected ? 'step' : undefined}
              onClick={() => {
                pause();
                goTo(sc, k);
              }}
              className={`${button} min-w-8 px-2 py-1 text-xs aria-[current=step]:border-console-accent aria-[current=step]:text-console-accent`}
            >
              {k + 1}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {announce}
      </p>
      <p className="mt-3 text-xs text-console-muted">{labels.note}</p>

      <details className="mt-4 text-sm">
        <summary className="cursor-pointer text-console-accent">{labels.textVersion}</summary>
        {text.scenarios.map((s, si) => (
          <div key={s.title} className="mt-4">
            <h3 className="font-semibold">{s.title}</h3>
            <ol className="mt-2 list-inside list-decimal space-y-1 text-console-muted">
              {s.steps.map((st, k) => (
                <li key={k}>
                  {itemAt(layout.scenarios[si], s, k).token} → {text.nodes[layout.scenarios[si].steps[k].at].title}
                  {labels.colon}
                  {st.text}
                </li>
              ))}
            </ol>
          </div>
        ))}
        <h3 className="mt-4 font-semibold">{labels.blocks}</h3>
        <dl className="mt-2 space-y-2 text-console-muted">
          {layout.boxes.map((box) => (
            <div key={box.id}>
              <dt className="font-semibold text-console-text">{text.nodes[box.id].title}</dt>
              <dd>
                {text.nodes[box.id].role} {labels.tested}
                {labels.colon}
                {text.nodes[box.id].tested}
              </dd>
            </div>
          ))}
        </dl>
      </details>
    </div>
  );
}
