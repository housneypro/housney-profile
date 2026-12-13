import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MotionProvider } from '@/providers/MotionProvider'
import App from '@/App'
import { FlowSteps } from './FlowSteps'
import { CardGrid } from './CardGrid'
import { WorkNav } from './WorkNav'
import { profile } from '@/content/profile'

const wrap = (ui: React.ReactNode) => render(<MotionProvider>{ui}</MotionProvider>)

describe('FlowSteps · CardGrid · WorkNav', () => {
  it('FlowSteps — 제목과 단계 번호·이름·설명을 순서대로 렌더', () => {
    const { container } = wrap(<FlowSteps title="흐름" steps={[{ name: '가', caption: 'a' }, { name: '나', caption: 'b' }]} />)
    expect(screen.getByText('흐름')).toBeInTheDocument()
    const steps = [...container.querySelectorAll('[data-flow-step]')]
    expect(steps.map(s => s.textContent)).toEqual(['01가a', '02나b'])
    expect(container.querySelectorAll('[data-flow-arrow]')).toHaveLength(1)
  })

  it('CardGrid — 카드 수와 지표 렌더', () => {
    const { container } = wrap(<CardGrid cards={[{ id: 'x', title: '제목', body: '본문', metric: '지표' }]} variant="callout" />)
    expect(container.querySelectorAll('[data-card-grid] > [data-reveal]')).toHaveLength(1)
    expect(screen.getByText('지표')).toBeInTheDocument()
  })

  it('WorkNav — reduced-motion에서는 렌더하지 않는다', () => {
    const { container } = wrap(<WorkNav />)
    expect(container.firstChild).toBeNull()
  })

  it('히어로 바로가기·연락처 링크가 가리키는 앵커가 실제로 존재한다', () => {
    const { container } = render(<App />)
    const ids = new Set([...container.querySelectorAll('[id]')].map(el => el.id))
    for (const n of profile.hero.nodes) expect(ids.has(n.href.slice(1)), n.href).toBe(true)
    expect(container.querySelectorAll('[data-contact-links] a')).toHaveLength(profile.contact.links.length)
  })

  it('스크롤 피로 회귀 방지: 어떤 섹션도 뷰포트 배수 높이로 고정하지 않는다', () => {
    const { container } = render(<App />)
    const main = container.querySelector('main')!
    expect(main.innerHTML).not.toMatch(/h-\[\d+vh\]/)
    expect(main.querySelectorAll('.sticky')).toHaveLength(0)
  })
})
