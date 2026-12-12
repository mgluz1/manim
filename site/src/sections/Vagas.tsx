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
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-roxo">Turmas pequenas, de propósito</p>
          <h2 id="vagas-title" className="display mt-4 text-[clamp(2.6rem,5.5vw,4.8rem)] font-extrabold">
            Apenas <span className="marker [--marker-color:var(--color-laranja-claro)]">20 vagas</span> por turma.
          </h2>
          <p className="mt-6 max-w-[32rem] text-lg leading-relaxed text-ink-soft">
            Com vinte alunos, o professor sabe o seu nome, a sua dúvida e o ponto exato em que você trava. É isso que turma grande nenhuma
            consegue fazer.
          </p>
          <a href={contato.whatsappHref} target="_blank" rel="noopener" className="btn-solid mt-9 bg-laranja px-6 py-4 text-lg text-ink">
            <WhatsIcon />
            Reservar a minha cadeira
          </a>
        </div>

        <div className="seats rounded-[20px] border-2 border-ink bg-white p-6 shadow-[8px_8px_0_rgb(36_17_63)] md:p-9">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-ink-soft">Mapa da sala</span>
            <span className="rounded-md border-2 border-ink bg-marker px-2 py-0.5 font-display text-xs font-bold">Lousa</span>
          </div>
          <ol className="grid grid-cols-5 gap-3 md:gap-4" aria-label="20 cadeiras por turma">
            {Array.from({ length: 20 }, (_, i) => (
              <li
                key={i}
                className="seat math grid aspect-square place-items-center rounded-xl border-2 border-ink bg-lilas text-xl transition-colors hover:bg-marker font-medium md:text-2xl"
              >
                {i + 1}
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-soft">
            Ilustração. Vagas restantes na sua turma: só pelo WhatsApp.
          </p>
        </div>
      </div>
    </section>
  )
}
