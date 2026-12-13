import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '@/providers/MotionProvider'
import { profile } from '@/content/profile'

type Evidence = typeof profile.work.fields.llm.evidence
const fmt = (n: number) => n.toLocaleString('ko-KR', { maximumFractionDigits: 2 })

/**
 * 채택 근거 그래프 — 후보를 같은 표본으로 잰 값을 막대로 나란히 놓고 채택한 행을 강조한다.
 * 막대는 0에서 시작한다(차이를 부풀리지 않는다). 탭을 바꾸거나 화면에 들어오면 막대가 자란다.
 */
export function LlmEvidence({ data }: { data: Evidence }) {
  const reduced = useReducedMotion()
  const root = useRef<HTMLDivElement>(null)
  const [tabId, setTabId] = useState<string>(data.tabs[0].id)
  const [seen, setSeen] = useState(reduced)
  const tab = data.tabs.find(t => t.id === tabId) ?? data.tabs[0]

  useEffect(() => {
    const el = root.current
    if (seen || !el) return
    if (typeof IntersectionObserver === 'undefined') {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [seen])

  return (
    <div ref={root} data-llm-evidence className="border-t-2 border-mesh-text pt-6">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div>
          <h3 className="font-display text-xl text-mesh-text">{data.title}</h3>
          <p className="mt-1 text-sm text-mesh-copy">{data.lead}</p>
        </div>
        <div role="tablist" aria-label="비교 항목" className="glass-border flex rounded-full p-1">
          {data.tabs.map(t => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={t.id === tab.id}
              onClick={() => setTabId(t.id)}
              className={`rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                t.id === tab.id ? 'bg-mesh-text text-mesh-bg' : 'text-mesh-copy hover:text-mesh-text'
              }`}
            >
              {t.tab}
            </button>
          ))}
        </div>
      </div>

      <div key={tab.id} role="tabpanel" className="mt-5">
        <div className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-medium text-mesh-text">{tab.title}</span>
          <span className="mono-label">{tab.sample}</span>
        </div>

        {tab.kind === 'bars' ? (
          <div data-evidence-bars className="flex flex-col">
            <div
              className="hidden gap-x-5 pb-2 md:grid"
              style={{ gridTemplateColumns: `11rem repeat(${tab.metrics.length}, minmax(0, 1fr))` }}
              aria-hidden="true"
            >
              <span />
              {tab.metrics.map(m => (
                <span key={m.label} className="mono-label">
                  {m.label} {m.better === 'high' ? '↑' : '↓'}
                </span>
              ))}
            </div>
            {tab.rows.map(row => (
              <div
                key={row.label}
                data-evidence-row
                data-adopted={row.adopted}
                className={`evidence-row grid grid-cols-2 gap-x-5 gap-y-2 border-t border-mesh-line py-2.5 ${
                  row.adopted ? 'text-mesh-text' : 'text-mesh-copy'
                }`}
                style={{ '--ev-cols': `11rem repeat(${tab.metrics.length}, minmax(0, 1fr))` } as React.CSSProperties}
              >
                <div className="col-span-2 flex items-center gap-2 text-sm md:col-span-1">
                  <span className={row.adopted ? 'font-semibold' : ''}>{row.label}</span>
                  {row.adopted && (
                    <span className="rounded-full bg-mesh-text px-2 py-0.5 text-[0.65rem] text-mesh-bg">
                      {data.adoptedLabel}
                    </span>
                  )}
                </div>
                {tab.metrics.map((m, i) => {
                  const v = row.values[i]
                  return (
                    <div key={m.label} className="min-w-0">
                      <span className="mono-label md:hidden">
                        {m.label} {m.better === 'high' ? '↑' : '↓'}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-black/8">
                          {v != null && (
                            <i
                              data-evidence-bar
                              className={`block h-full origin-left rounded-full transition-transform duration-700 ease-out ${
                                row.adopted ? 'bg-mesh-text' : 'bg-mesh-steel/60'
                              }`}
                              style={{ width: `${(v / m.max) * 100}%`, transform: seen ? 'none' : 'scaleX(0)' }}
                            />
                          )}
                        </span>
                        <span className={`w-16 shrink-0 text-right font-mono text-xs ${row.adopted ? 'font-bold' : ''}`}>
                          {v == null ? data.unmeasured : `${fmt(v)}${m.unit}`}
                        </span>
                      </div>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        ) : (
          <ul data-evidence-table className="flex flex-col">
            {tab.rows.map(row => (
              <li
                key={row.label}
                data-evidence-row
                data-adopted={row.adopted}
                className={`flex flex-col gap-x-5 gap-y-0.5 border-t border-mesh-line py-2.5 text-sm md:flex-row md:items-center ${
                  row.adopted ? 'text-mesh-text' : 'text-mesh-copy'
                }`}
              >
                <span className="flex items-center gap-2 md:w-60 md:shrink-0">
                  <span className={row.adopted ? 'font-semibold' : ''}>{row.label}</span>
                  {row.adopted && (
                    <span className="rounded-full bg-mesh-text px-2 py-0.5 text-[0.65rem] text-mesh-bg">
                      {data.adoptedLabel}
                    </span>
                  )}
                </span>
                <span>{row.note}</span>
              </li>
            ))}
          </ul>
        )}

        <p data-evidence-verdict className="mt-3 border-t border-mesh-line-strong pt-3 text-sm text-mesh-text">
          {tab.verdict}
        </p>
      </div>
      <p className="mt-2 text-[0.7rem] text-mesh-muted">{data.source}</p>
    </div>
  )
}
