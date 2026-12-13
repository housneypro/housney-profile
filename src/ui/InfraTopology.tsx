/**
 * Compose와 K3s의 요청 경로를 그림으로 보여 준다. 선 위의 점선이 흐르며 요청이 가는 방향을 나타낸다.
 * 라벨은 본문에 이미 있는 낱말만 쓴다(로드밸런서 · Traefik · 노드 · Pod · 컨테이너 · 서버).
 */
const ink = '#0a0a0a'

function Block({ x, y, w, h, label, solid = false }: { x: number; y: number; w: number; h: number; label: string; solid?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="8" fill={solid ? ink : '#ffffff'} stroke={ink} strokeWidth="1.2" />
      <text x={x + w / 2} y={y + h / 2 + 4} textAnchor="middle" fill={solid ? '#ffffff' : ink} style={{ font: '500 12px var(--font-sans)' }}>
        {label}
      </text>
    </g>
  )
}

function Wire({ d }: { d: string }) {
  return <path d={d} fill="none" stroke={ink} strokeWidth="1.4" strokeDasharray="5 7" className="wire-flow" />
}

export function InfraTopology({ mode }: { mode: 'before' | 'after' }) {
  return (
    <svg
      key={mode}
      data-infra-topology={mode}
      viewBox="0 0 560 250"
      className="lab-in w-full"
      role="img"
      aria-label={
        mode === 'after'
          ? '로드밸런서에서 두 노드의 Traefik을 거쳐 프로젝트별 Pod로 가는 K3s 요청 경로'
          : 'Traefik에서 한 서버의 컨테이너로 가는 Docker Compose 요청 경로'
      }
    >
      {mode === 'after' ? (
        <>
          <Wire d="M124 125 C160 125 160 68 196 68" />
          <Wire d="M124 125 C160 125 160 182 196 182" />
          {[18, 132].map((y, n) => (
            <g key={y}>
              <rect x="180" y={y} width="368" height="100" rx="14" fill="none" stroke={ink} strokeOpacity="0.3" strokeDasharray="3 4" />
              <text x="536" y={y + 18} textAnchor="end" fill="#8a8a92" style={{ font: '11px var(--font-mono)' }}>
                노드 {n + 1}
              </text>
              <Wire d={`M286 ${y + 50} H352 V${y + 30} H384`} />
              <Wire d={`M286 ${y + 50} H352 V${y + 70} H384`} />
              <Block x={196} y={y + 32} w={90} h={36} label="Traefik" />
              <Block x={384} y={y + 14} w={90} h={32} label="Pod" solid />
              <Block x={384} y={y + 54} w={90} h={32} label="Pod" solid />
            </g>
          ))}
          <Block x={12} y={105} w={112} h={40} label="로드밸런서" />
        </>
      ) : (
        <>
          <rect x="180" y="40" width="368" height="170" rx="14" fill="none" stroke={ink} strokeOpacity="0.3" strokeDasharray="3 4" />
          <text x="536" y="58" textAnchor="end" fill="#8a8a92" style={{ font: '11px var(--font-mono)' }}>
            서버
          </text>
          <Wire d="M124 125 H196" />
          {[72, 109, 146].map(y => (
            <g key={y}>
              <Wire d={`M286 125 H340 V${y + 16} H384`} />
              <Block x={384} y={y} w={110} h={32} label="컨테이너" />
            </g>
          ))}
          <Block x={196} y={107} w={90} h={36} label="Traefik" />
          <Block x={12} y={105} w={112} h={40} label="HTTPS" />
        </>
      )}
    </svg>
  )
}
