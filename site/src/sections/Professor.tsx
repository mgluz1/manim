import { Confirm, Polaroid } from '../components/ui'
import { bio, contato } from '../data/content'

const ficha: { k: string; v: React.ReactNode }[] = [
  { k: 'Especialidade', v: 'Matemática para vestibulares e concursos' },
  { k: 'Aulas', v: `Presenciais, em ${contato.cidade}` },
  { k: 'Formação', v: <Confirm>formação e títulos</Confirm> },
  { k: 'Experiência', v: <Confirm>anos de sala de aula / aprovações</Confirm> },
  { k: 'Endereço', v: <Confirm>endereço da unidade</Confirm> },
]

export function Professor() {
  return (
    <section id="professor" className="paper-grid py-24 md:py-36" aria-labelledby="prof-title">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 [&>*]:min-w-0">
        <div className="relative mx-auto w-full max-w-[380px]">
          <Polaroid
            src="/professor.png"
            alt="Professor Manim"
            className="-rotate-[3deg]"
            tape="var(--color-laranja)"
            caption="“Transformando dúvidas em aprovações.”"
          />
        </div>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-roxo">Quem ensina</p>
          <h2 id="prof-title" className="display mt-4 text-[clamp(2.6rem,5.5vw,4.8rem)] font-extrabold">
            Professor Manim
          </h2>
          <p className="math mt-5 max-w-[28ch] text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-roxo">{bio.lema}.</p>

          <dl className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
            {ficha.map((f) => (
              <div key={f.k} className="grid grid-cols-[8.5rem_1fr] gap-4 py-4 md:grid-cols-[11rem_1fr]">
                <dt className="font-display text-sm font-bold uppercase tracking-[0.1em] text-ink-soft">{f.k}</dt>
                <dd className="min-w-0 text-[17px]">{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
