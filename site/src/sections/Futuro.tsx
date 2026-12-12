import { useRef } from 'react'
import { Radical } from '../components/ui'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap'

export function Futuro() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const split = SplitText.create('.futuro-p', { type: 'words' })
      gsap.fromTo(
        split.words,
        { opacity: 0.18 },
        { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.futuro-p', start: 'top 80%', end: 'bottom 55%', scrub: true } },
      )
      gsap.from('.futuro-line', {
        yPercent: 100,
        stagger: 0.1,
        duration: 1.1,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 65%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="relative overflow-hidden bg-ink py-28 text-paper md:py-40" aria-labelledby="futuro-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <h2 id="futuro-title" className="display text-[clamp(3.4rem,11vw,10.5rem)] font-extrabold">
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="futuro-line block">O seu</span>
          </span>
          <span className="block overflow-hidden pb-[0.12em] pt-[0.1em]">
            <span className="futuro-line block text-lilas">
              <Radical draw="scroll" trigger="#futuro-title" color="var(--color-marker)">
                futuro
              </Radical>
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.04em]">
            <span className="futuro-line block">
              me interessa<span className="text-laranja">!</span>
            </span>
          </span>
        </h2>

        <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-[1fr_1.3fr] md:items-end">
          <p className="math text-2xl text-marker md:text-3xl">— Prof. Manim</p>
          <p className="futuro-p max-w-[36rem] text-[clamp(1.2rem,2vw,1.6rem)] leading-snug">
            Aula boa não é a que termina no horário. É a que termina com você entendendo. Por isso cada encontro tem uma hora só pra
            dúvida, e a turma é pequena o bastante pra ninguém se esconder no fundo da sala.
          </p>
        </div>
      </div>
    </section>
  )
}
