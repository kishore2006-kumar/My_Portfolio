import { profile } from '../data/content'
import { MarginRule } from './MarginRule'
import portrait from '../assets/kishore-portrait.png'

export function Hero() {
  return <header className="hero" aria-labelledby="site-title"><MarginRule number="00" /><div className="hero-content"><div className="hero-copy"><p className="eyebrow">PORTFOLIO / 2026</p><h1 id="site-title">Kishore<br />Kumar T R</h1><div className="boot-log" aria-label="Current status"><span>STATUS: ACTIVE</span><span>DEGREE: {profile.degree.toUpperCase()}</span><span>DIRECTION: {profile.direction.toUpperCase()}</span><span>INTERESTS: {profile.interests.toUpperCase()}</span></div></div><figure className="portrait"><img src={portrait} alt="Kishore Kumar T R wearing a dark blazer and white shirt" /></figure></div></header>
}
