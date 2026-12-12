import { useRef } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

const captions = [
  { k: '01', t: 'Toda matéria parece assim no começo.' },
  { k: '02', t: 'Aí alguém te mostra o caminho: fatorar.' },
  { k: '03', t: 'E você enxerga o que se cancela.' },
  { k: '04', t: 'Pronto. Descomplicou.' },
  { k: '05', t: 'A conta da aula é simples também.' },
]

function Struck({ children }: { children: string }) {
  return (
    <span className="relative inline-block">
      {children}
      <span className="eq-strike absolute left-[-6%] top-1/2 h-[0.09em] w-[112%] origin-left -rotate-[18deg] rounded-full bg-roxo" />
    </span>
  )
}

export function Equation() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      if (prefersReducedMotion()) {
        gsap.set(q('.eq-frac, .eq-result, .eq-cap'), { autoAlpha: 0 })
        gsap.set(q('.eq-class, .eq-cap-4'), { autoAlpha: 1 })
        return
      }
      gsap.set(q('.eq-numB, .eq-result, .eq-class, .eq-cap:not(.eq-cap-0)'), { autoAlpha: 0 })
      gsap.set(q('.eq-strike'), { scaleX: 0 })
      gsap.set(q('.eq-result .marker'), { '--marker-scale': 0 })
      gsap.set(q('.eq-term'), { y: 40, autoAlpha: 0 })

      const cap = (from: number, to: number) => [
        [q(`.eq-cap-${from}`), { autoAlpha: 0, y: -18, duration: 0.4 }],
        [q(`.eq-cap-${to}`), { autoAlpha: 1, y: 0, duration: 0.4, delay: 0.3, startAt: { y: 18 } }],
      ] as const

      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${window.innerHeight * 3.2}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          onUpdate: (st) => {
            const bar = q('.eq-progress')[0] as HTMLElement | undefined
            if (bar) bar.style.transform = `scaleX(${st.progress})`
          },
        },
      })

      const step = (label: string, from: number, to: number) => {
        tl.addLabel(label)
        cap(from, to).forEach(([t, v]) => tl.to(t, v, label))
      }

      tl.to({}, { duration: 0.3 })
      // 1 → fatorar
      step('fatora', 0, 1)
      tl.to(q('.eq-numA'), { autoAlpha: 0, yPercent: -40, duration: 0.6 }, 'fatora')
        .fromTo(q('.eq-numB'), { yPercent: 40 }, { autoAlpha: 1, yPercent: 0, duration: 0.6 }, 'fatora+=0.15')
      // 2 → riscar
      step('risca', 1, 2)
      tl.to(q('.eq-strike'), { scaleX: 1, duration: 0.6, stagger: 0.15, ease: 'power2.out' }, 'risca')
        .to(q('.eq-cancel'), { opacity: 0.28, duration: 0.4 }, 'risca+=0.5')
      // 3 → colapsa em x + 3
      step('colapsa', 2, 3)
      tl.to(q('.eq-frac'), { scale: 0.6, autoAlpha: 0, filter: 'blur(6px)', duration: 0.6 }, 'colapsa')
        .fromTo(q('.eq-result'), { scale: 1.25 }, { scale: 1, autoAlpha: 1, duration: 0.7, ease: 'expo.out' }, 'colapsa+=0.3')
        .to(q('.eq-result .marker'), { '--marker-scale': 1, duration: 0.5 }, 'colapsa+=0.75')
      tl.to({}, { duration: 0.4 })
      // 4 → equação da aula
      step('aula', 3, 4)
      tl.to(q('.eq-result'), { yPercent: -60, autoAlpha: 0, duration: 0.6 }, 'aula')
        .set(q('.eq-class'), { autoAlpha: 1 }, 'aula+=0.2')
        .to(q('.eq-term'), { y: 0, autoAlpha: 1, stagger: 0.12, duration: 0.6, ease: 'expo.out' }, 'aula+=0.25')
      tl.to({}, { duration: 0.6 })
    },
    { scope: root },
  )

  return (
    <section id="aula" ref={root} className="paper-grid relative flex min-h-svh flex-col overflow-hidden" aria-labelledby="aula-title">
      <div className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col px-5 pt-24 md:px-8 md:pt-28">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-roxo-texto">A aula, em uma equação</p>
            <h2 id="aula-title" className="relative mt-3 h-[2.3em] w-[min(80vw,24ch)] font-display text-[clamp(1.5rem,3vw,2.4rem)] font-bold leading-[1.1] tracking-[-0.02em]">
              {captions.map((c, i) => (
                <span key={c.k} className={`eq-cap eq-cap-${i} absolute inset-x-0 top-0`}>
                  {c.t}
                </span>
              ))}
            </h2>
          </div>
          <span className="math hidden shrink-0 text-xl text-ink-soft md:block" aria-hidden="true">
            passo a passo ↓
          </span>
        </div>

        <div className="relative flex flex-1 items-center justify-center pb-16" aria-hidden="true">
          {/* fração */}
          <div className="eq-frac math absolute flex flex-col items-center text-[clamp(2.8rem,9vw,8.5rem)] font-medium leading-none">
            <div className="relative grid place-items-center px-[0.2em] pb-[0.15em]">
              <span className="eq-numA col-start-1 row-start-1">x² − 9</span>
              <span className="eq-numB col-start-1 row-start-1 whitespace-nowrap">
                <span className="eq-cancel inline-block">
                  <Struck>(x − 3)</Struck>
                </span>
                (x + 3)
              </span>
            </div>
            <span className="block h-[0.07em] w-full rounded-full bg-ink" />
            <div className="pt-[0.15em]">
              <span className="eq-cancel inline-block">
                <Struck>(x − 3)</Struck>
              </span>
            </div>
          </div>

          {/* resultado */}
          <div className="eq-result math absolute text-[clamp(3.4rem,12vw,11rem)] font-medium leading-none">
            <span className="marker">x + 3</span>
          </div>

          {/* equação da aula */}
          <div className="eq-class absolute inset-x-0 grid grid-cols-[auto_auto_auto] items-start justify-center gap-x-[0.35em] gap-y-6 text-[clamp(2.6rem,9vw,8rem)] sm:grid-cols-[auto_auto_auto_auto_auto]">
            <Term n="3h" label="de teoria e exercícios" />
            <Op>+</Op>
            <Term n="1h" label="de plantão de dúvidas" />
            <Op className="max-sm:col-span-3 max-sm:-my-3">=</Op>
            <Term n="4h" label="de matemática descomplicada, por aula" accent className="max-sm:col-span-3" />
          </div>
        </div>
      </div>
      <div className="h-1.5 w-full bg-ink/10">
        <div className="eq-progress h-full w-full origin-left scale-x-0 bg-roxo" />
      </div>

      {/* versão textual para leitores de tela */}
      <p className="sr-only">
        Exemplo: x ao quadrado menos 9, dividido por x menos 3, fatorado vira x menos 3 vezes x mais 3 sobre x menos 3, e simplifica para x mais 3.
        Cada aula tem 3 horas de teoria e exercícios mais 1 hora de plantão de dúvidas.
      </p>
    </section>
  )
}

function Op({ children, className = '' }: { children: string; className?: string }) {
  return <span className={`eq-term math self-start text-center leading-none text-ink-soft ${className}`}>{children}</span>
}

function Term({ n, label, accent, className = '' }: { n: string; label: string; accent?: boolean; className?: string }) {
  return (
    <span className={`eq-term flex flex-col items-center ${className}`}>
      <span className={`math leading-none font-medium ${accent ? 'text-roxo-texto' : ''}`}>{accent ? <span className="marker">{n}</span> : n}</span>
      <svg viewBox="0 0 200 20" preserveAspectRatio="none" className="mt-2 h-4 w-full text-roxo" aria-hidden="true">
        <path d="M2 2 Q2 10 20 10 H88 Q100 10 100 18 Q100 10 112 10 H180 Q198 10 198 2" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="mt-2 max-w-[13ch] text-center font-display text-[clamp(0.85rem,1.3vw,1.1rem)] font-semibold leading-tight tracking-normal">
        {label}
      </span>
    </span>
  )
}
