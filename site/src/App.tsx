import { useEffect } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { Marquee, Stats } from './sections/Stats'
import { Equation } from './sections/Equation'
import { Futuro } from './sections/Futuro'
import { Vagas } from './sections/Vagas'
import { Professor } from './sections/Professor'
import { CtaFinal, Footer } from './sections/Final'

export default function App() {
  useEffect(() => {
    // recalcula posições depois que fontes e imagens carregam
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
  }, [])

  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Marquee />
        <Stats />
        <Equation />
        <Futuro />
        <Vagas />
        <Professor />
        <CtaFinal />
      </main>
      <Footer />
    </>
  )
}
