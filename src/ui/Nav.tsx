import { useLenis } from '@/providers/LenisProvider'
import { profile } from '@/content/profile'

export function Nav() {
  const lenis = useLenis()
  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const target = `#${id}`
    if (lenis) lenis.scrollTo(target, { offset: -80 })
    else document.querySelector(target)?.scrollIntoView()
  }
  return (
    <nav aria-label="주요 메뉴" className="fixed left-1/2 top-5 z-50 max-w-[96vw] -translate-x-1/2">
      <div className="glass-border flex items-center gap-1 rounded-full p-1.5 backdrop-blur-xl">
        <a href="#top" onClick={e => go(e, 'top')} className="px-2.5 py-1.5 font-mono text-sm font-bold text-mesh-accent sm:px-3">
          HS
        </a>
        {profile.nav.map(item => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={e => go(e, item.id)}
            className="rounded-full px-2 py-1.5 text-xs text-mesh-copy transition-colors hover:bg-black/8 hover:text-mesh-text sm:px-3.5 sm:text-sm"
          >
            {item.label}
          </a>
        ))}
        <a
          href={`mailto:${profile.contact.email}`}
          aria-label="이메일 보내기"
          className="rounded-full bg-mesh-text px-3 py-1.5 text-sm font-medium text-mesh-bg sm:px-4"
        >
          ✉
        </a>
      </div>
    </nav>
  )
}
