import { useEffect, useRef, useState } from 'react'

// A short pentatonic phrase. Audio is only initialized by the listener.
const notes = [329.63, 392, 440, 493.88, 587.33, 659.25]

function ping(context, index) {
  const start = context.currentTime
  const tone = context.createOscillator()
  const amp = context.createGain()
  tone.frequency.value = notes[index % notes.length]
  amp.gain.setValueAtTime(0, start)
  amp.gain.linearRampToValueAtTime(0.045, start + 0.012)
  amp.gain.exponentialRampToValueAtTime(0.0001, start + 0.33)
  tone.connect(amp).connect(context.destination)
  tone.start()
  tone.stop(start + 0.35)
}

export default function Sound() {
  const audio = useRef(null)
  const [enabled, setEnabled] = useState(false)
  useEffect(() => () => { audio.current?.close() }, [])

  useEffect(() => {
    if (!enabled) return
    let count = 1
    function play(event) {
      const item = event.target.closest('a, button, .tool-group li')
      if (!item || item.closest('.sound') || item.contains(event.relatedTarget)) return
      if (event.type === 'click' && item.matches('a,button')) ping(audio.current, count++ + 2)
      if (event.type === 'pointerover' && event.pointerType === 'mouse') {
        ping(audio.current, [...item.parentElement.children].indexOf(item))
      }
    }
    document.addEventListener('click', play)
    document.addEventListener('pointerover', play)
    return () => {
      document.removeEventListener('click', play)
      document.removeEventListener('pointerover', play)
    }
  }, [enabled])

  async function toggle() {
    if (!enabled) {
      audio.current ??= new AudioContext()
      await audio.current.resume()
      ping(audio.current, 2)
    }
    setEnabled(!enabled)
  }

  if (!window.AudioContext) return null
  return (
    <button className="sound" onClick={toggle} aria-label="Sound effects" aria-pressed={enabled}
      title={enabled ? 'Mute sound' : 'Enable sound'}>
      {[4, 11, 18, 9, 14, 7, 3].map((height, i) =>
        <i key={i} style={{ height, animationDelay: `-${i * 95}ms` }} />)}
    </button>
  )
}
