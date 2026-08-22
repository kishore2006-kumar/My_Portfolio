import { useEffect, useRef, useState } from 'react'
import { education } from '../data/content'
import { FingerprintTag } from './FingerprintTag'

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null); const [visible, setVisible] = useState<number[]>([])
  useEffect(() => { const nodes = ref.current?.querySelectorAll<HTMLElement>('[data-node]'); if (!nodes) return; const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { const index = Number((entry.target as HTMLElement).dataset.node); setVisible((current) => [...new Set([...current, index])]) } }), { threshold: 0.5 }); nodes.forEach((node) => observer.observe(node)); return () => observer.disconnect() }, [])
  return <div className="timeline" ref={ref}>{education.map((item, index) => <div className="timeline-item" data-node={index} key={`${item.year}-${item.label}`}><span className={`node ${item.status} ${visible.includes(index) ? 'is-visible' : ''}`} aria-hidden="true" /><p><b>{item.year}</b>{item.label}<em className={item.status}>{item.status === 'done' ? 'VERIFIED' : 'IN PROGRESS'}</em>{item.fingerprint && <FingerprintTag value={item.fingerprint} />}</p></div>)}</div>
}
