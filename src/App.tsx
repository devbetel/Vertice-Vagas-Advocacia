import { Footer } from './components/layout/Footer'
import { Header } from './components/layout/Header'
import { AosProvider } from './components/motion/AosProvider'
import { ScrollProgress } from './components/motion/ScrollProgress'
import { Contact } from './components/sections/Contact'
import { Faq } from './components/sections/Faq'
import { FinalCta } from './components/sections/FinalCta'
import { Hero } from './components/sections/Hero'
import { Insights } from './components/sections/Insights'
import { Manifesto } from './components/sections/Manifesto'
import { Method } from './components/sections/Method'
import { Panorama } from './components/sections/Panorama'
import { Partners } from './components/sections/Partners'
import { Practice } from './components/sections/Practice'

export default function App() {
  return (
    <AosProvider>
      <a href="#conteudo" className="skip-link">
        Ir para o conteúdo
      </a>

      <ScrollProgress />
      <Header />

      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Hero />
        <Manifesto />
        <Practice />
        <Panorama />
        <Method />
        <Partners />
        <Insights />
        <Faq />
        <Contact />
        <FinalCta />
      </main>

      <Footer />
      <div className="grain" aria-hidden="true" />
    </AosProvider>
  )
}
