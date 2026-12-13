import { describe, it, expect } from 'vitest'
import { render, screen, within, fireEvent } from '@testing-library/react'
import { MotionProvider } from '@/providers/MotionProvider'
import { FieldInfra } from './FieldInfra'
import { profile } from '@/content/profile'

describe('FieldInfra (FIELD 03)', () => {
  it('Compose→K3s 전후 비교·플레인 4개·카드 4장·칩 렌더, 섹션 id infra', () => {
    const { container } = render(
      <MotionProvider>
        <FieldInfra />
      </MotionProvider>,
    )
    const f = profile.work.fields.infra
    expect(container.querySelector('#infra')).toBeTruthy()
    const before = container.querySelector('[data-infra-shift="before"]') as HTMLElement
    const after = container.querySelector('[data-infra-shift="after"]') as HTMLElement
    expect(within(before).getByText('Docker Compose')).toBeInTheDocument()
    expect(within(after).getByText('K3s')).toBeInTheDocument()
    // 기본은 K3s: 요청 경로 그림과 요점은 고른 쪽만 보인다.
    expect(container.querySelector('[data-infra-topology="after"]')).toBeTruthy()
    for (const pt of f.shift.after.points) expect(container.textContent).toContain(pt)
    fireEvent.click(before)
    expect(container.querySelector('[data-infra-topology="before"]')).toBeTruthy()
    for (const pt of f.shift.before.points) expect(container.textContent).toContain(pt)
    // 설명은 고른 항목 하나만 나온다.
    expect(container.querySelector('[data-card-detail]')!.textContent).toContain(f.cards[0].body)
    fireEvent.click(screen.getByText(f.cards[2].title))
    expect(container.querySelector('[data-card-detail]')!.textContent).toContain(f.cards[2].body)
    expect(container.textContent).not.toContain(f.cards[0].body)
    expect(container.querySelectorAll('[data-infra-plane]')).toHaveLength(4)
    // 상자 안 상자를 쓰지 않는다: 전후 비교는 테두리 없는 열, 카드는 한 줄에 매달린 노드.
    expect(container.querySelector('.glass-border .glass-border')).toBeNull()
    expect(container.querySelector('[data-card-grid]')!.getAttribute('data-variant')).toBe('nodes')
    for (const c of f.cards) expect(screen.getByText(c.title)).toBeInTheDocument()
    expect(container.querySelectorAll('[data-card-grid] > [data-reveal]')).toHaveLength(4)
    // 칩 문자열 일부는 본문에도 나오므로 칩 검증은 칩 행 안으로 스코프한다.
    const chipRow = container.querySelector('[data-chip-row]')
    expect(chipRow).toBeTruthy()
    for (const chip of f.chips) expect(within(chipRow as HTMLElement).getByText(chip)).toBeInTheDocument()
  })
})
