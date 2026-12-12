import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/gsap'

/* ---------- Radical √ desenhado sobre o conteúdo ---------- */
type RadicalProps = {
  children: ReactNode
  className?: string
  color?: string
  /** 'load': desenha ao carregar; 'scroll': desenha ligado ao scroll do trigger; 'none': estático */
  draw?: 'load' | 'scroll' | 'none'
  delay?: number
  trigger?: string
}

export function Radical({ children, className = '', color = 'currentColor', draw = 'none', delay = 0, trigger }: RadicalProps) {
  const wrap = useRef<HTMLSpanElement>(null)
  const path = useRef<SVGPathElement>(null)
  const played = useRef(false)
  const [box, setBox] = useState({ w: 0, h: 0, fs: 16 })

  useLayoutEffect(() => {
    const el = wrap.current!
    const measure = () =>
      setBox({ w: el.offsetWidth, h: el.offsetHeight, fs: parseFloat(getComputedStyle(el).fontSize) })
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w, h, fs } = box
  const sw = Math.max(2, fs * 0.075)
  const c = fs * 0.52
  const top = sw / 2
  const d = w
    ? `M ${sw} ${h * 0.6} L ${c * 0.3} ${h * 0.5} L ${c * 0.6} ${h - sw} L ${c * 0.95} ${top} L ${w - sw / 2} ${top}`
    : ''

  useGSAP(
    () => {
      if (!w || draw === 'none' || prefersReducedMotion()) return
      if (draw === 'load') {
        if (played.current) return
        played.current = true
        gsap.fromTo(path.current, { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.1, ease: 'power3.inOut', delay })
      } else {
        gsap.fromTo(
          path.current,
          { drawSVG: '0%' },
          {
            drawSVG: '100%',
            ease: 'none',
            scrollTrigger: { trigger: trigger ?? wrap.current, start: 'top 75%', end: 'top 30%', scrub: 0.6 },
          },
        )
      }
    },
    { dependencies: [w, h], scope: wrap },
  )

  return (
    <span ref={wrap} className={`relative inline-block ${className}`} style={{ paddingLeft: '0.56em', paddingTop: '0.1em' }}>
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible" width={w} height={h}>
        <path ref={path} d={d} fill="none" stroke={color} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {children}
    </span>
  )
}

/* ---------- Logo (recriada a partir da placa da recepção até chegar o vetor oficial) ---------- */
export function Logo({ tone = 'ink', className = '' }: { tone?: 'ink' | 'paper'; className?: string }) {
  const color = tone === 'ink' ? 'text-ink' : 'text-paper'
  return (
    <span className={`inline-flex flex-col leading-none ${color} ${className}`} aria-label="Professor Manim">
      <span aria-hidden="true" className="pl-[0.9em] font-display text-[0.62em] font-extrabold uppercase tracking-[0.16em]">
        Professor
      </span>
      <span aria-hidden="true" className="display flex items-end text-[1.5em] font-extrabold uppercase tracking-[-0.02em]">
        <Radical color="var(--color-roxo)">
          <span className="text-roxo">M</span>
        </Radical>
        ANIM
      </span>
    </span>
  )
}

/* ---------- Formas da arte de divulgação: anel roxo e grade 3×3 de pontos verdes ---------- */
export function BrandRing({ className = '' }: { className?: string }) {
  return <span aria-hidden="true" className={`pointer-events-none block aspect-square rounded-full border-[0.9rem] border-roxo ${className}`} />
}

export function BrandDots({ className = '', cols = 3, rows = 3 }: { className?: string; cols?: number; rows?: number }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none grid gap-[0.55em] ${className}`} style={{ gridTemplateColumns: `repeat(${cols}, 1em)` }}>
      {Array.from({ length: cols * rows }, (_, i) => (
        <span key={i} className="brand-dot block h-[1em] w-[1em] rounded-full bg-verde" />
      ))}
    </span>
  )
}

/* ---------- Foto em polaroid ---------- */
export function Polaroid({
  src,
  alt,
  className = '',
  tape = 'var(--color-marker)',
  caption,
  aspect = 'aspect-[4/5]',
  position = 'center',
  width,
  height,
  eager,
}: {
  src: string
  alt: string
  className?: string
  tape?: string
  caption?: ReactNode
  aspect?: string
  position?: string
  width: number
  height: number
  eager?: boolean
}) {
  return (
    <figure className={`relative rounded-[6px] bg-white p-3 pb-4 shadow-[0_30px_60px_-25px_rgb(36_17_63/0.45),0_2px_0_rgb(36_17_63/0.06)] ${className}`}>
      <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2 -rotate-3" style={{ ['--tape' as string]: tape }} />
      <div className={`relative overflow-hidden rounded-[3px] bg-lilas ${aspect}`}>
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          className="h-full w-full object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      {caption && <figcaption className="mt-3 px-1 font-math text-lg leading-snug text-ink-soft">{caption}</figcaption>}
    </figure>
  )
}

export function Confirm({ children }: { children: ReactNode }) {
  return <span className="confirm">[CONFIRMAR] {children}</span>
}

export function WhatsIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  )
}

export function Arrow({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  )
}
