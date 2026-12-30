import icons from './pixelIcons'

// Drawn on a 32px grid, so multiples of 32 keep the pixels square.
export default function PixelIcon({ name, size = 32, className = '' }) {
  return (
    <svg className={`pixel-icon ${className}`} viewBox="0 0 32 32" width={size} height={size}
      shapeRendering="crispEdges" aria-hidden="true" dangerouslySetInnerHTML={{ __html: icons[name] }} />
  )
}
