import { useEffect, useId, useState } from 'react'
import './project-demo.css'

function Demo({ title, children }) {
  return (
    <div className="project-demo">
      <div className="pd-frame">
        <div className="pd-title">{title}<span>Demo</span></div>
        {children}
      </div>
    </div>
  )
}

function Service({ x, y, name, active, children }) {
  return (
    <g transform={`translate(${x} ${y})`} className={active ? 'pd-lit' : ''}>
      <g stroke="currentColor" fill="#20201f" strokeLinejoin="round" strokeWidth="1.6">
        <path d="M-61 0 0 31 61 0v6L0 37-61 6Z" />
        <path d="M-61 0 0-31 61 0 0 31Z" fill="#323230" />
        {children}
      </g>
      <text y="65">{name}</text>
    </g>
  )
}

const trace = ['Checkout failed', 'Reading logs…', 'Tracing orders…', 'Checking database…', 'Database timeout']

function Incident() {
  const grid = useId()
  const [step, setStep] = useState(0)
  const done = step === trace.length - 1
  const tracing = step > 0 && !done
  useEffect(() => {
    if (!tracing) return
    const timer = setTimeout(() => setStep(step + 1), 750)
    return () => clearTimeout(timer)
  }, [tracing, step])

  return (
    <Demo title="Incident trace">
      <svg className="pd-graphic" viewBox="0 0 480 246" aria-hidden="true">
        <pattern id={grid} width="60" height="30" patternUnits="userSpaceOnUse">
          <path stroke="#31312f" fill="none" d="M0 0 60 30M0 30 60 0" />
        </pattern>
        <rect width="480" height="246" fill={`url(#${grid})`} />
        <g strokeWidth="3" fill="none">
          <path className={step >= 2 ? 'pd-lit' : ''} stroke="currentColor" d="M80 161l108-54 52 26" />
          <path className={step >= 3 ? 'pd-lit' : ''} stroke="currentColor" d="M240 133l52-26 108 54" />
        </g>
        <Service x={80} y={161} name="Checkout" active={step < 2}>
          <g transform="matrix(1 .5 0 1 -43 -105)">
            <rect width="86" height="78" rx="5" />
            <path d="M0 17h86M7 9h4m4 0h4m4 0h4" />
            <path fill="currentColor" d="m43 27 21 37H22Z" />
            <path stroke="#151515" strokeWidth="4" d="M43 39v12m0 4v4" />
          </g>
        </Service>
        <Service x={240} y={133} name="Orders API" active={step === 2}>
          {[0, -24, -48].map(y => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M-46-23 0-46 46-23 0 0Z" fill="#444441" />
              <path d="M-46-23V-5L0 18 46-5v-18L0 0Zm46 23v18M-39-10l18 9M32-7l3-1.5m3-1.5 3-1.5" />
            </g>
          ))}
        </Service>
        <Service x={400} y={161} name="Database" active={step >= 3}>
          {[0, -24, -48].map(y => (
            <path key={y} transform={`translate(0 ${y})`} d="M-39-25V0a39 17 0 0 0 78 0v-25ZM21 2l8-3" />
          ))}
          <ellipse cy="-73" rx="39" ry="17" fill={step >= 3 ? 'currentColor' : '#444441'} />
        </Service>
      </svg>
      <div className="pd-controls">
        <p role="status">{trace[step]}{done && <small>Ticket #024 opened</small>}</p>
        <button type="button" aria-disabled={tracing} onClick={() => !tracing && setStep(1)}>
          {tracing ? 'Tracing…' : done ? 'Replay trace' : 'Trace failure'}
        </button>
      </div>
    </Demo>
  )
}

const routeA = 'M54 121H96L158 59H290L352 121H426'
const routeB = 'M54 121H115L179 185H314L378 121H426'

function Shipment() {
  const city = useId()
  const [viaB, setViaB] = useState(false)
  return (
    <Demo title="Shipment #024">
      <svg className="pd-graphic" viewBox="0 0 480 246" aria-hidden="true">
        <pattern id={city} width="96" height="72" patternTransform="rotate(-30)" patternUnits="userSpaceOnUse">
          <path d="M2 2h52v23H2zM58 2h36v23H58zM2 29h27v41H2zM33 29h61v41H33z" fill="#282826" />
        </pattern>
        <rect width="480" height="246" fill={`url(#${city})`} />
        <path d="M0 0h71L45 44l37 22-16 28-30-17-12 21 35 20-18 32-26-15L0 161Z" fill="#101010" stroke="#55554f" />
        <path d="M336-10c47 100-122 135-26 270" stroke="#101010" strokeWidth="15" fill="none" />
        <path d={viaB ? routeA : routeB} stroke="#aaa" strokeDasharray="5 6" fill="none" strokeWidth="2" />
        <path key={viaB} className="pd-route" d={viaB ? routeB : routeA} pathLength="1" fill="none" strokeWidth="4" />
        <g strokeWidth="2" fill="#151515" stroke="white">
          <circle cx="54" cy="121" r="9" /><circle cx="426" cy="121" r="9" />
          <circle cx="224" cy="59" r="15" /><path d="M218 53l12 12m0-12-12 12" />
          <circle cx="246" cy="185" r="15" /><path d="m239 185 5 5 9-10" />
        </g>
        <text x="54" y="155">Port</text><text x="426" y="155">Store</text>
        <text x="224" y="30">Hub A</text><text x="246" y="225">Hub B</text>
      </svg>
      <div className="pd-controls">
        <p role="status">{viaB ? 'Routed via Hub B' : 'Hub A is full'}</p>
        <button type="button" onClick={() => setViaB(!viaB)}>{viaB ? 'Reset route' : 'Use Hub B'}</button>
      </div>
    </Demo>
  )
}

function Launcher() {
  const [seconds, setSeconds] = useState(null)
  const home = seconds === null
  useEffect(() => {
    if (!seconds) return
    const timer = setTimeout(() => setSeconds(seconds - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  return (
    <Demo title="Focus pause">
      <div className="pd-phone">
        <div role="status">
          {home ? <><strong>09:41</strong>3s pause before Social</> : seconds ? (
            <><strong className="pd-count">{seconds}</strong>Take a breath</>
          ) : (
            <>
              Social feed
              <svg viewBox="0 0 144 78" aria-hidden="true">
                <rect width="144" height="78" fill="#353533" />
                <circle cx="93" cy="32" r="21" fill="var(--pd-accent)" />
                <path d="M0 67 47 27 98 68 144 32V78H0" fill="#a4a49e" />
                <path d="M0 42 51 73 107 44 144 68V78H0" fill="#191919" />
              </svg>
            </>
          )}
        </div>
        <button type="button" onClick={() => setSeconds(home ? 3 : null)}>
          {home ? 'Open Social' : seconds ? 'Stay focused' : 'Go home'}
        </button>
      </div>
    </Demo>
  )
}

function Portfolio() {
  const [change, setChange] = useState(8)
  const amount = (10000 + change * 100).toLocaleString('en-IN')
  const delta = (change > 0 ? '+' : '') + change + '%'
  const y = 73 - change * 3
  return (
    <Demo title="Portfolio scenario">
      <div className="pd-balance">₹{amount} <span>{delta}</span></div>
      <svg className="pd-graphic" viewBox="0 0 480 177" aria-hidden="true">
        <path stroke="#44443f" strokeDasharray="3 5" d="M28 13H451M28 73H451M28 133H451M285 7V139" />
        <path fill="none" stroke="white" strokeWidth="2.5" d="M28 120l19-19 14 5 12-25 27-8 14 6 18-22 19 29 15-9 18 27 32-38 15 10 18-16 14 22L285 73" />
        <path fill="var(--pd-accent)" opacity=".14" d={`M285 73L451 ${y}V73Z`} />
        <path stroke="var(--pd-accent)" strokeWidth="3" d={`M285 73L451 ${y}`} />
        <circle cx="285" cy="73" r="5" fill="white" /><circle cx="451" cy={y} r="6" fill="var(--pd-accent)" />
        <text x="285" y="162">Now</text><text x="434" y="162">What if</text>
      </svg>
      <label className="pd-controls">
        −20%
        <input type="range" min="-20" max="20" value={change} onChange={event => setChange(event.target.valueAsNumber)}
          aria-label="Portfolio change" aria-valuetext={`${delta}, portfolio value ₹${amount}`} />
        +20%
      </label>
    </Demo>
  )
}

const demos = { atherops: Incident, schnellx: Shipment, focus: Launcher, victor: Portfolio }

export default function ProjectDemo({ cover }) {
  const Preview = demos[cover]
  return Preview ? <Preview /> : null
}
