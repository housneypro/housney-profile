import { describe, it, expect } from 'vitest'
import { profile, BANNED_PATTERNS } from './profile'

describe('profile SSOT integrity', () => {
  it('PL/SQL 패키지는 정확히 14개, 줄 수는 싣지 않는다', () => {
    expect(profile.work.fields.database.packages).toHaveLength(14)
    for (const p of profile.work.fields.database.packages) expect('loc' in p).toBe(false)
  })

  it('레인 구성: 지휘1 · 본선7 · HR3 · 지원3, 본선 step 1..7 유일', () => {
    const by = (lane: string) => profile.work.fields.database.packages.filter(p => p.lane === lane)
    expect(by('conductor')).toHaveLength(1)
    expect(by('main')).toHaveLength(7)
    expect(by('hr')).toHaveLength(3)
    expect(by('support')).toHaveLength(3)
    const steps = by('main').map(p => p.step).sort((a, b) => a! - b!)
    expect(steps).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it('총계: 14 packages · 본선 7 steps (줄 수·테이블 수 없음)', () => {
    expect(profile.work.fields.database.totals).toEqual({ packages: 14, mainSteps: 7 })
  })

  it('공개 원칙: 줄 수·단독·옛 명칭이 콘텐츠에 없다', () => {
    const blob = JSON.stringify(profile)
    for (const re of [/LOC\b/, /단독/, /\d줄/, /\d+\s*tables/i, /영업지원 통합 시스템/, /PoC/i, /굿리치 - /]) {
      expect(blob).not.toMatch(re)
    }
    expect(blob).toContain('굿리치((구)리치앤코)')
  })

  it('시스템 앱 16개, 담당(owned) 5개', () => {
    expect(profile.work.fields.frontend.apps).toHaveLength(16)
    expect(profile.work.fields.frontend.apps.filter(a => a.owned)).toHaveLength(5)
  })

  it('AX·LLM 각 6카드, 경력 3장 최근 먼저, 스탯 4개', () => {
    expect(profile.work.fields.ax.cards).toHaveLength(6)
    expect(profile.work.fields.llm.cards).toHaveLength(6)
    expect(profile.career).toHaveLength(3)
    expect(profile.career[0].period.startsWith('2026')).toBe(true)
    expect(profile.hero.stats).toHaveLength(4)
  })

  it('익명화: 금지 패턴이 콘텐츠 어디에도 없음', () => {
    const blob = JSON.stringify(profile)
    for (const re of BANNED_PATTERNS) {
      expect(blob).not.toMatch(re)
    }
  })

  it('3부 구조: nav 4항목 · rail 3항목 · 필드 6개 상승 아크 순서', () => {
    expect(profile.nav.map(n => n.id)).toEqual(['about', 'career', 'work', 'contact'])
    expect(profile.rail.map(r => `${r.num} ${r.id}`)).toEqual(['01 about', '02 career', '03 work'])
    expect(profile.work.fieldOrder).toEqual(['llm', 'ax', 'infra', 'frontend', 'database', 'backend'])
    // 필드 번호는 순서와 일치
    profile.work.fieldOrder.forEach((id, i) => {
      expect(profile.work.fields[id].num).toBe(`0${i + 1}`)
    })
    // 모든 필드는 칩을 가진다
    for (const id of profile.work.fieldOrder) {
      expect(profile.work.fields[id].chips.length).toBeGreaterThan(0)
    }
  })

  it('01 선언: ax 오프닝이 declaration으로 이전, 대비 호응 유지', () => {
    expect(profile.declaration.statement.startsWith('개인의 생산성 도구가 아니라')).toBe(true)
    expect(profile.declaration.metrics).toContain('멀티에이전트')
    expect(profile.declaration.metrics).not.toMatch(/\d/)
    expect('opening' in profile.work.fields.ax).toBe(false)
    expect('aiMetrics' in profile.work.fields.ax).toBe(false)
  })

  it('채용 흐름: AX 최초 정의 · database 시간 정합 · AX 클로징 · 명시적 클로징', () => {
    // 브레드크럼은 필드 순서를 미리 보여주는 페이지 맵 — 길이가 fieldOrder와 일치해야 함
    expect(profile.hero.breadcrumb).toHaveLength(profile.work.fieldOrder.length)
    expect(profile.hero.breadcrumb[4]).toContain('AI Transformation')
    expect(profile.hero.breadcrumb[5]).toContain('LLM')
    const n = profile.work.fields.database.narrative
    expect(n).toContain('2021')
    expect(n.indexOf('굿리치')).toBeGreaterThan(0)
    expect(n.indexOf('굿리치')).toBeLessThan(n.indexOf('핀게이트'))
    expect(profile.work.fields.database.callback).toContain('핀게이트')
    expect(profile.work.fields.ax.closing.length).toBeGreaterThan(0)
    expect(profile.contact.meta).toContain('이 페이지')
  })

  it('최근 작업: 가이드 4종 섹션 합계, 메신저 MCP 흐름, K3s 전후, LoRA 표현 범위', () => {
    const ax = profile.work.fields.ax
    expect(ax.guides.items).toHaveLength(4)
    expect(ax.guides.items.reduce((a, g) => a + g.sections, 0)).toBe(ax.guides.totalSections)
    expect(ax.guides.body).toContain(String(ax.guides.totalSections))
    expect(ax.messenger.flow).toHaveLength(3)
    expect(ax.messenger.templates).toHaveLength(8)
    const infra = profile.work.fields.infra
    expect(infra.shift.before.name).toBe('Docker Compose')
    expect(infra.shift.after.name).toBe('K3s')
    const lora = profile.work.fields.llm.cards.find(c => c.id === 'lora')!
    expect(lora.body).toContain('블라인드')
    // LoRA: 성능 향상·불채택 언급 금지 (사용자 지시 2026-12-12)
    expect(JSON.stringify(profile.work.fields.llm)).not.toMatch(/향상|개선됐|불채택|탈락/)
    // 히어로 바로가기는 실제 앵커를 가리킨다
    expect(profile.hero.nodes.map(n => n.href)).toEqual(['#llm', '#ax', '#messenger-mcp', '#infra'])
    expect(profile.contact.links).toHaveLength(2)
  })

  it('되감기·Capabilities 잔재 없음', () => {
    expect('rewinds' in profile).toBe(false)
    expect('capabilities' in profile).toBe(false)
    expect('timeline' in profile).toBe(false)
    expect('bridge' in profile.work.fields.backend).toBe(false)
  })
})
