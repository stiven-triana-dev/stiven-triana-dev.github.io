import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export const sinMovimiento = () =>
  typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const conMouse = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

let lenis = null

export function detenerScroll() {
  lenis?.stop()
}

export function reanudarScroll() {
  lenis?.start()
}

export function useDesplazamientoSuave() {
  useEffect(() => {
    if (sinMovimiento()) return
    lenis = new Lenis({ duration: 1.1, anchors: { offset: -80 }, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const latido = (t) => lenis.raf(t * 1000)
    gsap.ticker.add(latido)
    gsap.ticker.lagSmoothing(0)
    return () => {
      gsap.ticker.remove(latido)
      lenis.destroy()
      lenis = null
    }
  }, [])
}

function contar(el) {
  const final = el.dataset.contar
  const numero = Number(final.replace(/[^\d]/g, ''))
  const prefijo = final.startsWith('+') ? '+' : ''
  const estado = { v: 0 }
  gsap.to(estado, {
    v: numero,
    duration: 1.4,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = prefijo + Math.round(estado.v)
    },
    onComplete: () => {
      el.textContent = final
    },
  })
}

export function useAnimacionesDePagina(raiz) {
  useGSAP(
    () => {
      if (sinMovimiento()) return
      document.documentElement.classList.add('animado')

      gsap.to('.progreso', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
      })

      gsap.set('[data-revelar]', { opacity: 0, y: 32 })
      ScrollTrigger.batch('[data-revelar]', {
        start: 'top 88%',
        once: true,
        onEnter: (lote) =>
          gsap.to(lote, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.09, overwrite: true }),
      })

      gsap.utils.toArray('.titulo-animado').forEach((titulo) => {
        gsap.fromTo(titulo.querySelectorAll('.palabra > span'), { yPercent: 105 }, {
          yPercent: 0,
          duration: 0.9,
          ease: 'power4.out',
          stagger: 0.06,
          scrollTrigger: { trigger: titulo, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray('[data-contar]').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => contar(el) })
      })

      gsap.utils.toArray('.nav nav a').forEach((enlace) => {
        const destino = document.querySelector(enlace.getAttribute('href'))
        if (!destino) return
        ScrollTrigger.create({
          trigger: destino,
          start: 'top 45%',
          end: 'bottom 45%',
          onToggle: ({ isActive }) => enlace.classList.toggle('activo', isActive),
        })
      })

      const manifiesto = document.querySelector('.manifiesto')
      if (manifiesto) {
        const linea = gsap.timeline({
          scrollTrigger: { trigger: manifiesto, start: 'top 80%', end: 'center 45%', scrub: 0.8 },
        })
        linea
          .fromTo('.manifiesto__izq', { xPercent: -40, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power2.out' }, 0)
          .fromTo('.manifiesto__der', { xPercent: 40, opacity: 0 }, { xPercent: 0, opacity: 1, ease: 'power2.out' }, 0)
          .fromTo('.manifiesto__flecha', { scaleX: 0 }, { scaleX: 1, ease: 'power2.out' }, 0.2)
          .fromTo('.manifiesto__paso', { opacity: 0, y: 24 }, { opacity: 1, y: 0, stagger: 0.15 }, 0.4)
      }

      gsap.utils.toArray('.pilar').forEach((pilar) => {
        gsap.fromTo(
          pilar.querySelector('.pilar__palabra'),
          { backgroundSize: '0% 100%' },
          {
            backgroundSize: '100% 100%',
            ease: 'none',
            scrollTrigger: { trigger: pilar, start: 'top 85%', end: 'top 30%', scrub: 0.5 },
          },
        )
        gsap.fromTo(
          pilar.querySelector('.pilar__palabra'),
          { xPercent: -6 },
          { xPercent: 6, ease: 'none', scrollTrigger: { trigger: pilar, start: 'top bottom', end: 'bottom top', scrub: true } },
        )
      })

      gsap.utils.toArray('.barra__relleno').forEach((barra) => {
        gsap.fromTo(
          barra,
          { scaleX: 0 },
          { scaleX: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: barra, start: 'top 92%', once: true } },
        )
      })

      const final = document.querySelector('.final-animado')
      if (final) {
        gsap.fromTo(
          final.querySelectorAll('.palabra-final'),
          { opacity: 0.12, y: 18 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            ease: 'none',
            scrollTrigger: { trigger: final, start: 'top 85%', end: 'top 35%', scrub: 0.6 },
          },
        )
      }

      ScrollTrigger.sort()
      ScrollTrigger.refresh()

      return () => {
        document.documentElement.classList.remove('animado')
      }
    },
    { scope: raiz },
  )
}

export function useMagnetismo(selector) {
  useEffect(() => {
    if (sinMovimiento() || !conMouse()) return
    const quitar = []
    document.querySelectorAll(selector).forEach((el) => {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
      const mover = (e) => {
        const r = el.getBoundingClientRect()
        x((e.clientX - (r.left + r.width / 2)) * 0.25)
        y((e.clientY - (r.top + r.height / 2)) * 0.35)
      }
      const soltar = () => {
        x(0)
        y(0)
      }
      el.addEventListener('pointermove', mover)
      el.addEventListener('pointerleave', soltar)
      quitar.push(() => {
        el.removeEventListener('pointermove', mover)
        el.removeEventListener('pointerleave', soltar)
      })
    })
    return () => quitar.forEach((q) => q())
  }, [selector])
}

export function useBrilloEnTarjetas() {
  useEffect(() => {
    if (!conMouse()) return
    const mover = (e) => {
      const tarjeta = e.target.closest?.('.tarjeta')
      if (!tarjeta) return
      const r = tarjeta.getBoundingClientRect()
      tarjeta.style.setProperty('--mx', `${e.clientX - r.left}px`)
      tarjeta.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    document.addEventListener('pointermove', mover, { passive: true })
    return () => document.removeEventListener('pointermove', mover)
  }, [])
}

export { gsap, useGSAP, ScrollTrigger }
