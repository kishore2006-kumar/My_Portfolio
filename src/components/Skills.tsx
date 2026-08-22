import { skills } from '../data/content'
export function Skills() { return <div className="manifest">{Object.entries(skills).map(([group, items]) => <div className="manifest-row" key={group}><h3>{group}</h3><p>{items.map((item, index) => <span key={item}><b>{String(index + 1).padStart(2, '0')}</b>{item}</span>)}</p></div>)}</div> }
