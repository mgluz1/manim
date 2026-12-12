import { Logo, WhatsIcon, Arrow } from '../components/ui'
import { contato } from '../data/content'

export function CtaFinal() {
  return (
    <section className="relative overflow-hidden bg-laranja py-24 md:py-32" aria-labelledby="cta-title">
      <span
        aria-hidden="true"
        className="math pointer-events-none absolute -right-[0.08em] -top-[0.2em] select-none text-[clamp(18rem,40vw,36rem)] font-semibold leading-none text-ink/[0.08]"
      >
        20
      </span>
      <div className="relative mx-auto max-w-[1240px] px-5 md:px-8">
        <p className="font-display text-sm font-bold uppercase tracking-[0.16em]">Pré-Vestibular · aulas presenciais</p>
        <h2 id="cta-title" className="display mt-5 max-w-[12ch] text-[clamp(3rem,8vw,7rem)] font-extrabold">
          Garanta sua vaga agora!
        </h2>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <a
            href={contato.whatsappHref}
            target="_blank"
            rel="noopener"
            className="btn-solid bg-ink px-7 py-4 text-lg text-paper [--shadow:var(--color-paper)]"
            style={{ ['--shadow' as string]: '#fbf7ee' }}
          >
            <WhatsIcon />
            Chamar no WhatsApp<span className="hidden sm:inline"> · {contato.whatsappLabel}</span>
          </a>
          <a href={contato.instagramHref} target="_blank" rel="noopener" className="group inline-flex items-center gap-2 font-display text-lg font-bold">
            {contato.instagramHandle}
            <Arrow className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-paper">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-10 px-5 md:flex-row md:items-end md:justify-between md:px-8">
        <div className="text-[18px]">
          <Logo tone="paper" />
          <p className="mt-5 max-w-xs text-sm text-paper/70">Descomplicando a Matemática. Preparatório Pré-Vestibular em {contato.cidade}.</p>
        </div>
        <ul className="grid gap-2 text-[15px] text-paper/85">
          <li>
            <a className="hover:text-marker" href={contato.whatsappHref} target="_blank" rel="noopener">
              WhatsApp {contato.whatsappLabel}
            </a>
          </li>
          <li>
            <a className="hover:text-marker" href={contato.instagramHref} target="_blank" rel="noopener">
              Instagram {contato.instagramHandle}
            </a>
          </li>
          <li>{contato.site}</li>
        </ul>
        <p className="text-xs text-paper/50">© {new Date().getFullYear()} Professor Manim</p>
      </div>
    </footer>
  )
}
