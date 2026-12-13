import { useSectionReveal } from '@/motion/useSectionReveal'
import { useMeshMood } from '@/motion/useMeshMood'
import { MOOD_ARC } from '@/motion/moodArc'
import { FieldLabel } from '@/ui/FieldLabel'
import { ChipRow } from '@/ui/ChipRow'
import { BackendArchitecture } from '@/ui/BackendArchitecture'
import { Sentences } from '@/ui/Sentences'
import { profile } from '@/content/profile'

export function FieldBackend() {
  const root = useSectionReveal<HTMLElement>()
  const f = profile.work.fields.backend
  useMeshMood(root, MOOD_ARC.backend)

  return (
    <section ref={root} id="backend" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:px-10">
      <FieldLabel num={f.num} name={f.name} title={f.title} />
      <p data-reveal className="mb-9 max-w-2xl text-lg text-mesh-copy">
        <Sentences text={f.narrative} />
      </p>

      <div data-reveal>
        <BackendArchitecture />
      </div>

      <div data-reveal className="mt-10">
        <span className="mono-label">{f.servicesNote}</span>
        <ul data-backend-services className="mt-5 grid gap-y-6 sm:grid-cols-2 md:grid-cols-4">
          {f.services.map(s => (
            <li key={s.name} className="border-l border-mesh-line-strong pl-5">
              <h3 className="font-display text-xl font-medium text-mesh-text">{s.name}</h3>
              <p className="mt-1.5 font-mono text-xs leading-relaxed text-mesh-copy">{s.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <ChipRow chips={f.chips} />
    </section>
  )
}
