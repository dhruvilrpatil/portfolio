import { ScrollTrigger } from 'gsap/ScrollTrigger'

// The phone in the portrait, as fractions of the photograph: its four corners, clockwise.
const corners = [[962, 578], [1090, 573], [1151, 893], [1015, 903]].map(([x, y]) => [x / 2560, y / 1432])
const centre = [0, 1].map(axis => corners.reduce((sum, corner) => sum + corner[axis], 0) / 4)
const clamp = value => Math.min(1, Math.max(0, value))
const ease = t => t * t * (3 - 2 * t)

// Scrolling flies into the phone. The screen inside it grows into the first project's backdrop,
// which the pinned project section, waiting underneath, then takes over.
export default function heroZoom() {
  const hero = document.querySelector('.hero')
  const scene = hero.querySelector('.hero-scene')
  const portrait = hero.querySelector('.portrait')
  const photo = hero.querySelector('.negative')
  const portal = hero.querySelector('.hero-portal')
  const image = portal.querySelector('img')
  const orbits = hero.querySelectorAll('.orbit')
  const pitch = hero.querySelector('.hero-pitch')
  const base = hero.querySelector('.hero-base')
  const remix = hero.querySelector('.remix')
  const steps = document.querySelector('.steps')
  let view

  function measure() {
    const width = photo.offsetWidth
    const height = photo.offsetHeight
    // Layout position, before any transform. The photo is centred on its own --x and --y.
    const left = portrait.offsetLeft + photo.offsetLeft * (1 - width / portrait.offsetWidth)
    const top = portrait.offsetTop + photo.offsetTop * (1 - height / portrait.offsetHeight)
    const quad = corners.map(([x, y]) => [(x - centre[0]) * width, (y - centre[1]) * height])
    const w = scene.offsetWidth
    const h = scene.offsetHeight
    const zoom = 1.7 * Math.max(w / (quad[1][0] - quad[0][0]), h / (quad[3][1] - quad[0][1]))
    view = { quad, w, h, zoom, x: left + centre[0] * width, y: top + centre[1] * height }
  }

  // The phone's outline with rounded corners, placed at x, y and enlarged.
  function outline(x, y, scale) {
    const at = i => view.quad[(i + 4) % 4].map((v, axis) => v * scale + (axis ? y : x))
    let path = ''
    for (let i = 0; i < 4; i++) {
      const [corner, before, after] = [at(i), at(i - 1), at(i + 1)]
      const toward = other => corner.map((v, axis) => (v + (other[axis] - v) * 0.14).toFixed(1)).join(' ')
      path += (i ? 'L' : 'M') + toward(before) + 'Q' + corner.map(v => v.toFixed(1)).join(' ') + ' ' + toward(after)
    }
    return `path("${path}Z")`
  }

  function draw({ progress }) {
    const inside = progress >= 0.999
    // Kept painted at zero opacity: revealing a hidden layer mid-zoom repaints it at full enlargement.
    scene.style.opacity = inside ? 0 : ''
    scene.style.pointerEvents = inside ? 'none' : ''
    steps.toggleAttribute('data-waiting', !inside)
    if (inside) return

    const t = ease(progress)
    const scale = view.zoom ** t
    const glide = ease(clamp(progress * 1.6))
    const dx = (view.w / 2 - view.x) * glide
    const dy = (view.h / 2 - view.y) * glide
    photo.style.transform = progress ? `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${Math.min(scale, 9).toFixed(4)})` : ''
    // The portal carries on alone once the dots are too large to read.
    photo.style.opacity = 1 - clamp((scale - 5) / 4)
    portal.style.opacity = clamp((progress - 0.04) * 5)
    portal.style.clipPath = outline(view.x + dx, view.y + dy, scale)
    image.style.scale = 1 + 0.5 * (1 - t)

    const leave = ease(clamp(progress * 2.8))
    orbits.forEach(orbit => {
      orbit.style.opacity = 1 - clamp(progress * 5)
      orbit.style.display = progress > 0.2 ? 'none' : ''
    })
    pitch.style.translate = `${-60 * leave}vw 0`
    base.style.translate = `${-110 * leave}vw 0`
    remix.style.translate = `${60 * leave}vw 0`
  }

  const trigger = ScrollTrigger.create({
    trigger: hero, start: 'top top', end: 'bottom bottom', onRefreshInit: measure, onUpdate: draw, onRefresh: draw,
  })
  measure()
  draw(trigger)

  return () => {
    trigger.kill()
    steps.removeAttribute('data-waiting')
    for (const element of [scene, photo, portal, image, pitch, base, remix, ...orbits]) {
      for (const name of ['pointer-events', 'display', 'transform', 'opacity', 'clip-path', 'scale', 'translate']) element.style.removeProperty(name)
    }
  }
}
