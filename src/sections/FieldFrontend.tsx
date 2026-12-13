import { useSectionReveal } from '@/motion/useSectionReveal'
import { useMeshMood } from '@/motion/useMeshMood'
import { MOOD_ARC } from '@/motion/moodArc'
import { FieldLabel } from '@/ui/FieldLabel'
import { ChipRow } from '@/ui/ChipRow'
import { CardGrid } from '@/ui/CardGrid'
import { RadialDiagram } from '@/ui/RadialDiagram'
import { profile } from '@/content/profile'

export function FieldFrontend() {
  const root = useSectionReveal<HTMLElement>()
  const f = profile.work.fields.frontend
  useMeshMood(root, MOOD_ARC.frontend)
  return (
    <section ref={root} id="frontend" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:px-10">
      <FieldLabel num={f.num} name={f.name} title={f.title} />
      <p data-reveal className="mb-8 max-w-2xl text-lg text-mesh-copy">{f.narrative}</p>
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <div data-reveal>
          <RadialDiagram />
          <p className="mono-label mt-2 text-center">{f.appsNote}</p>
        </div>
        <CardGrid cards={f.cards} variant="callout" />
      </div>
      <ChipRow chips={f.chips} />
    </section>
  )
}
