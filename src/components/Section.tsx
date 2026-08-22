import type { ReactNode } from 'react'
import { MarginRule } from './MarginRule'

export function Section({ number, label, id, children }: { number: string; label: string; id: string; children: ReactNode }) {
  return <section id={id}><MarginRule number={number} /><div className="section-content"><p className="section-label">{label}</p>{children}</div></section>
}
