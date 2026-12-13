export type Lane = 'main' | 'conductor' | 'hr' | 'support'

export interface PipelinePackage {
  id: string
  name: string
  role: string
  lane: Lane
  step?: number
}

export interface HeroStat { value: number; suffix?: string; label: string; sub?: string }
export interface BentoCard { id: string; title: string; body: string; metric?: string; featured?: boolean }
export interface EvidenceMetric {
  label: string
  unit: string
  /** 막대 길이의 기준값(0부터 이 값까지) */
  max: number
  better: 'high' | 'low'
}
export type EvidenceTab =
  | {
      id: string
      kind: 'bars'
      tab: string
      title: string
      sample: string
      metrics: EvidenceMetric[]
      /** values는 metrics와 같은 순서. null은 미측정 */
      rows: { label: string; values: (number | null)[]; adopted: boolean }[]
      verdict: string
    }
  | {
      id: string
      kind: 'table'
      tab: string
      title: string
      sample: string
      rows: { label: string; note: string; adopted: boolean }[]
      verdict: string
    }
export interface LabStep {
  name: string
  caption: string
  /** 선택했을 때 보여 주는 한두 문장 */
  detail: string
  /** 이 단계를 지나면 나오는 것 */
  out: string
}
export interface LabMode {
  id: string
  tab: string
  title: string
  /** 마지막 단계에서 처음으로 돌아가는 고리의 이름. 빈 문자열이면 고리 없음 */
  loopLabel: string
  steps: LabStep[]
}
export interface FlowStep { name: string; caption: string }

/** 익명화 게이트 — 소스·산출물 공통 금지 패턴 (스펙 §2.1) */
export const BANNED_PATTERNS: RegExp[] = [
  /moggoji/i,
  /eventflow/i,
  /모꼬지/,
  /epika/i,
  /에피카/,
  /c_common/i,
  /fingate\.kr/i,
  /PG_[A-Z]/,
  /\bAIA\b/,
  /bombom/i,
  /봄봄/,
  /\bboka/i,
  /보카/,
  /\bICC\b/,
  /mattermost/i,
  /매터모스트/,
  /iwinv/i,
  /\bAstra\b/,
]

export const profile = {
  meta: {
    title: '이현수 — 백엔드·플랫폼 개발자 · AX Lead',
    description:
      '보험·SaaS 백엔드 개발자이자 AX Lead 이현수 — 로컬 LLM·RAG를 제품에 넣고, AI 에이전트가 구현·검증·리뷰를 이어가는 개발 환경을 만듭니다.',
  },

  nav: [
    { id: 'about', label: 'About' },
    { id: 'career', label: 'Career' },
    { id: 'work', label: 'Work' },
    { id: 'contact', label: 'Contact' },
  ],

  rail: [
    { id: 'about', num: '01', label: 'ABOUT' },
    { id: 'career', num: '02', label: 'CAREER' },
    { id: 'work', num: '03', label: 'WORK' },
  ],

  hero: {
    status: 'PRO · 개발책임 — PLATFORM AX',
    name: 'LEE HYEONSU',
    nameKo: '이현수',
    tagline: '보험·SaaS 백엔드 개발자이자 AX Lead입니다.',
    taglineSub: '로컬 LLM을 제품에 넣고 AI 에이전트가 구현·검증·리뷰를 이어가는 개발 환경을 만듭니다.',
    breadcrumb: ['백엔드', '데이터', '풀스택', '인프라', 'AX (AI Transformation)', 'LLM·RAG'],
    stats: [
      { value: 5, suffix: '+', label: 'Years', sub: '2021.02 — 현재' },
      { value: 3, label: '서빙 모델', sub: '답변 · 임베딩 · 리랭크' },
      { value: 4, label: '전사 AI 가이드', sub: 'Git · Claude · AI Dev · AX' },
      { value: 4, label: 'MCP 서버', sub: '메신저 1 · 문서 3' },
    ] satisfies HeroStat[],
    nodes: [
      { label: '로컬 LLM · RAG · LoRA', metric: 'FIELD 01', href: '#llm' },
      { label: '멀티에이전트 개발 절차', metric: 'FIELD 02', href: '#ax' },
      { label: '메신저 MCP', metric: '직군 간 협업', href: '#messenger-mcp' },
      { label: 'K3s 운영 전환', metric: 'FIELD 03', href: '#infra' },
    ],
    scrollCue: 'Scroll',
  },

  identity: {
    before: '보험 정산 엔진을 손으로 쓰던 개발자가',
    after: '이제 로컬 LLM 서비스와 AI 에이전트 개발 절차를 만듭니다',
    accentWords: ['만듭니다'],
    years: [2021, 2026] as const,
  },

  declaration: {
    statement: '개인의 생산성 도구가 아니라, 조직 전체가 AI로 개발하는 방식을 만듭니다.',
    metrics: 'Claude Code · Codex 멀티에이전트 · 스킬 · 훅 · MCP · 전사 가이드',
  },

  career: [
    {
      company: '핀게이트 · Platform AX',
      period: '2026.03 — 현재',
      role: 'Pro / 개발책임 · AX Lead',
      points: [
        '로컬 LLM 기반 보험 약관 RAG 챗봇 설계·개발 — 청크 전략, 모델 서빙, 평가·관제, 답변 모델 LoRA 학습 실험',
        'Claude Code·Codex 멀티에이전트 개발 절차 구축 — 구현·테스트·리뷰·MR·배포 검증 연결, 전사 AI 가이드 4종 제작',
        '사내 메신저 MCP와 문서 기반 MCP 3종 개발, 운영 배포를 Docker Compose에서 K3s로 전환',
        '행사관리 SaaS 백엔드·관리 콘솔·운영 인프라 개발, 보험 비교 SaaS 멀티테넌트·인증 확장',
      ],
      chips: ['Python · FastAPI', 'Java 21 · Spring Boot', 'PostgreSQL · pgvector', 'llama.cpp', 'Claude Code · Codex', 'MCP', 'K3s'],
    },
    {
      company: '핀게이트',
      period: '2023.07 — 2026.02',
      role: 'Manager · 백엔드·플랫폼 개발',
      points: [
        '보험 GA 통합관리 플랫폼 — 14개 PL/SQL 패키지로 구성된 월 마감 정산 엔진 설계·구현',
        '수수료·인사·리포트 도메인의 업무 규칙과 서비스 개발',
        '여러 업무 앱이 함께 쓰는 공통 프론트엔드 프레임워크 설계',
      ],
      chips: ['Vue 3', 'TypeScript', 'Spring Boot 3', 'Oracle PL/SQL', 'MyBatis'],
    },
    {
      company: '굿리치((구)리치앤코)',
      period: '2021.02 — 2023.07',
      role: '사원',
      points: [
        '차세대 영업지원 시스템 구축 — HR·리포트 백엔드/프론트 풀스택',
        '데이터 월마감 유지보수·자동화',
      ],
      chips: ['Vue 2', 'Java', 'Spring Boot', 'SQL'],
    },
  ],

  work: {
    intro: {
      chapter: '03',
      title: 'WORK',
      era: 'FIELD 01 — 06',
      narrative: '여섯 분야의 성과 — 지금 하는 일부터, LLM과 AX에서 그 바탕이 된 기본기까지 거슬러 내려갑니다.',
    },
    fieldOrder: ['llm', 'ax', 'infra', 'frontend', 'database', 'backend'],
    fields: {
      backend: {
        num: '06',
        name: 'Backend',
        title: 'BACKEND & SERVICES',
        narrative:
          '서버를 짜는 일을 넘어, 요청과 이벤트가 흐르는 아키텍처 자체를 설계합니다. 아래는 행사관리 SaaS 백엔드의 실제 골격입니다.',
        archTitle: '요청과 이벤트가 흐르는 3-서버 경계',
        tiers: [
          { id: 'gateway', name: 'Gateway', tech: 'Spring Cloud Gateway · WebFlux', role: 'JWT 인증 · 라우팅 · 리액티브', note: 'stateless' },
          { id: 'app', name: 'Application', tech: 'Spring MVC', role: '비즈니스 · REST API · 이벤트 발행', note: 'REST API' },
          { id: 'worker', name: 'Worker', tech: '@ConditionalOnProperty', role: '메시지 소비 · 배치 · Outbox 처리', note: 'Feature Toggle' },
        ],
        bus: 'RabbitMQ · Outbox 패턴 · 멱등키 · DLQ 재처리',
        foundation: 'Common — PII 암복호화·마스킹 엔진 · 통일 에러코드 체계',
        archMetric: '행사관리 SaaS 백엔드 · Gateway · Application · Worker',
        servicesNote: '보험 GA 통합관리 플랫폼에서 맡은 도메인 서비스',
        services: [
          { name: '리포트 서비스', detail: 'iText PDF · POI Excel 산출' },
          { name: '인사 서비스', detail: '조직 · 발령 · 마감' },
          { name: '수수료 서비스', detail: 'Quartz 월마감 배치' },
          { name: '게이트웨이 코어', detail: '전사 재사용 라이브러리' },
        ],
        chips: ['Java 17·21', 'Spring Boot 3.x', 'Spring Cloud Gateway · WebFlux', 'MyBatis', 'RabbitMQ · Outbox', 'Redis', 'Quartz'],
      },

      database: {
        num: '05',
        name: 'Database',
        title: 'DATA & DOMAIN',
        narrative:
          '모든 것의 뿌리는 데이터였습니다. 2021년 굿리치 차세대 영업지원 시스템(Vue 2 · Spring Boot)에서 HR·리포트 풀스택과 함께 돈이 걸린 금융 도메인의 월마감을 맡으며 자동화를 시작했고, 핀게이트에 와서는 정산 전체 프로세스를 설계했습니다.',
        callback: '핀게이트에서 완성한 정산 엔진은 이렇게 맞물려 돕니다.',
        packages: [
          { id: 'ctrl', name: '마감 총괄 오케스트레이터', role: '전체 단계를 순차 호출·트랜잭션 통제', lane: 'conductor' },
          { id: 'risk', name: '리스크 계약 판별', role: '승환·자기계약 등 리스크 선별', lane: 'main', step: 1 },
          { id: 'cntrc', name: '계약 마감', role: '신계약·집금 월도 마감', lane: 'main', step: 2 },
          { id: 'base', name: '수수료 집계·환수 엔진', role: '지급/환수 · 부활·취소·감액·실효·연체', lane: 'main', step: 3 },
          { id: 'ovrd', name: '오버라이드 수당 집계', role: '직급·조직분할·환수 처리', lane: 'main', step: 4 },
          { id: 'subsidy', name: '성과급 산출 엔진', role: '소득 구간 목표·지급률·해촉 정산', lane: 'main', step: 5 },
          { id: 'sts', name: '통계 기초 집계', role: '업적·생산성·가동인원 기초 데이터', lane: 'main', step: 6 },
          { id: 'check', name: '마감 검증', role: '사전·사후 정합 체크', lane: 'main', step: 7 },
          { id: 'apntm', name: '인사 발령 배치', role: '발령·조직 생성 일괄 처리', lane: 'hr' },
          { id: 'prsnl', name: '인사·조직 마감', role: '인사마감·재정보증', lane: 'hr' },
          { id: 'extpy', name: '조직 수수료유형', role: '조직별 유형 적용 조회', lane: 'hr' },
          { id: 'correct', name: '수기보정 처리', role: '지급·환수·오버라이드 보정 업로드', lane: 'support' },
          { id: 'edctn', name: '교육지원비 정산', role: '위촉·해촉 지급/환수', lane: 'support' },
          { id: 'mig', name: '데이터 마이그레이션', role: '과거 데이터 이관·협력사 분리', lane: 'support' },
        ] satisfies PipelinePackage[],
        laneLabels: { conductor: '지휘', main: '본선', hr: 'HR 선행', support: '지원' } as Record<Lane, string>,
        output: '지급 확정 · 통계 산출 — 월마감 완료',
        totals: { packages: 14, mainSteps: 7 },
        chips: ['Oracle PL/SQL', 'MariaDB', '월 마감 배치'],
      },

      frontend: {
        num: '04',
        name: 'Frontend',
        title: 'SYSTEMS & FRAMEWORK',
        narrative: '조직 전체가 올라탄 프론트엔드의 뼈대 — 16개 업무 앱이 함께 쓰는 공통 프레임워크를 설계했습니다.',
        framework: { name: '공통 프론트엔드 프레임워크', metric: '재사용 컴포넌트 58종' },
        apps: [
          { name: '수수료', owned: true },
          { name: '인사', owned: true },
          { name: '평가', owned: true },
          { name: '리포트', owned: true },
          { name: '공통지원', owned: true },
          { name: '영업', owned: false },
          { name: '소득', owned: false },
          { name: '위촉', owned: false },
          { name: '인증', owned: false },
          { name: '관리자', owned: false },
          { name: '채용', owned: false },
          { name: '민원', owned: false },
          { name: '전자투표', owned: false },
          { name: '교육', owned: false },
          { name: 'RPA', owned: false },
          { name: '모바일 인증', owned: false },
        ],
        appsNote: '+ 공통 정적자산 서브모듈(폰트·아이콘·전역 스타일) 운영',
        cards: [
          {
            id: 'framework',
            title: '공통 프레임워크 설계',
            body: '재사용 컴포넌트 58종, 3단계 RBAC, 선언형 메뉴 기반 라우팅 자동화 — 신규 모듈은 메뉴 선언만으로 부트스트랩됩니다.',
            metric: '16개 업무 앱의 공통 기반',
          },
          {
            id: 'screens',
            title: '담당 5개 시스템 직접 구현',
            body: '수수료·인사·평가·리포트·공통지원 — 업무 화면과 Quartz 기반 월마감 배치 자동화까지 맡아 구현했습니다.',
            metric: '5개 시스템 · 월마감 배치',
          },
        ] satisfies BentoCard[],
        chips: ['Vue 3', 'React 19', 'TypeScript', 'Vite', 'Pinia', 'Kendo UI'],
      },

      infra: {
        num: '03',
        name: 'Infra',
        title: 'INFRA & OPERATIONS',
        narrative:
          '인프라를 코드로 관리합니다. Docker Compose로 운영하던 서비스를 K3s로 옮겼습니다. 두 노드에서 동시에 서비스하고 배포 중에도 끊기지 않으며 되돌리기가 한 단계로 끝나는 구성이 필요했습니다.',
        shift: {
          before: {
            label: 'BEFORE',
            name: 'Docker Compose',
            points: ['서비스별 compose 분리 · develop/production 프로파일', 'Traefik 엣지의 Host 규칙 라우팅 · HTTPS 강제', '서버별 컨테이너 배포'],
          },
          after: {
            label: 'NOW',
            name: 'K3s',
            points: ['로드밸런서 → 두 노드의 Traefik → 프로젝트별 Pod', '프로젝트마다 네임스페이스와 배포 권한 분리', '이미지 태그 단위 배포 · 롤링 교체 · 되돌리기'],
          },
        },
        planes: [
          { name: 'Gateway', role: '인증 경계' },
          { name: 'Application', role: 'REST API' },
          { name: 'Worker', role: '배치 · MQ 소비' },
          { name: 'Web · Admin · Console', role: '정적 SPA' },
        ],
        cards: [
          {
            id: 'active',
            title: '두 노드 동시 서비스',
            body: '앱을 두 노드에 나눠 띄우고 같은 배포의 Pod끼리 다른 노드에 놓이게 했습니다. 롤링 배포 뒤 두 Pod가 한 노드에 몰리던 문제도 배치 조건을 고쳐 풀었습니다.',
            metric: '2 Active',
          },
          {
            id: 'rolling',
            title: '끊기지 않는 배포와 되돌리기',
            body: '새 Pod가 준비된 뒤에 옛 Pod를 내리고 최소 가용 수를 보장합니다. 배포 단위는 이미지 태그라 이전 배포를 다시 실행하면 되돌아갑니다.',
            metric: 'Rolling · Rollback',
          },
          {
            id: 'project',
            title: '프로젝트를 같은 방식으로',
            body: '컴포넌트별 배포 잡과 매니페스트를 프로젝트마다 같은 구조로 두고 새 프로젝트의 운영 준비는 스크립트 한 번으로 끝나게 했습니다.',
            metric: 'GitLab CI',
          },
          {
            id: 'observe',
            title: '관측과 알림',
            body: '앱 에러 로그를 공용 규칙으로 모으고 게이트웨이 오류 급증과 GPU 서버 상태를 알림으로 받습니다.',
            metric: 'Grafana 알림',
          },
        ] satisfies BentoCard[],
        chips: ['K3s', 'Docker Compose', 'Traefik', 'GitLab CI', 'Grafana', 'AWS'],
      },

      ax: {
        num: '02',
        name: 'AX',
        title: 'AGENTIC DEVELOPMENT',
        narrative: '네 분야의 기본기가 모여 닿은 곳 — AI 에이전트가 구현·검증·리뷰를 이어가는 개발 방식을 팀의 절차로 만듭니다.',
        proof: '그 증거 — 직접 설계하고 운영하는 절차와 도구',
        flowTitle: '요청에서 배포 검증까지, 한 바퀴',
        flow: [
          { name: '구현', caption: '작업별 워크트리 격리' },
          { name: '테스트', caption: '완료 기준을 훅으로 확인' },
          { name: '리뷰', caption: '독립 세션의 교차 검수' },
          { name: 'MR', caption: 'AI 리뷰 뒤 사람이 병합' },
          { name: '배포 검증', caption: 'CI 잡 감시 · 롤백 안내' },
        ] satisfies FlowStep[],
        cards: [
          {
            id: 'multi-agent',
            title: '멀티에이전트 개발 절차',
            body: 'Claude Code와 Codex를 총괄·검토·독립 검증 세션으로 나누고 교차 검수와 이견 조정을 거쳐 설계를 결정합니다.',
            metric: 'Claude Code · Codex',
          },
          {
            id: 'verify-reuse',
            title: '검증 결과 재사용',
            body: '코드 변경과 실행 명령을 대조해 입력이 바뀌지 않은 검증은 다시 돌리지 않고 결과를 재사용하는 도구를 만들었습니다.',
            metric: '검증 자동화',
          },
          {
            id: 'hooks',
            title: '훅으로 지키는 규약',
            body: '편집·종료·커밋 시점에 가드를 실행합니다. 리뷰·빌드·검증을 거친 증거가 있어야 작업이 끝납니다.',
            metric: '완료는 증거로',
          },
          {
            id: 'marketplace',
            title: '사내 AI 플러그인 마켓플레이스',
            body: '개발·기획·디자인용 스킬과 에이전트를 플러그인으로 묶어 배포합니다. 개인 프롬프트가 아니라 버전이 있는 팀의 능력으로 설치합니다.',
            metric: '개발 · 기획 · 디자인',
          },
          {
            id: 'mr-review',
            title: 'MR AI 코드리뷰',
            body: 'MR마다 AI가 코드·보안·개인정보 관점으로 리뷰하고 지적 사항을 고친 뒤 사람이 병합합니다.',
            metric: 'GitLab CI',
          },
          {
            id: 'doc-mcp',
            title: '문서 기반 MCP 3종',
            body: '사내 프로젝트 문서를 AI가 검색하고 참조할 수 있도록 MCP 서버로 제공합니다.',
            metric: 'MCP',
          },
        ] satisfies BentoCard[],
        guides: {
          title: '전사 AI 가이드',
          body: 'AI 에이전틱 개발 방식을 가이드 4종, 75개 섹션으로 정리해 사내에 공유했습니다. 개발 직군에는 하네스·훅·리뷰·MR까지의 완료 절차를, 비개발직군에는 git과 Claude 사용법을 설명합니다.',
          items: [
            { name: 'Git', sections: 14, detail: '비개발자를 위한 git·GitLab, MR, AI 리뷰' },
            { name: 'Claude', sections: 17, detail: '모델·컨텍스트·스킬·에이전트·MCP·플러그인' },
            { name: 'AI Development', sections: 23, detail: '하네스·훅·계약 기반 QA·리뷰·MR의 완료 절차' },
            { name: 'AX', sections: 21, detail: '기획·디자인·개발을 하나의 기획 정본으로 잇는 운영 체계' },
          ],
          totalSections: 75,
        },
        messenger: {
          title: '사내 메신저 MCP',
          body: '사내 메신저 MCP를 직접 만들어 개발·기획·디자인이 같은 형식으로 요청·공지·이슈를 주고받게 했습니다. 글을 쓰기 전 확인과 채널 작성 규칙은 서버가 강제합니다.',
          flow: [
            { name: '말로 요청', caption: '채널·유형을 자동으로 고름' },
            { name: '쓰기 전 확인', caption: '사용자가 동의해야 실행' },
            { name: '규칙대로 게시', caption: 'AI 작성 표시를 서버가 붙임' },
          ] satisfies FlowStep[],
          templates: ['요건', '요청', '공지', '회의', '이슈', '배포', '문의', '공유'],
        },
        chips: ['Claude Code · Codex', '멀티에이전트 오케스트레이션', '스킬 · 훅 · 플러그인', 'MCP 서버 구축', 'AI 코드리뷰', '전사 가이드'],
        closing: '기본기 위에 세운 분야 — 여기서 조직의 개발 방식이 바뀝니다.',
      },

      llm: {
        num: '01',
        name: 'LLM · RAG',
        title: 'LOCAL LLM · RAG · LoRA',
        narrative:
          '보험 약관을 근거로 답하는 로컬 LLM·RAG 챗봇을 설계하고 개발합니다. 약관 PDF를 원문 손실 없이 나누는 일부터 검색, 답변 검사, 평가, 모델 서빙까지 직접 만들고 있습니다.',
        lab: {
          hint: '단계를 누르면 멈추고 그 단계를 보여 줍니다.',
          modes: [
            {
              id: 'pipeline',
              tab: '구성',
              title: '약관 PDF에서 근거 있는 답변까지',
              loopLabel: '',
              steps: [
                { name: 'PDF 추출', caption: '회전 쪽 · 깨진 글리프 복원', detail: '회전된 쪽과 깨진 글리프를 복원해 약관 원문을 꺼냅니다.', out: '원문 텍스트' },
                { name: '무손실 청크', caption: '관·조·항 구조 · 원문 대응 감사', detail: '관·조·항 구조로 나누고 추출 원문과 좌표를 대조해 누락·중복이 없는 청크만 색인합니다.', out: '청크' },
                { name: '임베딩', caption: 'KURE-v1 · pgvector', detail: 'KURE-v1로 청크를 벡터로 바꿔 pgvector에 색인합니다.', out: '벡터' },
                { name: '하이브리드 검색', caption: '벡터 + 키워드', detail: '질문이 들어오면 벡터 검색과 키워드 검색을 함께 돌려 근거 후보를 모읍니다.', out: '근거 후보' },
                { name: '리랭크', caption: 'Qwen3-Reranker-4B', detail: 'Qwen3-Reranker-4B로 후보의 순서를 다시 매기고 문맥 토큰 예산 안에서 근거를 고릅니다.', out: '고른 근거' },
                { name: '답변 생성', caption: 'Qwen3.5-9B · llama.cpp', detail: 'llama.cpp로 서빙하는 Qwen3.5-9B가 고른 근거를 받아 답변을 씁니다.', out: '답변 초안' },
                { name: '답변 검사', caption: '근거 인용 · 확정 표현 차단', detail: '답변의 인용을 원문과 대조하고 보장·지급을 확정하는 표현은 막습니다. 근거가 부족하면 결론을 미룹니다.', out: '검사를 거친 답변' },
              ],
            },
            {
              id: 'training',
              tab: '학습',
              title: '답변 모델 LoRA 학습 실험의 한 회차',
              loopLabel: '다음 회차',
              steps: [
                { name: '입력 수집', caption: '실제 앱 입력', detail: '실제 앱에 들어온 입력을 학습 재료로 모읍니다.', out: '앱 입력' },
                { name: '교사 데이터', caption: '입력으로 생성', detail: '모은 입력으로 교사 데이터를 만듭니다.', out: '교사 데이터' },
                { name: '교차 검수', caption: '학습 전 검수', detail: '교사 데이터를 교차 검수한 뒤 학습에 넣습니다.', out: '검수한 데이터' },
                { name: 'QLoRA 학습', caption: '답변 모델 어댑터', detail: '답변 모델에 QLoRA로 어댑터를 학습합니다. 이 과정을 여러 회차 진행했습니다.', out: 'LoRA 어댑터' },
                { name: '블라인드 평가', caption: '일괄 평가로 후보 판정', detail: '후보를 블라인드 일괄 평가에 올려 판정합니다.', out: '판정 결과' },
                { name: '병합 서빙 검증', caption: '어댑터 병합', detail: '어댑터를 병합한 모델을 서빙해 동작을 검증합니다.', out: '병합 모델' },
              ],
            },
          ] satisfies LabMode[],
        },
        evidence: {
          title: '채택 근거',
          lead: '모델과 설정은 평판이 아니라 같은 표본으로 잰 결과를 보고 정했습니다.',
          source: '사내 실험 콘솔 집계 · 2026년 12월 기준',
          adoptedLabel: '채택',
          unmeasured: '미측정',
          tabs: [
            {
              id: 'answer',
              kind: 'bars',
              tab: '답변 모델',
              title: '답변 모델의 양자화와 생각 모드 비교',
              sample: '후보마다 같은 표본',
              metrics: [
                { label: '통과율', unit: '%', max: 100, better: 'high' },
                { label: '값·적용 오류율', unit: '%', max: 4.8, better: 'low' },
                { label: '답변 잘림률', unit: '%', max: 4.8, better: 'low' },
                { label: '지연 P90 · 채택 대비', unit: '%', max: 215, better: 'low' },
              ],
              rows: [
                { label: 'Q4 · 생각 끔', values: [86.7, 4.8, 4.8, 129], adopted: false },
                { label: 'Q8 · 생각 끔', values: [91.5, 2.1, 0.5, 100], adopted: true },
                { label: 'Q4 · 생각 상한 512', values: [87.2, 2.1, 3.7, 110], adopted: false },
                { label: 'Q4 · 생각 상한 2048', values: [87.2, 1.6, 1.6, 215], adopted: false },
              ],
              verdict: 'Q8 · 생각 끔을 채택했습니다. 통과율이 가장 높았고 답변 잘림률과 P90 지연이 가장 낮았습니다.',
            },
            {
              id: 'context',
              kind: 'bars',
              tab: '문맥 크기',
              title: '답변에 넣는 근거 수 비교',
              sample: '설정마다 같은 호출 수',
              metrics: [
                { label: '근거 포함률', unit: '%', max: 100, better: 'high' },
                { label: '평균 지연 · 채택 대비', unit: '%', max: 203, better: 'low' },
              ],
              rows: [
                { label: '기존 설정', values: [75, 88], adopted: false },
                { label: '근거 5개', values: [null, 67], adopted: false },
                { label: '근거 12개', values: [84, 100], adopted: true },
                { label: '근거 16개', values: [85, 138], adopted: false },
                { label: '근거 24개', values: [85, 165], adopted: false },
                { label: '근거 32개', values: [85, 203], adopted: false },
              ],
              verdict: '근거 12개를 채택했습니다. 16개부터는 포함률이 1%p 오르는 데 그쳤고 지연은 계속 늘었습니다.',
            },
            {
              id: 'embedding',
              kind: 'table',
              tab: '임베딩 모델',
              title: '임베딩 후보 4종 검토',
              sample: '점수 비교가 아닌 적합성 검토',
              rows: [
                { label: 'KURE-v1', note: '한국어 특화 모델이고 기존 1024차원 스키마에 맞음', adopted: true },
                { label: 'BGE-M3', note: '같은 계열이라 변환 문제를 함께 가짐', adopted: false },
                { label: 'Qwen3-Embedding-0.6B', note: '한국어 약관 검색 품질 미확인', adopted: false },
                { label: 'Qwen3-Embedding-4B', note: '벡터 차원과 색인 구성을 바꿔야 함', adopted: false },
              ],
              verdict: 'KURE-v1을 채택했습니다. 직접 변환한 모델은 검증 입력에서 원본과 토큰이 일치했고 임베딩 코사인 유사도는 최소 0.99998이었습니다.',
            },
          ] satisfies EvidenceTab[],
        },
        cards: [
          {
            id: 'chunk',
            title: '청크 전략',
            body: '관·조·항 구조와 표제를 판정하고 추출 원문과 좌표 대응을 감사해 누락·중복이 없는 청크만 색인합니다. 양식군을 하나씩 빼고 검증해 특정 양식에 맞춰지는 것을 막습니다.',
            metric: '원문 무손실',
          },
          {
            id: 'serving',
            title: '모델 서빙',
            body: 'GPU 서버에서 llama.cpp로 답변·임베딩·리랭크 모델을 서빙합니다. 직접 변환한 모델은 원본과 토큰·임베딩 유사도·리랭크 순위를 대조해 검증합니다.',
            metric: 'llama.cpp · GGUF',
          },
          {
            id: 'answer',
            title: '검색과 답변 검사',
            body: '벡터·키워드 하이브리드 검색과 리랭크로 근거를 고르고 답변의 인용을 원문과 대조합니다. 보장·지급을 확정하는 표현은 막고 근거가 부족하면 결론을 미룹니다.',
            metric: '근거 인용 검사',
          },
          {
            id: 'eval',
            title: '평가와 관제',
            body: '수집이 쉬는 동안 평가 문항을 실행해 회차별 결과를 기록합니다. 관제 콘솔에서 실험 원장, 평가 매트릭스, GPU 자원과 운영 비용을 함께 봅니다.',
            metric: '평가 실행기 · 관제 콘솔',
          },
          {
            id: 'lora',
            title: '답변 모델 LoRA 학습 실험',
            body: '실제 앱 입력으로 교사 데이터를 만들어 교차 검수하고 QLoRA 학습을 여러 회차 진행했습니다. 후보는 블라인드 일괄 평가로 판정하고 어댑터 병합 서빙까지 검증했습니다.',
            metric: 'QLoRA',
          },
          {
            id: 'migration',
            title: 'Java에서 Python으로',
            body: 'Spring Boot 백엔드를 FastAPI로 옮겼습니다. 기존 동작과 같은 판정이 나오는지 시험으로 확인한 뒤 개발 서버를 교체했습니다.',
            metric: 'FastAPI',
          },
        ] satisfies BentoCard[],
        chips: ['Python · FastAPI', 'React', 'PostgreSQL · pgvector', 'llama.cpp', 'Qwen3.5-9B', 'KURE-v1', 'Qwen3-Reranker-4B', 'QLoRA'],
        closing: '정산 규칙을 코드로 옮기던 경험이, 지금은 약관 답변의 근거를 검증하는 기준이 됩니다.',
      },
    },
  },

  contact: {
    headline: "Let's build the way we build.",
    sub: '함께 조직의 개발 방식을 바꿔볼까요?',
    email: 'hyeonsu1013@naver.com',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hyeonsu-lee-343a3a365/' },
      { label: '포트폴리오 영상', href: 'https://youtu.be/x9tNIu8qSUk' },
    ],
    meta: '이 페이지도 제가 일하는 방식 그대로 — AI 멀티에이전트와 함께 설계하고, 구현하고, 검증했습니다.',
  },
} as const

export type Profile = typeof profile
