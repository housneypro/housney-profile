import { useState } from 'react'
import type { BentoCard } from '@/content/profile'

/**
 * 분야별 항목 고르기. 화면에는 항목 이름만 두고, 설명은 마우스를 올리거나 누른 항목 하나만
 * 정해진 자리에 보여 준다(설명 자리는 미리 잡아 두어 화면이 밀리지 않는다).
 * - ledger  (LLM)      실험 원장: 가는 줄 목록 + 옆 설명
 * - console (AX)       검은 터미널: 명령 목록 + 출력
 * - nodes   (Infra)    한 줄(버스)에 매달린 노드 + 아래 설명
 * - callout (Frontend) 도식 옆 주석
 * 모든 형태가 [data-card-grid] > [data-reveal] 구조를 지킨다.
 */
export type CardVariant = 'ledger' | 'console' | 'nodes' | 'callout'

export function CardGrid({ cards, variant = 'ledger' }: { cards: readonly BentoCard[]; variant?: CardVariant }) {
  const [active, setActive] = useState(0)
  const cur = cards[Math.min(active, cards.length - 1)]
  const pick = (i: number) => ({
    type: 'button' as const,
    'data-reveal': true,
    'data-card-item': true,
    'aria-pressed': i === active,
    onMouseEnter: () => setActive(i),
    onFocus: () => setActive(i),
    onClick: () => setActive(i),
  })

  if (variant === 'console') {
    return (
      <div className="overflow-hidden rounded-3xl bg-mesh-text text-white shadow-[0_24px_60px_rgba(0,0,0,0.18)] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div data-card-grid data-variant="console" className="flex flex-col py-4">
          {cards.map((card, i) => {
            const on = i === active
            return (
              <button
                key={card.id}
                {...pick(i)}
                className={`flex items-baseline gap-3 px-6 py-2.5 text-left transition-colors ${
                  on ? 'bg-white/10 text-white' : 'text-white/50 hover:text-white'
                }`}
              >
                <span aria-hidden="true" className={`font-mono text-xs ${on ? 'text-white' : 'text-white/25'}`}>
                  &gt;
                </span>
                <span className="font-display text-lg font-medium">{card.title}</span>
                {card.metric && (
                  <span className="ml-auto hidden shrink-0 font-mono text-[0.7rem] text-white/40 sm:inline">{card.metric}</span>
                )}
              </button>
            )
          })}
        </div>
        <div
          data-card-detail
          aria-live="polite"
          className="min-h-[11rem] border-t border-white/15 px-7 py-7 lg:border-l lg:border-t-0"
        >
          <p key={cur.id} className="lab-in text-lg leading-relaxed text-white/85">
            {cur.body}
            <i aria-hidden="true" className="caret ml-1 inline-block h-[1.05em] w-2 translate-y-[0.18em] bg-white/80" />
          </p>
        </div>
      </div>
    )
  }

  if (variant === 'nodes') {
    return (
      <div>
        <div data-card-grid data-variant="nodes" className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-0">
          {cards.map((card, i) => {
            const on = i === active
            return (
              <button key={card.id} {...pick(i)} className="group relative border-t border-mesh-text pt-6 text-left lg:pr-8">
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 h-3 w-3 -translate-y-1/2 rounded-full border border-mesh-text transition-all duration-300 ${
                    on ? 'scale-125 bg-mesh-text' : 'bg-mesh-bg group-hover:bg-mesh-text'
                  }`}
                />
                {card.metric && <span className="block font-mono text-xs text-mesh-muted">{card.metric}</span>}
                <span
                  className={`mt-1.5 block font-display text-lg font-medium transition-colors ${
                    on ? 'text-mesh-text' : 'text-mesh-muted'
                  }`}
                >
                  {card.title}
                </span>
              </button>
            )
          })}
        </div>
        <div data-card-detail aria-live="polite" className="mt-6 min-h-[5rem]">
          <p key={cur.id} className="lab-in max-w-3xl text-lg leading-relaxed text-mesh-text">
            {cur.body}
          </p>
        </div>
      </div>
    )
  }

  if (variant === 'callout') {
    return (
      <div>
        <div data-card-grid data-variant="callout" className="flex flex-col gap-5">
          {cards.map((card, i) => {
            const on = i === active
            return (
              <button
                key={card.id}
                {...pick(i)}
                className={`border-l-2 pl-6 text-left transition-colors ${on ? 'border-mesh-text' : 'border-mesh-line'}`}
              >
                <span className={`block font-display text-2xl font-medium ${on ? 'text-mesh-text' : 'text-mesh-muted'}`}>
                  {card.title}
                </span>
                {card.metric && <span className="mt-1.5 block font-mono text-xs text-mesh-muted">{card.metric}</span>}
              </button>
            )
          })}
        </div>
        <div data-card-detail aria-live="polite" className="mt-7 min-h-[6rem] pl-6">
          <p key={cur.id} className="lab-in leading-relaxed text-mesh-copy">
            {cur.body}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-x-14 gap-y-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <div data-card-grid data-variant="ledger" className="flex flex-col border-b border-mesh-line">
        {cards.map((card, i) => {
          const on = i === active
          return (
            <button
              key={card.id}
              {...pick(i)}
              className={`relative flex items-baseline justify-between gap-4 border-t border-mesh-line py-3 pl-4 text-left transition-colors ${
                on ? 'text-mesh-text' : 'text-mesh-muted hover:text-mesh-text'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-2 left-0 w-0.5 origin-top bg-mesh-text transition-transform duration-300 ${
                  on ? 'scale-y-100' : 'scale-y-0'
                }`}
              />
              <span className="font-display text-lg font-medium">{card.title}</span>
              {card.metric && <span className="shrink-0 font-mono text-xs text-mesh-muted">{card.metric}</span>}
            </button>
          )
        })}
      </div>
      <div data-card-detail aria-live="polite" className="min-h-[8rem] border-t-2 border-mesh-text pt-5">
        <p key={cur.id} className="lab-in text-lg leading-relaxed text-mesh-text">
          {cur.body}
        </p>
      </div>
    </div>
  )
}
