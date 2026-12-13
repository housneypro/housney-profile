import { useSectionReveal } from '@/motion/useSectionReveal'
import { useSplitReveal } from '@/motion/useSplitReveal'
import { useMeshMood } from '@/motion/useMeshMood'
import { MOOD_ARC } from '@/motion/moodArc'
import { FieldLabel } from '@/ui/FieldLabel'
import { ChipRow } from '@/ui/ChipRow'
import { CardGrid } from '@/ui/CardGrid'
import { FlowSteps } from '@/ui/FlowSteps'
import { Fold } from '@/ui/Fold'
import { profile } from '@/content/profile'

/** 03 · FIELD 02 — 에이전틱 개발 절차(흐름도) + 도구 카드 + 전사 가이드 + 메신저 MCP. */
export function FieldAX() {
  const root = useSectionReveal<HTMLElement>()
  const narrativeRef = useSplitReveal<HTMLParagraphElement>()
  const f = profile.work.fields.ax
  useMeshMood(root, MOOD_ARC.ax)

  return (
    <section ref={root} id="ax" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-20 md:px-10">
      <FieldLabel num={f.num} name={f.name} title={f.title} />
      <p ref={narrativeRef} className="mb-8 max-w-4xl font-display text-2xl text-mesh-copy md:text-3xl">
        {f.narrative}
      </p>

      <div data-reveal>
        <FlowSteps title={f.flowTitle} steps={f.flow} />
      </div>

      <div data-reveal className="mb-5 mt-9 flex items-center gap-3">
        <span className="h-1 w-1 rounded-full bg-mesh-accent" aria-hidden="true" />
        <span className="mono-label text-mesh-copy">{f.proof}</span>
        <span className="h-px flex-1 bg-mesh-line" aria-hidden="true" />
      </div>
      <CardGrid cards={f.cards} variant="console" />

      <div className="mt-14 grid gap-x-14 gap-y-12 lg:grid-cols-2">
        {/* 가이드: 책의 차례처럼 */}
        <article data-reveal data-ax-guides>
          <Fold title={<h3 className="font-display text-2xl font-medium text-mesh-text">{f.guides.title}</h3>}>
            <p className="pt-2.5 text-sm leading-relaxed text-mesh-copy">{f.guides.body}</p>
          </Fold>
          <ol className="mt-5">
            {f.guides.items.map(g => (
              <li key={g.name} data-guide tabIndex={0} className="peek-host py-2">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-lg font-medium text-mesh-text">{g.name}</span>
                  <span aria-hidden="true" className="flex-1 translate-y-[-3px] border-b border-dotted border-mesh-line-strong" />
                  <span className="font-mono text-xs text-mesh-text">{g.sections} sections</span>
                </div>
                <p className="peek mt-0.5 text-xs leading-relaxed text-mesh-copy">{g.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-2 flex items-baseline gap-3 border-t border-mesh-text pt-2.5 font-mono text-xs text-mesh-text">
            <span>{f.guides.items.length} guides</span>
            <span aria-hidden="true" className="flex-1" />
            <span>{f.guides.totalSections} sections</span>
          </p>
        </article>

        {/* 메신저: 대화 말풍선으로 */}
        <article data-reveal id="messenger-mcp" className="scroll-mt-28">
          <Fold title={<h3 className="font-display text-2xl font-medium text-mesh-text">{f.messenger.title}</h3>}>
            <p className="pt-2.5 text-sm leading-relaxed text-mesh-copy">{f.messenger.body}</p>
          </Fold>
          <ol className="mt-5 flex flex-col gap-2.5">
            {f.messenger.flow.map((s, i) => (
              <li
                key={s.name}
                data-messenger-step
                style={{ '--chat-delay': `${i * 0.9}s` } as React.CSSProperties}
                className={`chat-seq max-w-[85%] px-5 py-3 ${
                  i === 0
                    ? 'self-end rounded-2xl rounded-br-sm bg-mesh-text text-white'
                    : 'self-start rounded-2xl rounded-bl-sm bg-black/[0.06] text-mesh-text'
                }`}
              >
                <div className="font-medium">{s.name}</div>
                <p className={`mt-0.5 text-xs leading-relaxed ${i === 0 ? 'text-white/70' : 'text-mesh-copy'}`}>{s.caption}</p>
              </li>
            ))}
          </ol>
          <p className="mt-4 flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-xs text-mesh-muted">
            {f.messenger.templates.map(t => (
              <span key={t}>[{t}]</span>
            ))}
          </p>
        </article>
      </div>

      <p data-reveal className="mt-9 text-center font-display text-xl text-mesh-text md:text-2xl">
        {f.closing}
      </p>
      <ChipRow chips={f.chips} />
    </section>
  )
}
