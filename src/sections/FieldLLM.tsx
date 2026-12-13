import { useSectionReveal } from '@/motion/useSectionReveal'
import { useMeshMood } from '@/motion/useMeshMood'
import { MOOD_ARC } from '@/motion/moodArc'
import { FieldLabel } from '@/ui/FieldLabel'
import { ChipRow } from '@/ui/ChipRow'
import { CardGrid } from '@/ui/CardGrid'
import { LlmLab } from '@/ui/LlmLab'
import { LlmEvidence } from '@/ui/LlmEvidence'
import { Sentences } from '@/ui/Sentences'
import { profile } from '@/content/profile'

/** 03 · FIELD 01 — 보험 약관 로컬 LLM·RAG 챗봇: 움직이는 구성·학습 도식 + 채택 근거 그래프 + 실험 원장 목록. */
export function FieldLLM() {
  const root = useSectionReveal<HTMLElement>()
  const f = profile.work.fields.llm
  useMeshMood(root, MOOD_ARC.llm)

  return (
    <section ref={root} id="llm" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:px-10">
      <FieldLabel num={f.num} name={f.name} title={f.title} />
      <p data-reveal className="mb-8 max-w-3xl text-lg text-mesh-copy">
        <Sentences text={f.narrative} />
      </p>
      <div data-reveal>
        <LlmLab modes={f.lab.modes} hint={f.lab.hint} />
      </div>
      <div data-reveal className="mt-12">
        <LlmEvidence data={f.evidence} />
      </div>
      <div className="mt-10">
        <CardGrid cards={f.cards} variant="ledger" />
      </div>
      <p data-reveal className="mt-9 text-center font-display text-xl text-mesh-text md:text-2xl">
        {f.closing}
      </p>
      <ChipRow chips={f.chips} />
    </section>
  )
}
