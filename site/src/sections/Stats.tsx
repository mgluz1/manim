import { useRef } from 'react'
import { fatos, marquee } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

export function Marquee() {
  const items = [...marquee, ...marquee]
  return (
    <div className="overflow-hidden border-y-2 border-ink bg-ink py-4 text-paper" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} className={`${i % 2 ? 'math text-marker' : 'display font-bold'} text-2xl md:text-3xl`}>
            {t}
            <span className="ml-10 text-laranja">✳</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Stats() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
        const end = Number(el.dataset.count)
        const obj = { v: 0 }
        gsap.to(obj, {
          v: end,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          onUpdate: () => (el.textContent = String(Math.round(obj.v))),
        })
      })
      gsap.from('.stat', {
        y: 30,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
        scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-label="A turma em números" className="bg-paper">
      <dl className="mx-auto grid max-w-[1240px] grid-cols-2 px-5 md:px-8 lg:grid-cols-4">
        {fatos.map((f, i) => (
          <div
            key={f.titulo}
            className={`stat border-ink/15 py-10 pr-4 md:py-14 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b lg:border-b-0' : ''} ${
              i === 1 ? 'lg:border-r' : ''
            } ${i % 2 === 1 ? 'pl-5 md:pl-8' : ''} ${i === 2 ? 'lg:pl-8' : ''}`}
          >
            <dt className="sr-only">{f.titulo}</dt>
            <dd>
              <span className="math block text-[clamp(3.2rem,6vw,5.2rem)] font-medium leading-none text-roxo">
                <span data-count={f.valor}>{f.valor}</span>
                {f.sufixo}
              </span>
              <span className="mt-3 block font-display text-lg font-bold leading-tight">{f.titulo}</span>
              <span className="mt-1 block text-[15px] text-ink-soft">{f.nota}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
