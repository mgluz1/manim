import { useRef } from 'react'
import { WhatsIcon } from '../components/ui'
import { contato } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

export function Vagas() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.seat', {
        scale: 0.3,
        autoAlpha: 0,
        rotate: -20,
        stagger: { each: 0.045, from: 'start' },
        duration: 0.55,
        ease: 'back.out(2)',
        scrollTrigger: { trigger: '.seats', start: 'top 80%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="vagas" ref={root} className="bg-paper py-24 md:py-36" aria-labelledby="vagas-title">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 [&>*]:min-w-0 px-5 md:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-roxo-texto">Turmas pequenas, de propósito</p>
          <h2 id="vagas-title" className="display mt-4 text-[clamp(2.6rem,5.5vw,4.8rem)] font-extrabold">
            Apenas <span className="marker">20 vagas</span> por turma.
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-ink-soft">
            Com vinte alunos, o professor sabe o seu nome, a sua dúvida e o ponto exato em que você trava. É isso que turma grande nenhuma
            consegue fazer.
          </p>
          <a href={contato.whatsappHref} target="_blank" rel="noopener" className="btn-solid mt-9 bg-verde px-6 py-4 text-lg text-ink">
            <WhatsIcon />
            Reservar a minha cadeira
          </a>
        </div>

        <div className="relative pb-24 md:pb-10 lg:pr-10">
          <figure className="overflow-hidden rounded-[24px] border-2 border-ink">
            <img
              src="/fotos/sala.webp"
              width={1440}
              height={960}
              loading="lazy"
              decoding="async"
              alt="Sala de aula vazia do Professor Manim, com cadeiras roxas, verdes e cinzas"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
          <div className="seats absolute -bottom-2 right-0 w-[78%] rounded-[18px] border-2 border-ink bg-white p-4 shadow-[8px_8px_0_rgb(36_17_63)] sm:w-[60%] md:-bottom-14 md:-right-2 md:p-5 lg:-right-6">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-xs font-bold uppercase tracking-[0.14em] text-ink-soft">Mapa da turma</span>
              <span className="math text-lg font-semibold text-roxo-texto">20 cadeiras</span>
            </div>
            <ol className="grid grid-cols-10 gap-1.5" aria-label="20 cadeiras por turma">
              {Array.from({ length: 20 }, (_, i) => (
                <li
                  key={i}
                  className={`seat aspect-square rounded-[5px] border-[1.5px] border-ink ${(i + Math.floor(i / 10)) % 2 ? 'bg-verde' : 'bg-roxo'}`}
                >
                  <span className="sr-only">Cadeira {i + 1}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
