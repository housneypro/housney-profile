import { useSectionReveal } from '@/motion/useSectionReveal'
import { useSplitReveal } from '@/motion/useSplitReveal'
import { useMeshMood } from '@/motion/useMeshMood'
import { MOOD_ARC } from '@/motion/moodArc'
import { FieldLabel } from '@/ui/FieldLabel'
import { ChipRow } from '@/ui/ChipRow'
import { PipelineDiagram } from '@/ui/PipelineDiagram'
import { Sentences } from '@/ui/Sentences'
import { profile } from '@/content/profile'

const f = profile.work.fields.database

export function FieldDatabase() {
  const root = useSectionReveal<HTMLElement>()
  const callbackRef = useSplitReveal<HTMLParagraphElement>()
  useMeshMood(root, MOOD_ARC.database)
  return (
    <section ref={root} id="database" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:px-10">
      <FieldLabel num={f.num} name={f.name} title={f.title} />
      <p data-reveal className="mb-5 max-w-3xl text-md text-mesh-copy">
        <Sentences text={f.narrative} />
      </p>
      <p ref={callbackRef} className="mb-9 font-display text-2xl text-mesh-text md:text-3xl">
        {f.callback}
      </p>
      <PipelineDiagram />
      <p data-reveal data-db-totals className="mt-9 text-center font-display text-xl text-mesh-text md:text-2xl">
        <span className="text-mesh-accent">{f.totals.packages}</span> packages ·{' '}
        <span className="text-mesh-accent">{f.totals.mainSteps}</span> steps · 월 마감 한 번에
      </p>
      <ChipRow chips={f.chips} />
    </section>
  )
}
