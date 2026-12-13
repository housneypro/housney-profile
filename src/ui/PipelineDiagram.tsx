import { useRef } from 'react'
import { useReducedMotion } from '@/providers/MotionProvider'
import { useScrubSpine } from '@/motion/useScrubSpine'
import { profile, type Lane, type PipelinePackage } from '@/content/profile'

export const LANE_COLOR: Record<Lane, string> = {
  conductor: '#18181b',
  main: '#3f3f46',
  hr: '#71717a',
  support: '#a1a1aa',
}

/** 본선 단계: 상자 없이 단계 번호 · 이름 · 역할을 한 줄로 놓은 실행표의 행 */
function StepRow({ pkg }: { pkg: PipelinePackage }) {
  return (
    <div
      data-pipe-node
      data-lane={pkg.lane}
      tabIndex={0}
      className="peek-host grid grid-cols-[3.25rem_1fr] items-baseline gap-x-4 border-b border-mesh-line py-3"
      aria-label={`${pkg.name} — ${pkg.role}`}
    >
      <span className="font-display text-3xl font-medium leading-none tracking-tight text-mesh-text">
        {String(pkg.step).padStart(2, '0')}
      </span>
      <div className="lg:flex lg:items-baseline lg:justify-between lg:gap-4">
        <span data-pipe-name className="text-lg font-medium text-mesh-text">{pkg.name}</span>
        <p className="peek mt-0.5 text-xs text-mesh-copy lg:mt-0 lg:text-right">{pkg.role}</p>
      </div>
    </div>
  )
}

/** 곁가지(HR 선행·지원): 레인 색 세로줄에 붙은 글 */
function SideItem({ pkg }: { pkg: PipelinePackage }) {
  return (
    <div
      data-pipe-node
      data-lane={pkg.lane}
      tabIndex={0}
      className="peek-host py-1 pl-4"
      style={{ borderLeft: `2px solid ${LANE_COLOR[pkg.lane]}` }}
      aria-label={`${pkg.name} — ${pkg.role}`}
    >
      <span data-pipe-name className="font-medium text-mesh-text">{pkg.name}</span>
      <p className="peek mt-0.5 text-xs text-mesh-copy">{pkg.role}</p>
    </div>
  )
}

export function PipelineDiagram() {
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const pulseRef = useRef<HTMLDivElement>(null)
  const pkgs = profile.work.fields.database.packages
  const conductor = pkgs.find(p => p.lane === 'conductor')!
  const mains = pkgs.filter(p => p.lane === 'main').sort((a, b) => a.step! - b.step!)
  const hrs = pkgs.filter(p => p.lane === 'hr')
  const supports = pkgs.filter(p => p.lane === 'support')

  useScrubSpine(root, {
    spineSelector: '[data-spine]',
    pulseRef,
    onProgress: p => {
      const nodes = root.current?.querySelectorAll<HTMLElement>('[data-lane="main"] [data-pipe-node], [data-lane-col="out"]')
      if (!nodes) return
      nodes.forEach((n, i) => {
        const threshold = (i + 0.5) / nodes.length
        n.classList.toggle('pipe-active', p >= threshold)
      })
    },
  })

  return (
    <div ref={root} className="relative">
      {/* 지휘: 전체를 덮는 검은 띠 하나 */}
      <div data-lane="conductor">
        <div
          data-pipe-node
          data-lane="conductor"
          className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 rounded-xl bg-mesh-text px-6 py-3.5 text-white"
          aria-label={`${conductor.name} — ${conductor.role}`}
        >
          <span data-pipe-name className="font-display text-xl font-medium">{conductor.name}</span>
          <span className="text-sm text-white/70">{conductor.role}</span>
        </div>
      </div>

      <div className="mt-8 grid gap-x-12 gap-y-8 lg:grid-cols-[1fr_minmax(0,540px)_1fr]">
        {/* HR 선행 레인 */}
        <div className="flex flex-col gap-4" data-lane="hr">
          <span className="mono-label" style={{ color: LANE_COLOR.hr }}>{profile.work.fields.database.laneLabels.hr}</span>
          {hrs.map(p => <SideItem key={p.id} pkg={p} />)}
        </div>

        {/* 본선 스파인 */}
        <div className="relative flex flex-col" data-lane="main">
          <span className="mono-label" style={{ color: LANE_COLOR.main }}>{profile.work.fields.database.laneLabels.main}</span>
          {!reduced && (
            <div className="pointer-events-none absolute -left-4 top-8 bottom-8 w-px bg-mesh-line" aria-hidden="true">
              <div data-spine className="h-full w-full bg-mesh-accent" />
              <div ref={pulseRef} className="absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-mesh-accent shadow-[0_0_16px_rgba(0,0,0,0.35)]" />
            </div>
          )}
          {mains.map(p => <StepRow key={p.id} pkg={p} />)}
          <div data-lane-col="out" className="border-t-2 border-mesh-text pt-3">
            <span className="font-display text-lg font-medium text-mesh-text">{profile.work.fields.database.output}</span>
          </div>
        </div>

        {/* 지원 레인 */}
        <div className="flex flex-col gap-4" data-lane="support">
          <span className="mono-label" style={{ color: LANE_COLOR.support }}>{profile.work.fields.database.laneLabels.support}</span>
          {supports.map(p => <SideItem key={p.id} pkg={p} />)}
        </div>
      </div>
    </div>
  )
}
