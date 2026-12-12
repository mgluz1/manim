import { useRef } from 'react'
import { Arrow, BrandDots, BrandRing, Polaroid, Radical, WhatsIcon } from '../components/ui'
import { contato, professor } from '../data/content'
import { gsap, SplitText, useGSAP, prefersReducedMotion } from '../lib/gsap'

const chips = [
  { t: 'x²', x: '86%', y: '-3%', depth: 0.8, cls: 'bg-roxo text-white' },
  { t: 'Σ', x: '94%', y: '52%', depth: 1.8, cls: 'bg-paper' },
  { t: 'ƒ(x)', x: '-9%', y: '48%', depth: 1.1, cls: 'bg-lilas' },
]

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      const split = SplitText.create('.hero-title', { type: 'lines', mask: 'lines', linesClass: 'pb-[0.06em]' })
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from('.hero-eyebrow', { y: 16, autoAlpha: 0, duration: 0.7 })
        .from(split.lines, { yPercent: 110, duration: 1, stagger: 0.08 }, 0.1)
        .fromTo('.hero-title .marker', { '--marker-scale': 0 }, { '--marker-scale': 1, duration: 0.8, ease: 'power3.inOut' }, 0.55)
        .from('.hero-sub, .hero-ctas > *, .hero-seats', { y: 22, autoAlpha: 0, duration: 0.8, stagger: 0.06 }, 0.6)
        .from('.hero-shape', { scale: 0.6, autoAlpha: 0, duration: 1, stagger: 0.08 }, 0.2)
        .from('.hero-photo', { y: 80, rotate: 8, autoAlpha: 0, duration: 1.2 }, 0.3)
        .from('.hero-note', { scale: 0.4, rotate: -30, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)' }, 1.1)
        .from('.hero-chip', { scale: 0, autoAlpha: 0, duration: 0.6, stagger: 0.06, ease: 'back.out(2.2)' }, 0.9)

      // movimento ambiente
      gsap.utils.toArray<HTMLElement>('.hero-chip-inner').forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 10 : -10, rotate: i % 2 ? 6 : -6, duration: 3 + i * 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' })
      })

      // parallax com o cursor (só em ponteiro fino)
      if (!window.matchMedia('(pointer: fine)').matches) return
      const layers = gsap.utils.toArray<HTMLElement>('[data-depth]').map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' }),
        y: gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' }),
      }))
      const move = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5
        const ny = e.clientY / window.innerHeight - 0.5
        layers.forEach((l) => {
          l.x(nx * 26 * l.d)
          l.y(ny * 20 * l.d)
        })
      }
      window.addEventListener('pointermove', move)
      return () => window.removeEventListener('pointermove', move)
    },
    { scope: root },
  )

  return (
    <section id="topo" ref={root} className="paper-grid relative overflow-hidden pb-16 pt-[112px] md:pb-24 md:pt-[136px]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10 [&>*]:min-w-0">
        <div>
          <p className="hero-eyebrow mb-7 inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-paper px-3.5 py-1.5 text-[13px] font-semibold uppercase tracking-[0.12em]">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inset-0 animate-ping rounded-full bg-verde opacity-60 motion-reduce:hidden" />
              <span className="relative h-2.5 w-2.5 rounded-full bg-verde" />
            </span>
            Preparatório Pré-Vestibular
          </p>

          <h1 className="hero-title display text-[clamp(2.5rem,10.8vw,5.3rem)] lg:text-[clamp(3rem,5.6vw,5.3rem)] font-extrabold">
            <span className="marker">Descomplicando</span>
            <br />a{' '}
            <Radical draw="load" delay={0.9} color="var(--color-roxo)">
              Matemática.
            </Radical>
          </h1>

          <p className="hero-sub mt-8 max-w-[34rem] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-ink-soft">
            Aulas presenciais com <strong className="font-semibold text-ink">3 horas de teoria e exercícios</strong> e{' '}
            <strong className="font-semibold text-ink">1 hora de plantão de dúvidas</strong>. Matemática explicada até fazer sentido, em{' '}
            {contato.cidade.replace(' - ', ', ')}.
          </p>

          <div className="hero-ctas mt-9 flex flex-wrap items-center gap-x-7 gap-y-7">
            <a href={contato.whatsappHref} target="_blank" rel="noopener" className="btn-solid bg-verde px-6 py-4 text-lg text-ink">
              <WhatsIcon />
              Garanta sua vaga agora
            </a>
            <a href="#aula" className="group inline-flex items-center gap-2 font-display text-[17px] font-semibold">
              Ver como é a aula
              <Arrow className="h-5 w-5 rotate-90 transition-transform group-hover:translate-y-1" />
            </a>
          </div>

          <div className="hero-seats mt-10 flex items-center gap-4">
            <div className="grid grid-cols-10 gap-1" aria-hidden="true">
              {Array.from({ length: 20 }, (_, i) => (
                <span key={i} className="h-2.5 w-2.5 rounded-[3px] bg-roxo" />
              ))}
            </div>
            <p className="text-[15px] font-medium">
              Apenas <span className="math text-xl font-semibold text-roxo-texto">20</span> vagas por turma
            </p>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:max-w-none">
          {/* bloco roxo e formas da arte */}
          <div data-depth="0.15" aria-hidden="true" className="hero-shape absolute inset-y-[6%] left-[14%] right-[-6%] rounded-[28px] bg-roxo" />
          <div data-depth="0.6" className="hero-shape absolute -left-[6%] -top-[5%] w-[28%]">
            <BrandRing className="w-full" />
          </div>
          <div data-depth="0.9" className="hero-shape absolute bottom-[10%] right-[-2%] text-[13px] md:text-[15px]">
            <BrandDots />
          </div>

          <div data-depth="0.35" className="hero-photo relative mx-auto w-[80%] rotate-[2.5deg]">
            <Polaroid
              src="/fotos/professor.webp"
              width={900}
              height={1125}
              eager
              position="50% 20%"
              alt={`${professor.titulo} ${professor.nome}, o Professor Manim, segurando um livro numa sala de aula com cadeiras roxas e verdes`}
            />
          </div>

          <div data-depth="1" className="hero-note absolute -bottom-8 -left-2 w-[44%] -rotate-[7deg] rounded-[4px] bg-verde p-4 shadow-[6px_8px_0_rgb(36_17_63)] md:-left-4">
            <p className="display text-[clamp(1.15rem,2vw,1.6rem)] font-extrabold leading-[1.02]">O seu futuro me interessa!</p>
          </div>

          {chips.map((c) => (
            <div key={c.t} data-depth={c.depth} className="hero-chip absolute" style={{ left: c.x, top: c.y }}>
              <span
                className={`hero-chip-inner math grid h-14 min-w-14 place-items-center rounded-2xl border-2 border-ink px-3 text-2xl font-semibold shadow-[3px_3px_0_rgb(36_17_63)] md:h-16 md:min-w-16 md:text-3xl ${c.cls}`}
              >
                {c.t}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
