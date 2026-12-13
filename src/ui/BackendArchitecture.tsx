import { profile } from '@/content/profile'

/** 서버 사이 화살표. both면 양쪽 머리(Application ⇄ Worker). */
function TierArrow({ both = false }: { both?: boolean }) {
  return (
    <svg
      data-tier-arrow
      aria-hidden="true"
      viewBox="0 0 48 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="absolute right-4 top-9 hidden h-3 w-12 text-mesh-text lg:block"
    >
      <path d={`M1 6H47M41 1L47 6L41 11${both ? 'M7 1L1 6L7 11' : ''}`} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** 3-서버 경계(Gateway → Application ⇄ Worker)를 상자 없이 요청 경로로 놓는다.
    이벤트 버스는 Application과 Worker 아래를 잇는 점선, 공통 파운데이션은 전체를 받치는 검은 바닥이다. */
export function BackendArchitecture() {
  const b = profile.work.fields.backend

  return (
    <div>
      <span className="mono-label">{b.archTitle}</span>

      <div className="mt-5 grid gap-y-8 lg:grid-cols-3">
        {b.tiers.map((tier, i) => (
          <div key={tier.id} data-tier tabIndex={0} className="peek-host relative lg:pr-20">
            <span className="font-mono text-xs text-mesh-muted">{tier.note}</span>
            <div className="mt-1 font-display text-4xl font-medium tracking-tight text-mesh-text">{tier.name}</div>
            <p className="mt-3 font-mono text-xs text-mesh-text">{tier.tech}</p>
            <p className="peek mt-1 text-sm text-mesh-copy">{tier.role}</p>
            {i < b.tiers.length - 1 && <TierArrow both={i === 1} />}
          </div>
        ))}
      </div>

      {/* Application ⇄ Worker 를 잇는 이벤트 버스 */}
      <div data-bus className="mt-7 flex items-center gap-4 lg:ml-[33.333%]">
        <span aria-hidden="true" className="dash-flow w-6" />
        <span className="font-mono text-xs text-mesh-text">{b.bus}</span>
        <span aria-hidden="true" className="dash-flow flex-1" />
      </div>

      {/* 전 계층 공통 파운데이션 */}
      <div data-foundation className="mt-5 rounded-xl bg-mesh-text px-6 py-3.5 text-sm text-white">
        {b.foundation}
      </div>

      <p className="mono-label mt-3 text-mesh-muted">{b.archMetric}</p>
    </div>
  )
}
