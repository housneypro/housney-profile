import type { FlowStep } from '@/content/profile'
import { FlowArrow } from '@/ui/FlowArrow'

/** 가로 단계 흐름도 — 넓은 화면은 한 줄, 좁은 화면은 2열로 접힌다. 검은 테두리가 단계 순서대로 돌며 흐름을 보여 준다. */
export function FlowSteps({ title, steps }: { title?: string; steps: readonly FlowStep[] }) {
  return (
    <div className="flex flex-col gap-3">
      {title && <span className="mono-label">{title}</span>}
      <ol
        data-flow
        className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none lg:gap-x-5"
      >
        {steps.map((s, i) => (
          <li key={s.name} data-flow-step className="glass-border relative rounded-2xl px-4 py-3.5">
            <i
              aria-hidden="true"
              className="step-lit pointer-events-none absolute -inset-px rounded-2xl border-2 border-mesh-text"
              style={{ '--lit-total': `${steps.length * 1.6}s`, '--lit-delay': `${i * 1.6}s` } as React.CSSProperties}
            />
            <span className="mono-label text-mesh-accent">{String(i + 1).padStart(2, '0')}</span>
            <div className="mt-1 font-medium text-mesh-text">{s.name}</div>
            <p className="mt-0.5 text-xs leading-relaxed text-mesh-copy">{s.caption}</p>
            {i < steps.length - 1 && <FlowArrow bordered />}
          </li>
        ))}
      </ol>
    </div>
  )
}
