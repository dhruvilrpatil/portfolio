import { useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import heroZoom from './heroZoom'

gsap.registerPlugin(ScrollTrigger)

function smoothScroll() {
  const scroll = new Lenis({
    lerp: 0.1,
    virtualScroll: ({ event }) => !event.defaultPrevented && !document.querySelector('.staggered-menu-wrapper[data-open]'),
  })
  const tick = seconds => scroll.raf(seconds * 1000)
  gsap.ticker.add(tick)
  scroll.on('scroll', ScrollTrigger.update)

  function navigate(event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const link = event.target.closest('a[href^="#"]')
    if (!link) return
    const target = document.getElementById(link.hash.slice(1))
    if (!target) return
    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    scroll.scrollTo(target, { duration: 1.3, easing: t => 0.5 - Math.cos(Math.PI * t) / 2 })
  }
  document.addEventListener('click', navigate)
  return () => {
    document.removeEventListener('click', navigate)
    gsap.ticker.remove(tick)
    scroll.destroy()
  }
}

function animate() {
  gsap.from('.portrait', { scale: 1.07, duration: 2, ease: 'power3.out' })
  gsap.from('.hero-pitch, .hero-cta, .remix', { opacity: 0, y: 18, duration: 0.9, stagger: 0.1, delay: 0.45, ease: 'power3.out' })
  // The first white page opens outward, and is full width before its text appears.
  gsap.fromTo('.about', { clipPath: 'inset(0% 18% 0% 18% round 72px 72px 0px 0px)' }, {
    clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',
    ease: 'none',
    scrollTrigger: { trigger: '.about', start: 'top bottom', end: 'top 70%', scrub: true },
  })
  gsap.from('.ghost', {
    yPercent: 70,
    ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true },
  })
  gsap.from('.globe', {
    yPercent: 45,
    scale: 1.5,
    ease: 'none',
    scrollTrigger: { trigger: '.contact', start: 'top bottom', end: 'bottom bottom', scrub: true },
  })
  gsap.utils.toArray('.reveal').forEach(element => {
    gsap.from(element, {
      opacity: 0,
      y: 36,
      duration: 1.1,
      ease: 'power3.out',
      scrollTrigger: { trigger: element, start: 'clamp(top 92%)', once: true },
    })
  })
  // Large icons draw in row by row, like an old display.
  gsap.utils.toArray('.pixel-in').forEach(icon => {
    gsap.fromTo(icon, { clipPath: 'inset(0 0 100% 0)' }, {
      clipPath: 'inset(0 0 0% 0)',
      duration: 0.9,
      ease: 'steps(16)',
      scrollTrigger: { trigger: icon, start: 'clamp(top 88%)', once: true },
    })
  })
  gsap.from('.win-side', {
    xPercent: i => (i ? 24 : -24),
    ease: 'none',
    scrollTrigger: { trigger: '.win-cards', start: 'top bottom', end: 'center center', scrub: 0.4 },
  })
}

export default function useMotion() {
  useLayoutEffect(() => {
    // Wait for the display font before positioning an incoming section link.
    const hash = window.location.hash
    const anchor = document.getElementById(hash.slice(1))
    let disposed = false
    document.fonts.ready.then(() => {
      if (disposed) return
      ScrollTrigger.refresh()
      if (anchor && hash === window.location.hash) anchor.scrollIntoView({ behavior: 'instant' })
    })
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      animate()
      const stopZoom = heroZoom()
      const stopScroll = smoothScroll()
      return () => { stopZoom(); stopScroll() }
    })
    return () => {
      disposed = true
      media.revert()
    }
  }, [])
}
