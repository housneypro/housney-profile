import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MotionProvider } from '@/providers/MotionProvider'
import { IdentityShift } from './IdentityShift'
import { profile } from '@/content/profile'

describe('IdentityShift (reduced)', () => {
  it('두 문장이 모두 정적으로 보이고, 고정(sticky) 구간이 없다', () => {
    const { container } = render(
      <MotionProvider>
        <IdentityShift />
      </MotionProvider>,
    )
    expect(screen.getByText(profile.identity.before)).toBeInTheDocument()
    expect(screen.getByText(profile.identity.after)).toBeInTheDocument()
    expect(screen.getByText('2021')).toBeInTheDocument()
    expect(screen.getByText('2026')).toBeInTheDocument()
    // 스크롤 피로 회귀 방지: 뷰포트 배수 높이·sticky 고정 금지
    expect(container.innerHTML).not.toMatch(/sticky|h-\[\d+vh\]|h-screen/)
  })
})
