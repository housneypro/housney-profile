import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '@/motion/gsap'
import { setMeshMood } from '@/canvas/meshBus'
import { useReducedMotion } from '@/providers/MotionProvider'
import { useSplitReveal } from '@/motion/useSplitReveal'
import { MOOD_ARC } from '@/motion/moodArc'
import { EmailCta } from '@/ui/EmailCta'
import { profile } from '@/content/profile'

export function Contact() {
  const reduced = useReducedMotion()
  const root = useRef<HTMLElement>(null)
  const headRef = useSplitReveal<HTMLHeadingElement>()

  useGSAP(
    () => {
      if (reduced || !root.current) return
      gsap.fromTo(
        root.current,
        { yPercent: -12, autoAlpha: 0.85 },
        {
          yPercent: 0,
          autoAlpha: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'top 45%',
            scrub: 1,
            onEnter: () => setMeshMood(MOOD_ARC.contact),
          },
        },
      )
    },
    { scope: root, dependencies: [reduced] },
  )

  return (
    <footer ref={root} id="contact" className="relative mx-auto max-w-5xl scroll-mt-24 px-6 pb-20 pt-24 text-center md:px-10">
      <h2 ref={headRef} className="font-display text-4xl font-medium tracking-tight text-mesh-text md:text-7xl">
        {profile.contact.headline}
      </h2>
      <p className="mt-6 text-lg text-mesh-copy">{profile.contact.sub}</p>
      <div className="mt-10">
        <EmailCta email={profile.contact.email} />
      </div>
      <ul data-contact-links className="mt-4 flex flex-wrap items-center justify-center gap-3">
        {profile.contact.links.map(l => (
          <li key={l.href}>
            <a
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-border inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm text-mesh-copy transition-colors hover:text-mesh-text"
            >
              {l.label}
              <span aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
      <p className="mono-label mx-auto mt-14 max-w-md normal-case tracking-normal text-mesh-muted">
        {profile.contact.meta}
      </p>
      <p className="mono-label mt-6">© 2026 LEE HYEONSU</p>
    </footer>
  )
}
