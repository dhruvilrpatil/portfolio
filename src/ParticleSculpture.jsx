import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { letters } from './PixelArt'

gsap.registerPlugin(ScrollTrigger)

// Distribute the same particles across two surfaces and the lit cells of the monogram.
function makeSurfaces() {
  const loop = []
  const sphere = []
  const mark = []
  const cells = []
  letters.D.forEach((row, y) => {
    const line = row + '0' + letters.P[y]
    for (let x = 0; x < line.length; x++) {
      if (line[x] === '1') cells.push([x - 5, y - 3])
    }
  })
  for (let row = 0; row < 40; row++) {
    const phase = row * Math.PI / 20
    const y = row / 19.5 - 1
    const radius = 0.62 + 0.24 * Math.cos(phase)
    const ring = 0.78 * Math.sqrt(1 - y * y)
    for (let col = 0; col < 96; col++) {
      const angle = col * Math.PI / 48
      loop.push(
        radius * Math.cos(angle),
        radius * Math.sin(angle),
        0.24 * Math.sin(phase) + 0.29 * Math.sin(angle * 3),
      )
      sphere.push(ring * Math.cos(angle), y * 0.78, ring * Math.sin(angle))
      const n = row * 96 + col
      const [u, v] = cells[n % cells.length]
      const offset = Math.floor(n / cells.length)
      mark.push((u + (offset % 10 - 4.5) / 12) / 5.8, (v + (Math.floor(offset / 10) - 4.5) / 12) / 5.8)
    }
  }
  return { loop, sphere, mark }
}

export default function ParticleSculpture() {
  const canvas = useRef(null)
  const animation = useRef({ target: 0 })
  const [monogram, setMonogram] = useState(false)

  useEffect(() => {
    animation.current.target = monogram ? 1 : 0
    animation.current.refresh?.()
  }, [monogram])

  useEffect(() => {
    const element = canvas.current
    const context = element.getContext('2d')
    if (!context) return
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const { loop, sphere, mark } = makeSurfaces()
    const gradient = context.createLinearGradient(120, 0, 560, 800)
    gradient.addColorStop(0, '#fff')
    gradient.addColorStop(0.42, '#f9ffe4')
    gradient.addColorStop(0.88, '#dcff20')
    const surface = { mix: 0 }
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(surface, {
        mix: 1,
        ease: 'power1.inOut',
        scrollTrigger: {
          trigger: element,
          start: 'top 78%',
          end: 'top 20%',
          scrub: 0.4,
        },
      })
    })
    let frame
    let visible = false
    let angle = 0.55
    let lastTime = 0
    let tilt = 0.45
    let tiltTarget = tilt
    let morph = 0

    function draw(time) {
      const delta = Math.min((time - lastTime) / 1000, 0.05)
      lastTime = time
      const ease = motion.matches ? 1 : 1 - Math.exp(-6 * delta)
      if (!motion.matches) angle += delta * 0.28
      tilt += (tiltTarget - tilt) * ease
      const { target } = animation.current
      morph += (target - morph) * ease
      if (Math.abs(target - morph) < 0.001) morph = target
      const cos = Math.cos(angle)
      const sin = Math.sin(angle)
      const cosTilt = Math.cos(tilt)
      const sinTilt = Math.sin(tilt)
      const center = element.width / 2
      context.clearRect(0, 0, element.width, element.height)
      context.fillStyle = gradient
      const coord = i => loop[i] + (sphere[i] - loop[i]) * surface.mix
      for (let i = 0, j = 0; i < loop.length; i += 3, j += 2) {
        const px = coord(i)
        const py = coord(i + 1)
        const pz = coord(i + 2)
        const x = px * cos - pz * sin
        const z = px * sin + pz * cos
        const y = py * cosTilt - z * sinTilt
        const depth = z * cosTilt + py * sinTilt
        const scale = center * 0.94 / (1 - depth * 0.2)
        const size = (1 + depth * 0.56 * (1 - morph)) * center * 0.013
        context.globalAlpha = 1 - (0.43 - depth * 0.43) * (1 - morph)
        const left = x * scale * (1 - morph) + mark[j] * center * morph
        const top = y * scale * (1 - morph) + mark[j + 1] * center * morph
        context.fillRect(center + left, center + top, size, size)
      }
      if (visible && !motion.matches && morph !== 1) frame = requestAnimationFrame(draw)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(draw)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    })
    draw(performance.now())
    observer.observe(element)
    animation.current.refresh = refresh
    function followPointer(event) {
      if (motion.matches) return
      const x = event.offsetX / element.clientWidth - 0.5
      const y = event.offsetY / element.clientHeight - 0.5
      tiltTarget = 0.4 - y
      element.parentElement.style.setProperty('--glow-x', x * 15 + '%')
      element.parentElement.style.setProperty('--glow-y', y * 15 + '%')
    }
    function resetTilt() {
      tiltTarget = 0.45
      element.parentElement.style.removeProperty('--glow-x')
      element.parentElement.style.removeProperty('--glow-y')
    }
    element.addEventListener('pointermove', followPointer)
    element.addEventListener('pointerleave', resetTilt)
    motion.addEventListener('change', refresh)
    return () => {
      mm.revert()
      cancelAnimationFrame(frame)
      observer.disconnect()
      animation.current.refresh = null
      element.removeEventListener('pointermove', followPointer)
      element.removeEventListener('pointerleave', resetTilt)
      motion.removeEventListener('change', refresh)
    }
  }, [])

  return (
    <button className="sculpture" onClick={() => setMonogram(!monogram)}
      aria-pressed={monogram} aria-label="Form my initials with particles" title="Morph particles">
      <canvas ref={canvas} width="800" height="800" aria-hidden="true" />
    </button>
  )
}
