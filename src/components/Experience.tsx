import { experience } from '../data/content'
import { FingerprintTag } from './FingerprintTag'
export function Experience() { return <article className="ledger-entry"><div><p className="eyebrow verified-text">✓ VERIFIED EXPERIENCE</p><h2>{experience.role}</h2><p className="utility">{experience.organization.toUpperCase()} · {experience.dates.toUpperCase()}</p></div><p className="serif">{experience.description}</p><FingerprintTag value={experience.fingerprint} /></article> }
