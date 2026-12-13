/**
 * 단계 상자 사이의 연결 화살표. 부모 li(relative)의 오른쪽 끝에서 시작해
 * 격자 간격(lg:gap-x-5 = 1.25rem)만큼 뻗어 다음 상자의 왼쪽 끝에 닿는다.
 * 격자 간격을 바꾸면 여기 w-5도 함께 바꾼다.
 */
/** bordered: 부모 li 자신이 1px 테두리를 가진 상자일 때(기준점이 테두리 안쪽이라 1px 보정) */
export function FlowArrow({ strong = false, bordered = false }: { strong?: boolean; bordered?: boolean }) {
  return (
    <svg
      data-flow-arrow
      aria-hidden="true"
      viewBox="0 0 20 8"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute left-full top-1/2 z-10 hidden h-2 w-5 -translate-y-1/2 transition-colors lg:block ${bordered ? 'ml-px' : ''} ${
        strong ? 'text-mesh-text' : 'text-mesh-muted'
      }`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M0 4H19.5M15.5 1L19.5 4L15.5 7" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
