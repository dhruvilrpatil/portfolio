import PixelIcon from './PixelIcon'
import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'

function initialTheme() {
  try {
    return localStorage.getItem('dp-paper') === 'night' ? 'night' : 'day'
  } catch {
    return 'day'
  }
}

export default function ThemeSwitch() {
  const [theme, setTheme] = useState(initialTheme)
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  function change(event, next) {
    if (next === theme) return
    try {
      localStorage.setItem('dp-paper', next)
    } catch {
      // A private session can still switch palettes for this page.
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(next)
      return
    }
    const rect = event.currentTarget.getBoundingClientRect()
    document.documentElement.style.setProperty('--iris', (rect.left + rect.width / 2) + 'px ' + (rect.top + rect.height / 2) + 'px')
    document.startViewTransition(() => flushSync(() => setTheme(next)))
  }

  return (
    <div className="theme-choice" role="group" aria-label="Color theme">
      <button aria-label="Light sections" title="Light sections" aria-pressed={theme === 'day'} onClick={e => change(e, 'day')}>
        <PixelIcon name="day" />
        <span>Light</span>
      </button>
      <button aria-label="Dark sections" title="Dark sections" aria-pressed={theme === 'night'} onClick={e => change(e, 'night')}>
        <PixelIcon name="night" />
        <span>Dark</span>
      </button>
    </div>
  )
}
