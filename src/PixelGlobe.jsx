import { useEffect, useRef } from 'react'
import land, { count } from './landDots'

const rad = Math.PI / 180
const point = (lon, lat) => [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)]
const mumbai = [72.88, 19.08]
const home = point(...mumbai)
// Decorative arcs that leave Mumbai in every direction.
const arcs = [[-0.1, 51], [103, 1], [139, 35], [18, -33], [151, -33], [-74, 40], [37, 55]].map(([lon, lat], i) => {
  const end = point(lon, lat)
  const angle = Math.acos(home[0] * end[0] + home[1] * end[1] + home[2] * end[2])
  const line = Array.from({ length: 49 }, (_, step) => {
    const t = step / 48
    const a = Math.sin((1 - t) * angle) / Math.sin(angle)
    const b = Math.sin(t * angle) / Math.sin(angle)
    const height = 1 + Math.sin(t * Math.PI) * angle * 0.16
    return home.map((v, axis) => (v * a + end[axis] * b) * height)
  })
  return { line, offset: i * 0.37 }
})

function landPoints() {
  const bytes = Uint8Array.from(atob(land), char => char.charCodeAt(0))
  const points = []
  for (let i = 0; i < count; i++) {
    if (!(bytes[i >> 3] & (1 << (i & 7)))) continue
    const lat = Math.asin(1 - 2 * (i + 0.5) / count) / rad
    points.push(point((i * 137.50776405) % 360, lat))
  }
  return points
}

// Scrolling turns the globe until Mumbai faces the reader.
export default function PixelGlobe() {
  const canvas = useRef(null)
  useEffect(() => {
    const element = canvas.current
    const ctx = element.getContext('2d')
    const section = element.closest('footer')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const points = landPoints()
    let size = 0
    let frame = 0
    let visible = false
    let turn = null

    function draw(now) {
      const time = now / 1000
      const box = section.getBoundingClientRect()
      const still = motion.matches
      // 0 as the section enters the screen, 1 at the end of the page.
      const arrived = still ? 1 : Math.min(1, Math.max(0, (innerHeight - box.top) / box.height))
      const target = (1 - arrived) * -150 + (still ? 0 : Math.sin(time * 0.25) * 9)
      turn = turn === null ? target : turn + (target - turn) * 0.09
      const spin = (mumbai[0] + turn) * rad
      const [cos, sin, tiltCos, tiltSin] = [Math.cos(spin), Math.sin(spin), Math.cos(14 * rad), Math.sin(14 * rad)]
      const radius = size * 0.4
      const mid = size / 2
      const project = ([x, y, z]) => {
        const px = x * cos - z * sin
        const pz = x * sin + z * cos
        return [mid + px * radius, mid - (y * tiltCos - pz * tiltSin) * radius, y * tiltSin + pz * tiltCos]
      }

      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, size, size)
      const body = ctx.createRadialGradient(mid - radius * 0.35, mid - radius * 0.5, 0, mid, mid, radius)
      body.addColorStop(0, '#242526')
      body.addColorStop(1, '#0a0a0a')
      ctx.fillStyle = body
      ctx.beginPath()
      ctx.arc(mid, mid, radius, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#e9eaec'
      const dot = radius * 0.0165
      for (const p of points) {
        const [x, y, z] = project(p)
        if (z < 0.02) continue
        ctx.globalAlpha = 0.14 + z * 0.74
        ctx.fillRect(x - dot / 2, y - dot / 2, dot, dot)
      }

      // Each arc draws out in small squares, then fades from its tail.
      ctx.fillStyle = '#e3ff42'
      for (const { line, offset } of arcs) {
        const head = still ? 1 : ((time * 0.22 + offset) % 1) * 1.9
        line.forEach((p, i) => {
          const t = i / 48
          const age = head - t
          if (age < 0) return
          const [x, y, z] = project(p)
          if (z < 0 && Math.hypot(x - mid, y - mid) < radius) return
          ctx.globalAlpha = still ? 0.5 : Math.max(0, 1 - age * 1.15)
          const side = dot * (age < 0.03 && !still ? 1.7 : 0.75)
          ctx.fillRect(x - side / 2, y - side / 2, side, side)
        })
      }

      const [x, y, z] = project(home)
      if (z > 0) {
        const pulse = still ? 0.4 : (time * 0.6) % 1
        ctx.globalAlpha = 1
        ctx.fillRect(x - dot * 1.3, y - dot * 1.3, dot * 2.6, dot * 2.6)
        ctx.globalAlpha = 1 - pulse
        ctx.strokeStyle = '#e3ff42'
        ctx.lineWidth = dot * 0.5
        const ring = dot * (3 + pulse * 9)
        ctx.strokeRect(x - ring, y - ring, ring * 2, ring * 2)
      }
      frame = visible && !still ? requestAnimationFrame(draw) : 0
    }
    function wake() {
      cancelAnimationFrame(frame)
      if (visible) frame = requestAnimationFrame(draw)
    }
    const resize = new ResizeObserver(() => {
      size = Math.round(element.clientWidth * Math.min(devicePixelRatio, 2))
      element.width = element.height = size
      wake()
    })
    const sight = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake() })
    resize.observe(element)
    sight.observe(element)
    motion.addEventListener('change', wake)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      sight.disconnect()
      motion.removeEventListener('change', wake)
    }
  }, [])
  return <canvas ref={canvas} className="globe" aria-hidden="true" />
}
