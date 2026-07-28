import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'
import { Ecosystem } from './sections/Ecosystem'
import { Hero } from './sections/Hero'
import { Roadmap } from './sections/Roadmap'
import { TokenInfo } from './sections/TokenInfo'
import { ProjectPaper } from './sections/ProjectPaper'
import { HowToBuy } from './sections/HowToBuy'
import { Community } from './sections/Community'
import { FinalCTA } from './sections/FinalCTA'
import { Vision } from './sections/Vision'

export default function App() {
  return (
    <>
      <a
        href="#hero"
        style={{
          position: 'absolute',
          left: '-9999px',
          top: '1rem',
          zIndex: 9999,
          backgroundColor: 'var(--green-primary)',
          color: '#0a1a06',
          padding: '0.5rem 1rem',
          fontWeight: 600,
          borderRadius: '4px',
          fontSize: '0.875rem',
        }}
        onFocus={e => { (e.currentTarget as HTMLAnchorElement).style.left = '1rem' }}
        onBlur={e => { (e.currentTarget as HTMLAnchorElement).style.left = '-9999px' }}
      >
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <Vision />
        <Ecosystem />
        <Roadmap />
        <TokenInfo />
        <ProjectPaper />
        <HowToBuy />
        <Community />
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}
