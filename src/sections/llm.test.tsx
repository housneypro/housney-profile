import { describe, it, expect } from 'vitest'
import { render, screen, within, fireEvent } from '@testing-library/react'
import { MotionProvider } from '@/providers/MotionProvider'
import { FieldLLM } from './FieldLLM'
import { profile } from '@/content/profile'

describe('FieldLLM (FIELD 01)', () => {
  const setup = () =>
    render(
      <MotionProvider>
        <FieldLLM />
      </MotionProvider>,
    )

  it('카드 6장·클로징·칩 렌더, 섹션 id llm, 첫 번째 분야', () => {
    const { container } = setup()
    const f = profile.work.fields.llm
    expect(container.querySelector('#llm')).toBeTruthy()
    expect(profile.work.fieldOrder[0]).toBe('llm')
    expect(f.num).toBe('01')
    expect(screen.getByRole('heading', { name: f.title })).toBeInTheDocument()
    for (const c of f.cards) expect(screen.getByText(c.title)).toBeInTheDocument()
    expect(container.querySelectorAll('[data-card-grid] > [data-reveal]')).toHaveLength(6)
    expect(container.textContent).toContain(f.closing)
    const chipRow = container.querySelector('[data-chip-row]') as HTMLElement
    for (const chip of f.chips) expect(within(chipRow).getByText(chip)).toBeInTheDocument()
  })

  it('도식: 구성 7단계 → 단계를 누르면 설명이 바뀌고, 학습 탭은 6단계와 다음 회차 고리', () => {
    const { container } = setup()
    const [pipeline, training] = profile.work.fields.llm.lab.modes
    const lab = container.querySelector('[data-llm-lab]') as HTMLElement
    // reduced-motion(테스트 환경)에서는 저절로 넘어가지 않는다
    expect(lab.getAttribute('data-playing')).toBe('false')
    expect(within(lab).getAllByRole('tab')).toHaveLength(2)
    let steps = [...lab.querySelectorAll('[data-flow-step]')]
    expect(steps).toHaveLength(7)
    expect(lab.querySelector('[data-lab-detail]')!.textContent).toContain(pipeline.steps[0].detail)
    fireEvent.click(steps[6])
    expect(lab.querySelector('[data-lab-detail]')!.textContent).toContain(pipeline.steps[6].detail)
    expect(lab.querySelector('[data-lab-out]')!.textContent).toBe(pipeline.steps[6].out)
    expect(steps[6].getAttribute('aria-current')).toBe('step')

    fireEvent.click(within(lab).getByRole('tab', { name: training.tab }))
    steps = [...lab.querySelectorAll('[data-flow-step]')]
    expect(steps).toHaveLength(6)
    expect(lab.querySelector('[data-lab-detail]')!.textContent).toContain(training.steps[0].detail)
    expect(lab.textContent).not.toContain(training.loopLabel)
    fireEvent.click(steps[5])
    expect(lab.textContent).toContain(training.loopLabel)
    expect(JSON.stringify(training)).toContain('블라인드')
  })

  it('채택 근거: 탭 3개, 막대는 0 기준 비율, 채택 행은 탭마다 하나, 미측정은 막대 없이 표기', () => {
    const { container } = setup()
    const ev = profile.work.fields.llm.evidence
    const box = container.querySelector('[data-llm-evidence]') as HTMLElement
    expect(within(box).getAllByRole('tab')).toHaveLength(3)
    for (const t of ev.tabs) expect(t.rows.filter(r => r.adopted)).toHaveLength(1)
    // 답변 모델: 4행 × 4지표
    expect(box.querySelectorAll('[data-evidence-row]')).toHaveLength(4)
    const bars = [...box.querySelectorAll<HTMLElement>('[data-evidence-bar]')]
    expect(bars).toHaveLength(16)
    expect(bars[0].style.width).toBe('86.7%')
    expect(box.querySelector('[data-adopted="true"]')!.textContent).toContain('91.5%')
    expect(box.textContent).toContain(ev.tabs[0].verdict)
    // 문맥 크기: 6행, 미측정 1칸
    fireEvent.click(within(box).getByRole('tab', { name: ev.tabs[1].tab }))
    expect(box.querySelectorAll('[data-evidence-row]')).toHaveLength(6)
    expect(box.querySelectorAll('[data-evidence-bar]')).toHaveLength(11)
    expect(box.textContent).toContain(ev.unmeasured)
    // 임베딩: 표
    fireEvent.click(within(box).getByRole('tab', { name: ev.tabs[2].tab }))
    expect(box.querySelector('[data-evidence-table]')).toBeTruthy()
    expect(box.querySelectorAll('[data-evidence-bar]')).toHaveLength(0)
    expect(box.querySelector('[data-adopted="true"]')!.textContent).toContain('KURE-v1')
    // 건수·시간은 대외비 — 비율만 싣는다 (사용자 결정 2026-12-12)
    for (const t of ev.tabs) for (const m of t.metrics ?? []) expect(m.unit).toBe('%')
    expect(JSON.stringify(ev)).not.toMatch(/\d\s?(턴|건|초|회)/)
    // LoRA 후보 비교 결과는 싣지 않는다 (사용자 결정 2026-12-12)
    expect(JSON.stringify(ev)).not.toMatch(/LoRA|어댑터/)
  })
})
