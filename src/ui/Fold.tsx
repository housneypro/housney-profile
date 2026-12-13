import { useState, type ReactNode } from 'react'

/** 제목만 보이고, 마우스를 올리거나 누르면 설명이 펼쳐진다. 설명은 접혀 있어도 문서 안에 남는다. */
export function Fold({ title, children }: { title: ReactNode; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div data-fold data-open={open} className="fold-host">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(o => !o)}
        className="flex w-full items-baseline justify-between gap-4 text-left"
      >
        {title}
        <span aria-hidden="true" className="font-mono text-lg leading-none text-mesh-muted">
          {open ? '−' : '+'}
        </span>
      </button>
      <div className="fold">
        <div>{children}</div>
      </div>
    </div>
  )
}
