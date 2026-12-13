import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from '@/motion/gsap'
import { useLenis } from '@/providers/LenisProvider'
import { useReducedMotion } from '@/providers/MotionProvider'
import { profile } from '@/content/profile'

/**
 * WORK 구간 동안만 상단 내비 아래에 뜨는 분야 바로가기.
 * 여섯 분야를 끝까지 스크롤하지 않고 원하는 분야로 건너뛰게 한다.
 * reduced-motion에서는 렌더하지 않는다(WorkIntro의 분야 인덱스가 같은 역할).
 */
export function WorkNav() {
  const reduced = useReducedMotion()
  const lenis = useLenis()
  const [visible, setVisible] = useState(false)
  const [activeField, setActiveField] = useState('')
  const order = profile.work.fieldOrder

  useGSAP(() => {
    if (reduced) return
    const first = document.getElementById(order[0])
    const last = document.getElementById(order[order.length - 1])
    if (!first || !last) return
    ScrollTrigger.create({
      trigger: first,
      start: 'top 45%',
      endTrigger: last,
      end: 'bottom 30%',
      onToggle: self => setVisible(self.isActive),
    })
    order.forEach(id => {
      const el = document.getElementById(id)
      if (!el) return
      ScrollTrigger.create({
        trigger: el,
        start: 'top 55%',
        end: 'bottom 45%',
        onToggle: self => setActiveField(prev => (self.isActive ? id : prev === id ? '' : prev)),
      })
    })
  }, [reduced])

  if (reduced) return null
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = `#${id}`
    if (lenis) lenis.scrollTo(target, { offset: -80 })
    else document.querySelector(target)?.scrollIntoView()
  }
  return (
    <nav
      aria-label="Work 분야 바로가기"
      className={`fixed left-1/2 top-[4.4rem] z-40 max-w-[94vw] -translate-x-1/2 transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
      }`}
    >
      <div className="glass-border no-scrollbar flex items-center gap-0.5 overflow-x-auto rounded-full p-1 backdrop-blur-xl">
        {order.map(id => {
          const f = profile.work.fields[id]
          const on = activeField === id
          return (
            <a
              key={id}
              href={`#${id}`}
              onClick={e => go(e, id)}
              tabIndex={visible ? 0 : -1}
              className={`flex shrink-0 items-baseline gap-1.5 rounded-full px-3 py-1 text-xs transition-colors ${
                on ? 'bg-mesh-text text-mesh-bg' : 'text-mesh-copy hover:bg-black/8 hover:text-mesh-text'
              }`}
            >
              <span className="font-mono text-[0.62rem] opacity-70">{f.num}</span>
              {f.name}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
