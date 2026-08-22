import { certifications } from '../data/content'
export function Certifications() { return <ul className="certifications">{certifications.map((cert) => <li key={cert.name}><span>✓</span><p><a href={cert.url} target="_blank" rel="noreferrer">{cert.name}</a>{cert.date && <small>{cert.date.toUpperCase()}</small>}</p></li>)}</ul> }
