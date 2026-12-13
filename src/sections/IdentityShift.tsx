import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/motion/gsap'
import { splitWords } from '@/motion/splitWords'
import { setMeshMood } from '@/canvas/meshBus'
import { useReducedMotion } from '@/providers/MotionProvider'
import { profile } from '@/content/profile'

/**
 * 전환 문장 — 예전에는 250vh 고정(sticky) 구간에서 스크럽으로 보여 줬다.
 * 스크롤 피로를 줄이려고 일반 흐름의 한 구역으로 바꿨다: 진입 시 한 번 리빌하고,
 * 연도 막대만 구역을 지나는 동안 채워진다.
 */
export function IdentityShift() {
  const reduced = useReducedMotion()
  const root = useRef<HTMLElement>(null)
  const beforeRef = useRef<HTMLParagraphElement>(null)
  const afterRef = useRef<HTMLParagraphElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [y0, y1] = profile.identity.years

  useGSAP(
    () => {
      if (reduced || !root.current) return
      splitWords(afterRef.current!)
      const afterWords = afterRef.current!.querySelectorAll('.split-word')
      const accentWords: readonly string[] = profile.identity.accentWords
      afterWords.forEach(w => {
        if (accentWords.includes(w.textContent ?? '')) {
          ;(w as HTMLElement).style.textDecoration = 'underline'
          ;(w as HTMLElement).style.textUnderlineOffset = '0.18em'
          ;(w as HTMLElement).style.textDecorationThickness = '2px'
        }
      })
      gsap
        .timeline({ defaults: { ease: 'power4.out' }, scrollTrigger: { trigger: root.current, start: 'top 78%', once: true } })
        .fromTo(beforeRef.current, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8 })
        .fromTo(
          afterWords,
          { yPercent: 110, autoAlpha: 0, filter: 'blur(8px)' },
          { yPercent: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.9, stagger: 0.05 },
          '-=0.35',
        )
      gsap.fromTo(
        barRef.current,
        { scaleX: 0, transformOrigin: 'left' },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top 80%',
            end: 'bottom 45%',
            scrub: 1,
            onUpdate: self => setMeshMood({ temperature: self.progress * 0.25 }),
          },
        },
      )
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <section ref={root} className="mx-auto flex max-w-5xl flex-col items-center px-6 pb-10 pt-20 text-center md:px-10">
      <p ref={beforeRef} className="max-w-3xl text-xl text-mesh-copy md:text-3xl">
        {profile.identity.before}
      </p>
      <p ref={afterRef} className="mt-5 max-w-4xl font-display text-3xl font-medium text-mesh-text md:text-5xl">
        {profile.identity.after}
      </p>
      <div className="mt-10 flex w-64 items-center gap-3">
        <span className="mono-label">{y0}</span>
        <div className="h-px flex-1 bg-mesh-line">
          <div ref={barRef} className="h-full bg-mesh-accent" style={reduced ? undefined : { transform: 'scaleX(0)' }} />
        </div>
        <span className="mono-label">{y1}</span>
      </div>
    </section>
  )
}
