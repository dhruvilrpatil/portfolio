import { useEffect, useRef } from 'react'
import HeroCards from './HeroCards'
import HalftoneReveal from './reactbits/HalftoneReveal'

const photo = '/images/dhruvil-portrait.webp'
const prints = ['White dots', 'Lime dots', 'Thermal']

// Map the photograph's grey levels to a heat palette.
function printThermal(canvas, image) {
  canvas.width = 1920
  canvas.height = 1074
  const ctx = canvas.getContext('2d')
  const colors = [[11, 7, 31], [49, 36, 173], [150, 93, 255], [252, 125, 157], [255, 161, 79], [255, 242, 179]]
  const lookup = Array.from({ length: 256 }, (_, i) => {
    const level = Math.min(4.999, i / 42)
    const index = Math.floor(level)
    return colors[index].map((v, c) => v + (colors[index + 1][c] - v) * (level - index))
  })
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
  const frame = ctx.getImageData(0, 0, canvas.width, canvas.height)
  const pixels = frame.data
  for (let i = 0; i < pixels.length; i += 4) {
    const rgb = lookup[pixels[i]]
    const grain = (Math.random() - 0.5) * 17
    pixels[i] = rgb[0] + grain
    pixels[i + 1] = rgb[1] + grain
    pixels[i + 2] = rgb[2] + grain
  }
  ctx.putImageData(frame, 0, 0)
}

// Drawn on first use, then kept so later remixes only animate the reveal.
function ThermalPlate({ original, active }) {
  const canvas = useRef(null)
  useEffect(() => {
    if (!active || canvas.current.width) return
    const image = original.current
    const draw = () => printThermal(canvas.current, image)
    if (image.naturalWidth) draw()
    else image.addEventListener('load', draw)
    return () => image.removeEventListener('load', draw)
  }, [active, original])
  return <canvas className={active ? 'print exposed' : 'print'} ref={canvas} width="0" height="0" />
}

// Darkens the room around the traced figure, and the top and bottom edges.
// A canvas scales as one texture, so the zoom into the phone never waits for tiles to repaint.
function RoomShade() {
  const canvas = useRef(null)
  useEffect(() => {
    const { width, height } = canvas.current
    const ctx = canvas.current.getContext('2d')
    const mask = new Image()
    mask.onload = () => {
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, width, height)
      ctx.drawImage(mask, 0, 0, width, height)
      ctx.globalCompositeOperation = 'source-in'
      ctx.save()
      ctx.translate(width * 0.6, height * 0.4)
      ctx.scale(width * 0.48, height * 0.62)
      const room = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
      room.addColorStop(0, '#0d0d0dcc')
      room.addColorStop(1, '#0d0d0df5')
      ctx.fillStyle = room
      ctx.fillRect(-4, -4, 8, 8)
      ctx.restore()
      ctx.globalCompositeOperation = 'source-over'
      const edges = ctx.createLinearGradient(0, 0, 0, height)
      edges.addColorStop(0, '#0d0d0d80')
      edges.addColorStop(0.2, '#0d0d0d00')
      edges.addColorStop(0.56, '#0d0d0d00')
      edges.addColorStop(0.98, '#0d0d0dee')
      ctx.fillStyle = edges
      ctx.fillRect(0, 0, width, height)
    }
    mask.src = '/images/room-mask.webp'
    return () => { mask.onload = null }
  }, [])
  return <canvas ref={canvas} width="1280" height="716" />
}

const small = matchMedia('(max-width: 860px)').matches
// The face, as a fraction of the photograph. It stays sharp until the pointer moves elsewhere.
const face = [0.625, 0.36]

export default function Portrait({ print }) {
  const original = useRef(null)
  return (
    <div className="portrait" aria-hidden="true">
      <div className="negative">
        <img ref={original} src={photo} fetchPriority="high" alt="" />
        <HalftoneReveal src={photo} pointerArea=".hero-scene" cellSize={small ? 3.5 : 5} paperColor="#080808"
          inkColor={print === 0 ? '#e9eaec' : '#e3ff42'} contrast={1.25} brightness={0.06}
          revealRadius={small ? 135 : 200} softness={0.7} linger={1.4} restAt={face} />
        <ThermalPlate original={original} active={print === 2} />
        <RoomShade />
        <HeroCards />
      </div>
    </div>
  )
}

export function RemixButton({ print, onChange }) {
  return (
    <button className="remix" onClick={() => onChange((print + 1) % prints.length)}>
      <span className="swatches" aria-hidden="true">
        {prints.map((name, i) => (
          <i key={name} style={{ '--order': (i - print + prints.length) % prints.length }} />
        ))}
      </span>
      <span>Remix portrait</span>
      <svg viewBox="0 0 24 24" width="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <path d="M2 6h3C11 6 13 18 18 18H22M18 14l4 4-4 4M2 18h3q2 0 5-4M14 10q2-4 4-4h4M18 2l4 4-4 4"/>
      </svg>
      <span className="visually-hidden" aria-live="polite">{prints[print]} selected</span>
    </button>
  )
}
