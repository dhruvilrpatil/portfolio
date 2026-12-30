import { useEffect, useRef } from 'react'
import PixelIcon from './PixelIcon'

// Miniatures of the four project demos. They circle the portrait on a shallow ring.
const faces = {
  atherops: (
    <>
      <header><b>AtherOps</b><span>Database timeout</span></header>
      <svg viewBox="0 0 200 70">
        <path className="soft" d="M20 48h50l25-26h35l25 26h25" />
        <circle cx="20" cy="48" r="6" /><circle cx="95" cy="22" r="6" /><circle className="hot" cx="180" cy="48" r="8" />
      </svg>
    </>
  ),
  schnellx: (
    <>
      <header><b>SchnellX-AI</b><span>Routed via Hub B</span></header>
      <svg viewBox="0 0 200 70">
        <path className="soft" strokeDasharray="4 5" d="M16 36h26l28-24h60l28 24h26" />
        <path className="lit" d="M16 36h26l28 24h60l28-24h26" />
        <circle cx="16" cy="36" r="6" /><circle cx="184" cy="36" r="6" />
      </svg>
    </>
  ),
  focus: (
    <>
      <header><b>FocusLauncher</b><span>Take a breath</span></header>
      <div className="orbit-count"><strong>3</strong><PixelIcon name="focus" /></div>
    </>
  ),
  victor: (
    <>
      <header><b>Victor Terminal</b><span className="up">+8%</span></header>
      <svg viewBox="0 0 200 70">
        <path className="fill" d="M0 58l18-9 14 4 16-15 22-3 16 6 20-19 18 13 20-8 18 7 18-22 20-6V70H0Z" />
        <path className="lit" d="M0 58l18-9 14 4 16-15 22-3 16 6 20-19 18 13 20-8 18 7 18-22 20-6" />
      </svg>
    </>
  ),
}
const order = ['victor', 'atherops', 'focus', 'schnellx', 'victor', 'focus', 'atherops', 'schnellx']
const lift = [-0.07, 0.06, -0.02, 0.09, 0.03, -0.09, 0.07, -0.04]

export default function HeroCards() {
  const back = useRef(null)
  const front = useRef(null)

  useEffect(() => {
    const layers = [back.current, front.current]
    const scene = back.current.closest('.hero-scene')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let width = 0, height = 0, radius = 0
    let angle = 0.35
    let frame = 0
    let last = 0
    let visible = false

    function place() {
      order.forEach((_, i) => {
        const a = angle + i * Math.PI * 2 / order.length
        const depth = Math.sin(a)
        const x = Math.cos(a) * radius
        const y = (depth * 0.1 + lift[i]) * height
        const scale = 0.86 + depth * 0.2
        const transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) perspective(900px) rotateY(${(Math.cos(a) * 58).toFixed(1)}deg) rotateZ(${(Math.cos(a) * 5).toFixed(1)}deg) scale(${scale.toFixed(3)})`
        // The same card lives in both layers; only the one on the right side of the portrait shows.
        layers.forEach((layer, side) => {
          const card = layer.children[i]
          const shown = side === 1 ? depth >= 0 : depth < 0
          card.style.visibility = shown ? 'visible' : 'hidden'
          if (!shown) return
          card.style.transform = transform
          card.style.opacity = (0.72 + depth * 0.28).toFixed(2)
        })
      })
    }
    function tick(now) {
      angle += Math.min(0.05, (now - last) / 1000) * 0.13
      last = now
      place()
      frame = requestAnimationFrame(tick)
    }
    function run() {
      cancelAnimationFrame(frame)
      if (!visible) return
      if (motion.matches) return place()
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const size = new ResizeObserver(() => {
      width = back.current.clientWidth
      height = back.current.clientHeight
      radius = Math.min(width * 0.31, scene.clientWidth * 0.5)
      place()
    })
    const sight = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run() })
    size.observe(back.current)
    sight.observe(scene)
    motion.addEventListener('change', run)
    return () => {
      cancelAnimationFrame(frame)
      size.disconnect()
      sight.disconnect()
      motion.removeEventListener('change', run)
    }
  }, [])

  // Each face is static; the ring only moves the wrappers.
  const cards = order.map((name, i) => <div className={`orbit-card orbit-${name}`} key={i}>{faces[name]}</div>)
  return (
    <>
      <div className="orbit orbit-back" ref={back}>{cards}</div>
      <div className="orbit" ref={front}>{cards}</div>
    </>
  )
}
