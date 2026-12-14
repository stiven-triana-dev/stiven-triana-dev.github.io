import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger, sinMovimiento, conMouse } from './movimiento.js'

const S = 'M98 64 H66 A18 18 0 0 0 66 100 H82 A18 18 0 0 1 82 136 H48'
const T = 'M112 64 H158 M135 64 V136'

export function LogoMini() {
  return (
    <svg className="logo-mini" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <linearGradient id="logo-mini-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9db6ff" />
          <stop offset="1" stopColor="#3d6bff" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r="92" fill="#0b1020" stroke="url(#logo-mini-g)" strokeWidth="8" />
      <path d={S} fill="none" stroke="#fff" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
      <path d={T} fill="none" stroke="url(#logo-mini-g)" strokeWidth="15" strokeLinecap="round" />
    </svg>
  )
}

export function LogoGrande() {
  const caja = useRef(null)

  useGSAP(
    () => {
      if (sinMovimiento()) return
      const trazos = caja.current.querySelectorAll('.logo__trazo')
      trazos.forEach((t) => {
        const largo = t.getTotalLength()
        gsap.set(t, { strokeDasharray: largo, strokeDashoffset: largo })
      })
      const intro = gsap.timeline({ defaults: { ease: 'power3.inOut' } })
      intro
        .from('.logo__aro', { scale: 0.6, opacity: 0, duration: 1, transformOrigin: '50% 50%', stagger: 0.12 })
        .to(trazos, { strokeDashoffset: 0, duration: 1.2, stagger: 0.25 }, 0.3)
        .from('.logo__brillo', { opacity: 0, duration: 1.2 }, 0.8)
        .from('.logo__chip', { opacity: 0, y: 16, scale: 0.9, duration: 0.7, stagger: 0.15, ease: 'back.out(1.7)' }, 1.1)

      const ciclos = [
        gsap.to('.logo__flota', { y: -10, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 }),
        gsap.to('.logo__giro', { rotate: 360, duration: 40, ease: 'none', repeat: -1, transformOrigin: '50% 50%' }),
        gsap.to('.logo__giro-inverso', { rotate: -360, duration: 26, ease: 'none', repeat: -1, transformOrigin: '50% 50%' }),
        gsap.to('.logo__orbita', { rotate: 360, duration: 9, ease: 'none', repeat: -1, transformOrigin: '50% 50%' }),
        ...gsap.utils
          .toArray('.logo__chip')
          .map((chip, i) => gsap.to(chip, { y: i % 2 ? 8 : -8, duration: 2.4 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.8 })),
      ]
      ScrollTrigger.create({
        trigger: caja.current,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: ({ isActive }) => ciclos.forEach((c) => (isActive ? c.play() : c.pause())),
      })

      if (!conMouse()) return
      const rx = gsap.quickTo('.logo__inclina', 'rotationX', { duration: 0.8, ease: 'power3.out' })
      const ry = gsap.quickTo('.logo__inclina', 'rotationY', { duration: 0.8, ease: 'power3.out' })
      const mover = (e) => {
        const r = caja.current.getBoundingClientRect()
        const x = (e.clientX - (r.left + r.width / 2)) / r.width
        const y = (e.clientY - (r.top + r.height / 2)) / r.height
        ry(Math.max(-1, Math.min(1, x)) * 14)
        rx(Math.max(-1, Math.min(1, y)) * -14)
      }
      window.addEventListener('pointermove', mover, { passive: true })
      return () => window.removeEventListener('pointermove', mover)
    },
    { scope: caja },
  )

  return (
    <div className="logo" ref={caja} role="img" aria-label="Logo ST de Stiven Triana">
      <div className="logo__brillo" aria-hidden="true" />
      <div className="logo__inclina">
        <div className="logo__flota">
          <svg viewBox="0 0 200 200" aria-hidden="true">
            <defs>
              <linearGradient id="logo-g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#b9cbff" />
                <stop offset="0.55" stopColor="#4d7cff" />
                <stop offset="1" stopColor="#2a4fd6" />
              </linearGradient>
              <radialGradient id="logo-fondo" cx="0.5" cy="0.4" r="0.7">
                <stop offset="0" stopColor="#16204a" />
                <stop offset="1" stopColor="#070a14" />
              </radialGradient>
            </defs>
            <g className="logo__aro logo__giro">
              <circle cx="100" cy="100" r="97" fill="none" stroke="#4d7cff" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="2 6" />
            </g>
            <g className="logo__aro logo__giro-inverso">
              <circle cx="100" cy="100" r="90" fill="none" stroke="url(#logo-g)" strokeOpacity="0.55" strokeWidth="1.2" strokeDasharray="60 14 6 14" />
            </g>
            <g className="logo__aro">
              <circle cx="100" cy="100" r="80" fill="url(#logo-fondo)" stroke="url(#logo-g)" strokeWidth="2.5" />
            </g>
            <g className="logo__orbita">
              <circle cx="100" cy="10" r="3.4" fill="#9db6ff" />
            </g>
            <g className="logo__letras">
              <path className="logo__trazo" d={S} fill="none" stroke="#4d7cff" strokeOpacity="0.28" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round" />
              <path className="logo__trazo" d={T} fill="none" stroke="#4d7cff" strokeOpacity="0.28" strokeWidth="24" strokeLinecap="round" />
              <path className="logo__trazo" d={S} fill="none" stroke="#f2f5ff" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
              <path className="logo__trazo" d={T} fill="none" stroke="url(#logo-g)" strokeWidth="11" strokeLinecap="round" />
            </g>
          </svg>
          <span className="logo__chip logo__chip--a">
            <i aria-hidden="true">✓</i> 1.061 pruebas
          </span>
          <span className="logo__chip logo__chip--b">
            <i aria-hidden="true">●</i> 6 apps en línea
          </span>
          <span className="logo__chip logo__chip--c">Java · Spring · SQL</span>
        </div>
      </div>
    </div>
  )
}
