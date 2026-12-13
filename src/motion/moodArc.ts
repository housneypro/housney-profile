import type { MeshMood } from '@/canvas/meshBus'

/**
 * 분위기 아크 — WORK는 가장 최근 작업(LLM)에서 정점으로 시작해
 * 바탕이 된 기본기(Backend)로 내려갈수록 서늘해진다.
 */
export const MOOD_ARC = {
  career: { intensity: 0.8, temperature: 0.3 },
  llm: { intensity: 1.25, temperature: 1 },
  ax: { intensity: 1.15, temperature: 0.86 },
  infra: { intensity: 1.05, temperature: 0.72 },
  frontend: { intensity: 0.95, temperature: 0.6 },
  database: { intensity: 0.9, temperature: 0.5 },
  backend: { intensity: 0.85, temperature: 0.4 },
  contact: { intensity: 1, temperature: 0.8 },
} as const satisfies Record<string, MeshMood>

export const ARC_ORDER = ['career', 'llm', 'ax', 'infra', 'frontend', 'database', 'backend'] as const
