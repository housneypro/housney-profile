import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import { MotionProvider } from '@/providers/MotionProvider'
import { FieldAX } from './FieldAX'
import { profile } from '@/content/profile'

describe('FieldAX (FIELD 02)', () => {
  it('흐름도 5단계·6개 카드·가이드 4종·메신저 MCP 렌더', () => {
    const { container } = render(
      <MotionProvider>
        <FieldAX />
      </MotionProvider>,
    )
    for (const c of profile.work.fields.ax.cards) {
      expect(screen.getByText(c.title)).toBeInTheDocument()
    }
    expect(container.textContent).toContain(profile.work.fields.ax.narrative)
    expect(container.querySelector('.md\\:col-span-2')).toBeNull()
    expect(container.querySelectorAll('[data-card-grid] > [data-reveal]')).toHaveLength(6)
    expect(container.querySelectorAll('[data-flow-step]')).toHaveLength(5)
    expect(container.querySelectorAll('[data-guide]')).toHaveLength(4)
    expect(container.querySelector('#messenger-mcp')).toBeTruthy()
    expect(container.querySelectorAll('[data-messenger-step]')).toHaveLength(3)
    expect(container.textContent).toContain(profile.work.fields.ax.guides.body)
    expect(container.textContent).toContain(profile.work.fields.ax.messenger.body)
    expect(container.textContent).toContain(profile.work.fields.ax.closing)
    const chipRow = container.querySelector('[data-chip-row]') as HTMLElement
    for (const chip of profile.work.fields.ax.chips) {
      expect(within(chipRow).getByText(chip)).toBeInTheDocument()
    }
  })
})
