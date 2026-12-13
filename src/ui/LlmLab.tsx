import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/providers/MotionProvider'
import type { LabMode } from '@/content/profile'
import { FlowArrow } from '@/ui/FlowArrow'

const STEP_MS = 3200

/**
 * LLM 분야의 움직이는 도식 — '구성'(약관 PDF→답변)과 '학습'(LoRA 실험 한 회차)을 오간다.
 * 화면에 보이는 동안 단계가 저절로 넘어가고, 단계를 누르면 멈추고 그 단계를 보여 준다.
 * reduced-motion에서는 저절로 넘어가지 않는다(누르면 바뀐다).
 */
export function LlmLab({ modes, hint }: { modes: readonly LabMode[]; hint: string }) {
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [modeId, setModeId] = useState(modes[0].id)
  const [active, setActive] = useState(0)
  const [playing, setPlaying] = useState(!reduced)
  const [inView, setInView] = useState(false)
  const mode = modes.find(m => m.id === modeId) ?? modes[0]
  const steps = mode.steps
  const running = playing && inView && !reduced

  useEffect(() => {
    const el = root.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!running) return
    const t = setTimeout(() => setActive(i => (i + 1) % steps.length), STEP_MS)
    return () => clearTimeout(t)
  }, [running, active, steps.length])

  const pickMode = (id: string) => {
    setModeId(id)
    setActive(0)
  }
  const pickStep = (i: number) => {
    setActive(i)
    setPlaying(false)
  }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    pickStep((active + (e.key === 'ArrowRight' ? 1 : steps.length - 1)) % steps.length)
  }
  const cur = steps[active]

  return (
    <div ref={root} data-llm-lab data-playing={running}>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <div role="tablist" aria-label="도식 보기" className="glass-border flex rounded-full p-1">
          {modes.map(m => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={m.id === mode.id}
              onClick={() => pickMode(m.id)}
              className={`rounded-full px-4 py-1.5 text-sm transition-colors ${
                m.id === mode.id ? 'bg-mesh-text text-mesh-bg' : 'text-mesh-copy hover:text-mesh-text'
              }`}
            >
              {m.tab}
            </button>
          ))}
        </div>
        <span className="mono-label">{mode.title}</span>
        {!reduced && (
          <button
            type="button"
            onClick={() => setPlaying(p => !p)}
            aria-label={playing ? '자동 진행 멈춤' : '자동 진행 시작'}
            className="glass-border ml-auto flex items-center gap-2 rounded-full px-3 py-1.5 text-xs text-mesh-copy transition-colors hover:text-mesh-text"
          >
            <span aria-hidden="true" className="font-mono">{playing ? '❚❚' : '▶'}</span>
            {playing ? '멈춤' : '재생'}
          </button>
        )}
      </div>

      <ol
        data-lab-track
        onKeyDown={onKey}
        className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-flow-col lg:gap-x-5 lg:auto-cols-fr lg:grid-cols-none"
      >
        {steps.map((s, i) => {
          const on = i === active
          const done = i < active
          return (
            <li key={s.name} className="relative">
              <button
                type="button"
                data-flow-step
                aria-current={on ? 'step' : undefined}
                onClick={() => pickStep(i)}
                className={`relative h-full w-full overflow-hidden rounded-2xl border px-3 py-3 text-left transition-all duration-500 ${
                  on
                    ? 'border-mesh-text bg-mesh-text text-mesh-bg shadow-lg'
                    : done
                      ? 'border-mesh-line-strong bg-white/60 text-mesh-text'
                      : 'border-mesh-line bg-white/30 text-mesh-text hover:border-mesh-line-strong'
                }`}
              >
                <span className={`font-mono text-[0.62rem] tracking-widest ${on ? 'opacity-70' : 'text-mesh-muted'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="mt-0.5 block text-sm font-medium leading-snug">{s.name}</span>
                <span className={`mt-0.5 block text-[0.7rem] leading-snug ${on ? 'opacity-75' : 'text-mesh-copy'}`}>
                  {s.caption}
                </span>
                {on && running && (
                  <i
                    key={`${mode.id}-${i}`}
                    aria-hidden="true"
                    className="lab-fill absolute inset-x-0 bottom-0 h-0.5 bg-mesh-bg/80"
                    style={{ animationDuration: `${STEP_MS}ms` }}
                  />
                )}
              </button>
              {i < steps.length - 1 && <FlowArrow strong={done || on} />}
            </li>
          )
        })}
      </ol>

      <div aria-live="polite" className="mt-4 flex min-h-[5.5rem] flex-col gap-3 border-t border-mesh-line pt-4 md:flex-row md:items-start md:justify-between md:gap-8">
        <div key={`${mode.id}-${active}`} data-lab-detail className="lab-in max-w-2xl">
          <div className="font-display text-lg text-mesh-text">
            <span className="mr-2 font-mono text-xs text-mesh-muted">{String(active + 1).padStart(2, '0')}</span>
            {cur.name}
          </div>
          <p className="mt-1 text-sm leading-relaxed text-mesh-copy">{cur.detail}</p>
        </div>
        <div key={`out-${mode.id}-${active}`} className="lab-in flex shrink-0 items-center gap-2 md:pt-1">
          <span className="mono-label">나오는 것</span>
          <span data-lab-out className="glass-border rounded-full px-3 py-1 text-xs text-mesh-text">{cur.out}</span>
          {mode.loopLabel && active === steps.length - 1 && (
            <span className="mono-label text-mesh-text">↺ {mode.loopLabel}</span>
          )}
        </div>
      </div>
      {!reduced && <p className="mt-2 text-[0.7rem] text-mesh-muted">{hint}</p>}
    </div>
  )
}
