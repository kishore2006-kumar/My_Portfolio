import { About } from './components/About'
import { Certifications } from './components/Certifications'
import { Contact } from './components/Contact'
import { Experience } from './components/Experience'
import { Hero } from './components/Hero'
import { Projects } from './components/Projects'
import { Section } from './components/Section'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'

export default function App() {
  return <main><Hero /><Section number="01" label="About" id="about"><About /></Section><Section number="02" label="Engineering Journey" id="journey"><Timeline /></Section><Section number="03" label="Experience" id="experience"><Experience /></Section><Section number="04" label="Projects" id="projects"><Projects /></Section><Section number="05" label="Toolchain" id="toolchain"><Skills /></Section><Section number="06" label="Certifications" id="certifications"><Certifications /></Section><Section number="07" label="Contact" id="contact"><Contact /></Section></main>
}
