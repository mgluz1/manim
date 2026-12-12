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

/* ---------- Logo (recriada em tipografia até chegar o arquivo oficial) ---------- */
export function Logo({ tone = 'ink', className = '' }: { tone?: 'ink' | 'paper'; className?: string }) {
  const color = tone === 'ink' ? 'text-ink' : 'text-paper'
  return (
    <span className={`inline-flex flex-col leading-none ${color} ${className}`} aria-label="Professor Manim">
      <span aria-hidden="true" className="font-body text-[0.62em] font-semibold uppercase tracking-[0.22em] opacity-80">
        Professor
      </span>
      <span aria-hidden="true" className="display text-[1.55em] font-extrabold">
        <Radical color="var(--color-verde)">Manim</Radical>
      </span>
    </span>
  )
}

/* ---------- Foto em polaroid, com fallback enquanto não chega a oficial ---------- */
export function Polaroid({
  src,
  alt,
  className = '',
  tape = 'var(--color-marker)',
  caption,
}: {
  src: string
  alt: string
  className?: string
  tape?: string
  caption?: ReactNode
}) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className={`relative rounded-[6px] bg-white p-3 pb-4 shadow-[0_30px_60px_-25px_rgb(36_17_63/0.45),0_2px_0_rgb(36_17_63/0.06)] ${className}`}>
      <span className="tape -top-3 left-1/2 -translate-x-1/2 -rotate-3" style={{ ['--tape' as string]: tape }} />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[3px] bg-lilas">
        {!failed ? (
          <img src={src} alt={alt} onError={() => setFailed(true)} className="h-full w-full object-cover object-top" />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>
      {caption && <figcaption className="mt-3 px-1 font-math text-lg text-ink-soft">{caption}</figcaption>}
    </figure>
  )
}

function PhotoPlaceholder() {
  return (
    <div className="absolute inset-0 grid place-items-center overflow-hidden bg-[linear-gradient(160deg,#d9c9fb,#b89cf0)]">
      {/* silhueta abstrata: camisa lilás + livro, só até a foto oficial chegar */}
      <svg viewBox="0 0 200 250" className="absolute bottom-0 h-[88%] w-auto opacity-90" aria-hidden="true">
        <circle cx="100" cy="78" r="38" fill="#24113F" opacity=".88" />
        <path d="M22 250c4-70 36-104 78-104s74 34 78 104z" fill="#8b63e6" />
        <rect x="112" y="168" width="52" height="66" rx="4" fill="#ff6a13" transform="rotate(-8 138 200)" />
        <rect x="118" y="174" width="40" height="5" rx="2" fill="#fbf7ee" opacity=".8" transform="rotate(-8 138 200)" />
      </svg>
      <span className="confirm absolute left-3 right-3 top-3">[CONFIRMAR] foto oficial → public/professor.png</span>
    </div>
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
