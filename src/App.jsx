import { useEffect, useState } from 'react'
import { CoffeeLink, PixelWord } from './PixelArt'
import PixelGlobe from './PixelGlobe'
import ParticleSculpture from './ParticleSculpture'
import Portrait, { RemixButton } from './Portrait'
import PixelIcon from './PixelIcon'
import ProjectSteps from './ProjectSteps'
import { projects } from './projects'
import Sound from './Sound'
import ThemeSwitch from './ThemeSwitch'
import useMotion from './useMotion'
import CountUp from './reactbits/CountUp'
import LogoLoop from './reactbits/LogoLoop'
import Magnet from './reactbits/Magnet'
import PixelTransition from './reactbits/PixelTransition'
import PixelBlast from './reactbits/PixelBlast'
import ScrollReveal from './reactbits/ScrollReveal'
import SpecularButton from './reactbits/SpecularButton'
import SpotlightCard from './reactbits/SpotlightCard'
import StaggeredMenu from './reactbits/StaggeredMenu'

const email = 'dhruvilrpatil@gmail.com'
const github = 'https://github.com/dhruvilrpatil'
const linkedin = 'https://www.linkedin.com/in/dhruvilpatil/'
const story = 'https://www.linkedin.com/posts/dhruvilpatil_hackathonwin-agenticai-aiagents-activity-7437713349024559104-CSIv'

const sections = [
  ['home', 'Home'],
  ['projects', 'Projects'],
  ['about', 'About'],
  ['achievements', 'Award'],
  ['stack', 'Tools'],
  ['questions', 'Questions'],
  ['contact', 'Contact'],
]

const technologies = {
  Frontend: [['react', 'React'], ['tailwindcss', 'Tailwind CSS'], ['flutter', 'Flutter'], ['dart', 'Dart']],
  Backend: [['nodejs', 'Node.js'], ['python', 'Python'], ['java', 'Java'], ['postgresql', 'PostgreSQL']],
  Infrastructure: [['aws', 'AWS'], ['docker', 'Docker'], ['vercel', 'Vercel'], ['git', 'Git']],
  Editors: [['vscode', 'VS Code'], ['visualstudio', 'Visual Studio'], ['intellij', 'IntelliJ IDEA'], ['pycharm', 'PyCharm']],
}

const questions = [
  ['What do you build?', 'Full-stack products. So far that covers incident response, logistics, an Android launcher and a stock portfolio tracker. Behind the interface, I focus on data privacy, compliance and performance.'],
  ['Are the demos on this page real?', 'They are small interactive sketches that run on sample data, so you can feel the idea in a few seconds. The code for each project is on GitHub.'],
  ['What shapes your interfaces?', 'Industrial design and hardware diagnostics. Both make complex systems easy to read at a glance.'],
  ['How did AtherOps start?', 'As a hackathon entry. My team built it for the advanced AI track of Cyber Cypher at TAQNEEQ, and we won.'],
  ['Where are you based?', 'Mumbai, India. My local time is at the top of this page, and email is the best way to reach me.'],
]

const clock = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit' })

function MumbaiTime() {
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const interval = setInterval(() => setTime(clock.format(new Date())), 5000)
    return () => clearInterval(interval)
  }, [])
  return <p className="local-time">{time} in Mumbai</p>
}

// Which section holds the middle of the screen, and which one sits under the header.
function useActiveSection() {
  const [active, setActive] = useState('home')
  const [under, setUnder] = useState('home')
  useEffect(() => {
    const watch = (rootMargin, set) => {
      // Projects wait underneath the opening, so two sections can match. The later one wins.
      const seen = new Set()
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => { seen[entry.isIntersecting ? 'add' : 'delete'](entry.target.id) })
        const current = sections.findLast(([id]) => seen.has(id))
        if (current) set(current[0])
      }, { rootMargin })
      sections.forEach(([id]) => observer.observe(document.getElementById(id)))
      return observer
    }
    const observers = [watch('-50% 0px -50% 0px', setActive), watch('-42px 0px -94% 0px', setUnder)]
    return () => observers.forEach(observer => observer.disconnect())
  }, [])
  return { active, dark: ['home', 'projects', 'contact'].includes(under) }
}

function Chrome() {
  const { active, dark } = useActiveSection()
  return (
    <>
      <StaggeredMenu
        isFixed
        position="left"
        className={dark ? 'chrome on-dark' : 'chrome'}
        colors={['#2a2a2a', '#e3ff42']}
        accentColor="#5c6b00"
        menuButtonColor="inherit"
        changeMenuColorOnOpen={false}
        displayItemNumbering={false}
        items={sections.map(([id, label]) => ({ label, link: `#${id}`, icon: <PixelIcon name={id} /> }))}
        socialItems={[{ label: 'GitHub', link: github }, { label: 'LinkedIn', link: linkedin }]}
        brand={<a href="#home" className="brand" aria-label="Dhruvil Patil, home"><PixelWord text="DP" /></a>}
        actions={<div className="chrome-actions"><MumbaiTime /><a href="#contact" className="talk">Let’s talk</a></div>}
      >
        <div className="menu-tools"><ThemeSwitch /><Sound /></div>
      </StaggeredMenu>
      <nav className="rail" aria-label="Sections">
        {sections.map(([id, label]) => (
          <a key={id} href={`#${id}`} aria-label={label} title={label} aria-current={active === id ? 'true' : undefined} />
        ))}
      </nav>
    </>
  )
}

function Rise({ as = 'h2', className = '', children }) {
  return (
    <ScrollReveal as={as} splitBy="chars" effect="rise" mode="enter" duration={0.8} stagger={0.018}
      baseRotation={0} baseOpacity={0} blurStrength={8} containerClassName={`title ${className}`}>
      {children}
    </ScrollReveal>
  )
}

function Pill({ href, icon = 'arrow', children }) {
  return (
    <Magnet padding={40} magnetStrength={5} maxOffset={12}>
      <SpecularButton href={href} className="big-pill" radius={60} tintOpacity={0.08} blur={14}
        lineColor="#ffffff" baseColor="#4b4b4b">
        {children} <PixelIcon name={icon} />
      </SpecularButton>
    </Magnet>
  )
}

const chips = Object.values(technologies).slice(0, 3).flat().map(([, name]) => ({ node: <span className="chip">{name}</span>, title: name }))

function Hero() {
  const [print, setPrint] = useState(0)
  return (
    <section className="hero dark" id="home" aria-label="Introduction">
      <div className="hero-scene">
        <Portrait print={print} />
        <div className="hero-pitch">
          <div className="chips" aria-hidden="true" inert>
            <LogoLoop logos={chips} speed={28} logoHeight={13} gap={8} fadeOutWidth={0.22} draggable={false} intro={false} />
          </div>
          <p className="pitch">I build reliable systems and tools for focus.</p>
          <p className="quiet">Full-stack engineer based in Mumbai.</p>
        </div>
        <div className="hero-base">
          <Rise as="h1" className="hero-name">Dhruvil Patil</Rise>
          <div className="hero-cta"><Pill href="#projects">See the work</Pill></div>
        </div>
        <div className="steps-backdrop hero-portal" aria-hidden="true"><img src="/images/atherops.webp" alt="" data-active="true" /></div>
        <RemixButton print={print} onChange={setPrint} />
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="about paper" id="about" aria-label="About">
      <div className="about-lines">
        <div><Rise>When a server goes down, I want answers in seconds.</Rise><PixelIcon name="alert" size={96} className="pixel-in" /></div>
        <div>
          <Rise>When I open a distracting app, I want a few seconds to reconsider.</Rise>
          <div className="about-foot"><PixelIcon name="focus" size={96} className="pixel-in" /><p className="quiet reveal">Those two instincts shaped AtherOps and FocusLauncher.</p></div>
        </div>
      </div>
      <div className="about-panel reveal">
        <ParticleSculpture />
        <p className="quiet">Press the shape to see my initials.</p>
      </div>
    </section>
  )
}

// The photo breaks into pixels and rebuilds as a short project panel.
function WinSide({ cover }) {
  const { title, question, description } = projects.find(project => project.cover === cover)
  return (
    <figure className="win-side">
      <PixelTransition aspectRatio="auto" gridSize={16} pixelColor="#e3ff42" mosaic={0.25} pattern="ripple"
        randomness={0.4} animationStepDuration={0.35}
        firstContent={<img src={`/images/${cover}.webp`} alt={`${title}. ${question}`} loading="lazy" />}
        secondContent={
          <div className="win-panel">
            <PixelIcon name={cover} size={64} />
            <div><h3>{question}</h3><p>{description}</p></div>
          </div>
        } />
      <figcaption><PixelIcon name={cover} />{title}</figcaption>
    </figure>
  )
}

function Award() {
  return (
    <section className="award paper" id="achievements" aria-label="Award">
      <PixelIcon name="achievements" size={96} className="pixel-in award-icon" />
      <Rise className="huge">First place at the Cyber Cypher hackathon.</Rise>
      <div className="win-cards">
        <WinSide cover="atherops" />
        <div className="win-card">
          <h3>Advanced AI track</h3>
          <p className="quiet">My team built two systems in two rounds.</p>
          <dl>
            <div><dt>Host</dt><dd>TAQNEEQ</dd></div>
            <div><dt>Incident response</dt><dd>AtherOps</dd></div>
            <div><dt>Logistics</dt><dd>SchnellX-AI</dd></div>
          </dl>
          <a href={story} target="_blank" rel="noreferrer">Read the story</a>
        </div>
        <WinSide cover="schnellx" />
      </div>
      <div className="figures">
        <div><p>Hours of building, across two 18‑hour rounds</p><strong><CountUp to={36} duration={1.6} /></strong><PixelIcon name="stopwatch" size={64} className="pixel-in" /></div>
        <div><p>Systems finished by the end</p><strong><CountUp to={2} duration={1.2} /></strong><PixelIcon name="projects" size={64} className="pixel-in" /></div>
        <div><p>Projects you can try on this page</p><strong><CountUp to={4} duration={1.4} /></strong><PixelIcon name="click" size={64} className="pixel-in" /></div>
      </div>
    </section>
  )
}

const wall = names => names.map(([icon, name]) => ({
  node: <span className="wall-name"><img src={`/stack/${icon}.svg`} alt="" />{name}</span>, title: name,
}))
const all = Object.values(technologies)
const rows = [wall([...all[0], ...all[2]]), wall([...all[1], ...all[3]])]

function Stack() {
  return (
    <section className="stack paper" id="stack" aria-label="Tools">
      <div className="wall" aria-hidden="true" inert>
        <LogoLoop logos={rows[0]} speed={50} gap={56} fadeOutWidth={0.08} draggable={false} intro={false} />
        <LogoLoop logos={rows[1]} speed={50} gap={56} direction="right" fadeOutWidth={0.08} draggable={false} intro={false} />
      </div>
      <div className="tool-groups">
        {Object.entries(technologies).map(([category, tools]) => (
          <SpotlightCard className="tool-group reveal" key={category} spotlightColor="var(--spot)"
            intensity={0.55} borderGlow={1} spotlightSize={260} proximity={140}
            style={{ '--spotlight-card-surface': 'var(--panel)', '--spotlight-card-border': 'var(--rule)', '--spotlight-card-shadow': 'none' }}>
            <h3><PixelIcon name={category} />{category}</h3>
            <ul>{tools.map(([icon, name]) => (
              <li key={icon}><img src={`/stack/${icon}.svg`} alt="" width="22" height="22" loading="lazy" />{name}</li>
            ))}</ul>
          </SpotlightCard>
        ))}
      </div>
    </section>
  )
}

function Questions() {
  return (
    <section className="questions paper" id="questions" aria-label="Questions">
      <Rise>Good questions, short answers.</Rise>
      <div className="answers">
        {questions.map(([question, answer]) => (
          <details key={question} name="questions">
            <summary>{question}<span aria-hidden="true" /></summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

function CopyEmail() {
  const [status, setStatus] = useState('Copy email')
  useEffect(() => {
    if (status === 'Copy email') return
    const reset = setTimeout(() => setStatus('Copy email'), 2300)
    return () => clearTimeout(reset)
  }, [status])
  if (!navigator.clipboard) return null
  const copy = () => navigator.clipboard.writeText(email).then(() => setStatus('Email copied'), () => setStatus('Could not copy'))
  return <button onClick={copy}><PixelIcon name="copy" /><span role="status">{status}</span></button>
}

function Contact() {
  return (
    <footer className="contact dark" id="contact">
      <div className="contact-sky" aria-hidden="true">
        <PixelBlast variant="square" pixelSize={5} color="#8f9296" accentColor="#c9ccd0" patternScale={2.6}
          patternDensity={0.95} speed={0.35} edgeFade={0.35} twinkle={0.2} />
      </div>
      <p className="ghost" aria-hidden="true">Mumbai</p>
      <PixelGlobe />
      <div className="contact-copy">
        <Rise className="huge">Let’s build something.</Rise>
        <Pill href={`mailto:${email}`} icon="contact">Email me</Pill>
      </div>
      <div className="contact-base">
        <a href={`mailto:${email}`}><PixelIcon name="contact" />{email}</a>
        <CopyEmail />
        <a href={github} target="_blank" rel="noreferrer"><PixelIcon name="code" />GitHub</a>
        <a href={linkedin} target="_blank" rel="noreferrer"><PixelIcon name="linkedin" />LinkedIn</a>
        <a href="https://www.streamlinehq.com/icons/pixel" target="_blank" rel="noreferrer" className="credit">Icons by Streamline</a>
        <a href="#home" className="to-top">Back to top</a>
      </div>
      <CoffeeLink email={email} />
    </footer>
  )
}

export default function App() {
  useMotion()
  return (
    <>
      <Chrome />
      <main>
        <Hero />
        <ProjectSteps />
        <About />
        <Award />
        <Stack />
        <Questions />
      </main>
      <Contact />
    </>
  )
}
