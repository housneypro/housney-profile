import { useState } from 'react'
import { useSectionReveal } from '@/motion/useSectionReveal'
import { useMeshMood } from '@/motion/useMeshMood'
import { MOOD_ARC } from '@/motion/moodArc'
import { FieldLabel } from '@/ui/FieldLabel'
import { ChipRow } from '@/ui/ChipRow'
import { CardGrid } from '@/ui/CardGrid'
import { Sentences } from '@/ui/Sentences'
import { InfraTopology } from '@/ui/InfraTopology'
import { profile } from '@/content/profile'

/** 03 · FIELD 03 — Docker Compose → K3s 전환(전후 비교) + 워크로드 플레인 + 운영 카드. */
export function FieldInfra() {
  const root = useSectionReveal<HTMLElement>()
  const f = profile.work.fields.infra
  const [mode, setMode] = useState<'before' | 'after'>('after')
  useMeshMood(root, MOOD_ARC.infra)

  return (
    <section ref={root} id="infra" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:px-10">
      <FieldLabel num={f.num} name={f.name} title={f.title} />
      <p data-reveal className="mb-8 max-w-3xl text-lg text-mesh-copy">
        <Sentences text={f.narrative} />
      </p>

      {/* 전환: 이름을 고르면 요청 경로 그림과 요점이 바뀐다 */}
      <div data-reveal className="grid items-center gap-x-12 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div>
          <div className="flex flex-wrap items-end gap-x-5 gap-y-2">
            {(['before', 'after'] as const).map((k, i) => {
              const side = f.shift[k]
              const on = k === mode
              return (
                <div key={k} className="flex items-end gap-5">
                  {i === 1 && (
                    <svg aria-hidden="true" viewBox="0 0 40 12" fill="none" stroke="currentColor" strokeWidth="1.5" className="mb-3 h-3 w-10 text-mesh-text">
                      <path d="M0 6H39M33 1L39 6L33 11" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  <button
                    type="button"
                    data-infra-shift={k}
                    aria-pressed={on}
                    onMouseEnter={() => setMode(k)}
                    onFocus={() => setMode(k)}
                    onClick={() => setMode(k)}
                    className="text-left"
                  >
                    <span className={`block font-mono text-xs ${on ? 'text-mesh-text' : 'text-mesh-muted'}`}>{side.label}</span>
                    <span
                      className={`block font-display font-medium tracking-tight transition-all duration-300 ${
                        on ? 'text-5xl text-mesh-text md:text-6xl' : 'text-2xl text-mesh-muted md:text-3xl'
                      }`}
                    >
                      {side.name}
                    </span>
                  </button>
                </div>
              )
            })}
          </div>
          <ul key={mode} data-infra-points aria-live="polite" className="lab-in mt-6 flex min-h-[5.5rem] flex-col gap-1.5">
            {f.shift[mode].points.map(pt => (
              <li key={pt} className="text-sm leading-relaxed text-mesh-copy">
                {pt}
              </li>
            ))}
          </ul>
        </div>
        <InfraTopology mode={mode} />
      </div>

      {/* 워크로드: 테두리 하나를 칸으로 나눈 띠 */}
      <div data-reveal className="mt-10 grid overflow-hidden rounded-2xl border border-mesh-text sm:grid-cols-2 lg:grid-cols-4">
        {f.planes.map(p => (
          <div
            key={p.name}
            data-infra-plane
            className="border-b border-mesh-line px-5 py-3.5 last:border-b-0 lg:border-b-0 lg:border-l lg:first:border-l-0"
          >
            <div className="font-medium text-mesh-text">{p.name}</div>
            <div className="mt-0.5 font-mono text-xs text-mesh-muted">{p.role}</div>
          </div>
        ))}
      </div>

      <div className="mt-12">
        <CardGrid cards={f.cards} variant="nodes" />
      </div>

      <ChipRow chips={f.chips} />
    </section>
  )
}
