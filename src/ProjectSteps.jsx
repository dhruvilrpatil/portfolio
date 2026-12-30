import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import ProjectDemo from './ProjectDemo'
import ScrollReveal from './reactbits/ScrollReveal'
import PixelIcon from './PixelIcon'
import { projects } from './projects'

// One pinned screen. Scrolling fills the active step, then swaps the project and its demo.
export default function ProjectSteps() {
  const section = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const update = ({ progress }) => {
      const position = Math.min(progress * projects.length, projects.length - 0.001)
      const index = Math.floor(position)
      section.current.style.setProperty('--fill', (position - index).toFixed(3))
      setActive(index)
    }
    const trigger = ScrollTrigger.create({
      trigger: section.current, start: 'top top', end: 'bottom bottom', onUpdate: update, onRefresh: update,
    })
    return () => trigger.kill()
  }, [])

  const { title, question, stack, description, repo, cover } = projects[active]
  return (
    <section className="steps dark" id="projects" ref={section} aria-label="Projects"
      style={{ '--count': projects.length }}>
      {projects.map((project, i) => (
        <span className="step-anchor" id={project.cover} key={project.cover} style={{ '--i': i }} />
      ))}
      <div className="steps-stage">
        <div className="steps-backdrop" aria-hidden="true">
          {projects.map((project, i) => (
            <img key={project.cover} src={`/images/${project.cover}.webp`} alt="" data-active={i === active} loading="lazy" />
          ))}
        </div>
        <div className="step-demo" key={cover}>
          <p className="step-question">{question}</p>
          <ProjectDemo cover={cover} />
          <p className="step-note">Try it. This is a sketch with sample data.</p>
        </div>
        <div className="step-copy">
          <nav className="step-pills" aria-label="Projects">
            {projects.map((project, i) => (
              <a key={project.cover} href={`#${project.cover}`} aria-label={project.title}
                aria-current={i === active ? 'step' : undefined}>
                <PixelIcon name={project.cover} />
                {i === active && <span>Project {i + 1}</span>}
              </a>
            ))}
          </nav>
          <div className="step-text" key={cover} aria-live="polite">
            <PixelIcon name={cover} size={64} className="step-icon" />
            <ScrollReveal as="h2" splitBy="chars" effect="rise" mode="enter" duration={0.7} stagger={0.025}
              baseRotation={0} baseOpacity={0} blurStrength={8} containerClassName="title">
              {title}
            </ScrollReveal>
            <p>{description}</p>
            <p className="step-meta">
              <span>{stack}</span>
              <a href={`https://github.com/${repo}`} target="_blank" rel="noreferrer">View code on GitHub</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
