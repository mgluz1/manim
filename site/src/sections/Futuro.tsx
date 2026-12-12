import { useRef } from 'react'
import { BrandDots, Radical } from '../components/ui'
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
      gsap.fromTo(
        '.futuro-img',
        { scale: 1.18, yPercent: -6 },
        { scale: 1, yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.futuro-photo', start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.from('.futuro-photo', {
        clipPath: 'inset(18% 10% 18% 10% round 28px)',
        duration: 1.3,
        ease: 'expo.out',
        scrollTrigger: { trigger: '.futuro-photo', start: 'top 85%', once: true },
      })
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
              me interessa<span className="text-verde">!</span>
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

        <figure className="relative mt-20 md:mt-28">
          <div className="futuro-photo relative aspect-[3/2] overflow-hidden rounded-[28px] md:aspect-[16/8]" style={{ clipPath: 'inset(0 0 0 0 round 28px)' }}>
            <img
              src="/fotos/aula.webp"
              width={1440}
              height={960}
              loading="lazy"
              decoding="async"
              alt="Professor Manim explicando no quadro, cheio de contas, para alunos sentados em cadeiras roxas e verdes"
              className="futuro-img h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <BrandDots className="absolute -bottom-5 right-6 text-[14px] md:-bottom-7 md:right-10 md:text-[20px]" />
          <figcaption className="math mt-6 text-lg text-lilas">Aula de verdade: quadro cheio, turma pequena, dúvida respondida na hora.</figcaption>
        </figure>
      </div>
    </section>
  )
}
