import { useEffect, useState } from 'react'
import { Logo, WhatsIcon } from '../components/ui'
import { contato } from '../data/content'

const links = [
  { href: '#aula', label: 'Como é a aula' },
  { href: '#vagas', label: 'Turmas' },
  { href: '#professor', label: 'O professor' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
        scrolled ? 'bg-paper/95 shadow-[0_1px_0_rgb(36_17_63/0.12)]' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between px-5 md:px-8">
        <a href="#topo" className="text-[15px]" aria-label="Professor Manim, início">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-[15px] font-medium text-ink-soft transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={contato.whatsappHref} target="_blank" rel="noopener" className="btn-solid bg-laranja px-4 py-2.5 text-[15px] text-ink">
          <WhatsIcon className="h-[18px] w-[18px]" />
          <span className="hidden sm:inline">Quero minha vaga</span>
          <span className="sm:hidden">Vaga</span>
        </a>
      </div>
    </header>
  )
}
