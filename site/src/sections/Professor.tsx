import { BrandRing, Confirm, Polaroid } from '../components/ui'
import { bio, contato, professor } from '../data/content'

const ficha: { k: string; v: React.ReactNode }[] = [
  { k: 'Nome', v: professor.nome },
  { k: 'Formação', v: <>Mestre ({professor.titulo}) <Confirm>área do mestrado</Confirm></> },
  { k: 'Especialidade', v: 'Matemática para vestibulares e concursos' },
  { k: 'Aulas', v: `Presenciais, em ${contato.cidade}` },
  { k: 'Endereço', v: <Confirm>endereço da unidade</Confirm> },
]

export function Professor() {
  return (
    <section id="professor" className="paper-grid relative overflow-hidden py-24 md:py-36" aria-labelledby="prof-title">
      <div className="mx-auto grid max-w-[1240px] items-center gap-16 px-5 md:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24 [&>*]:min-w-0">
        <div className="relative mx-auto w-full max-w-[400px]">
          <BrandRing className="absolute -left-10 -top-10 w-32 md:w-40" />
          <Polaroid
            src="/fotos/recepcao.webp"
            width={820}
            height={960}
            position="50% 40%"
            alt={`Porta de vidro da sala com o logo Professor Manim e a inscrição Matemática, ${professor.titulo} ${professor.nome.replace('Honório', 'H.')}`}
            className="relative -rotate-[3deg]"
            tape="var(--color-roxo)"
            caption="“Transformando dúvidas em aprovações.”"
          />
        </div>

        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-roxo-texto">Quem ensina</p>
          <h2 id="prof-title" className="display mt-4 text-[clamp(2.6rem,5.5vw,4.8rem)] font-extrabold">
            Professor Manim
          </h2>
          <p className="mt-3 font-display text-lg font-semibold text-ink-soft">
            {professor.titulo} {professor.nome}
          </p>
          <p className="math mt-5 max-w-[28ch] text-[clamp(1.6rem,2.6vw,2.2rem)] leading-tight text-roxo-texto">{bio.lema}.</p>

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
