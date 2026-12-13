import { describe, it, expect } from 'vitest'
import { MOOD_ARC, ARC_ORDER } from './moodArc'
import { profile } from '@/content/profile'

describe('mood arc', () => {
  it('ARC_ORDER는 SSOT와 일치: career + 필드 순서', () => {
    expect(ARC_ORDER).toEqual(['career', ...profile.work.fieldOrder])
  })

  it('첫 분야(llm)가 최고 온도·최대 강도, 이후 분야는 단조 감소', () => {
    const fields = ARC_ORDER.slice(1)
    expect(fields[0]).toBe('llm')
    const temps = fields.map(k => MOOD_ARC[k].temperature)
    for (let i = 1; i < temps.length; i++) expect(temps[i]).toBeLessThan(temps[i - 1])
    expect(MOOD_ARC.llm.temperature).toBe(1)
    const maxIntensity = Math.max(...ARC_ORDER.map(k => MOOD_ARC[k].intensity))
    expect(MOOD_ARC.llm.intensity).toBe(maxIntensity)
    expect(MOOD_ARC.career.temperature).toBeLessThan(MOOD_ARC.backend.temperature)
    // Contact는 마지막에 다시 따뜻하게
    expect(MOOD_ARC.contact.temperature).toBeGreaterThan(MOOD_ARC.backend.temperature)
    expect(MOOD_ARC.contact.temperature).toBeLessThan(MOOD_ARC.llm.temperature)
  })
})
