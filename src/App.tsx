import { useEffect, useState } from 'react'
import { projects } from './data/projects'
import { team } from './data/team'
import SiteLayout from './components/SiteLayout'

const discord = 'https://discord.gg/vup4jcZguT'
const animatedTeam = team.filter((member) => member.avatar?.toLowerCase().endsWith('.gif'))

function HeroAvatars() {
  const [avatars, setAvatars] = useState(() => animatedTeam.slice(0, 3))

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const nextAvatars: typeof avatars = []
      avatars.forEach((previous) => {
        const available = animatedTeam.filter((member) => !nextAvatars.includes(member))
        const changed = available.filter((member) => member !== previous)
        const choices = changed.length ? changed : available
        const selected = choices[Math.floor(Math.random() * choices.length)]
        nextAvatars.push(selected)
      })
      setAvatars(nextAvatars)
    }, 3000)
    return () => window.clearTimeout(timer)
  }, [avatars])

  return (
    <div className="proof-avatars" aria-hidden="true">
      {avatars.map((member) => <img key={member.name} src={member.avatar} alt="" />)}
    </div>
  )
}

function App() {
  return (
    <SiteLayout>
      <main id="main">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="status-dot" /> INDEPENDENT MINECRAFT STUDIO</div>
              <h1>Bold ideas.<br /><em>Bigger worlds.</em></h1>
              <p>We make Minecraft add-ons that turn <strong>“what if?”</strong> into your next great adventure.</p>
              <div className="hero-actions">
                <a className="button button-lime" href="#projects">Explore our add-ons <span aria-hidden="true">↗</span></a>
                <a className="button button-outline" href="#about">A little about us <span aria-hidden="true">↓</span></a>
              </div>
              <div className="hero-proof">
                <HeroAvatars />
                <p><strong>Made by players, for players.</strong><br />A small team with big ideas.</p>
              </div>
            </div>
            <div className="hero-art">
              <div className="hero-image">
                <img src="/public/images/projects/nations-flag.png" alt="A flag overlooking a settlement in Jerry's Nations" />
                <div className="hero-image-shade" />
                <div className="hero-image-caption"><span>THE WORLDS WE MAKE</span><strong>More room<br />to play.</strong></div>
                <span className="hero-image-number">01 / 03</span>
              </div>
              <div className="hero-sticker" aria-hidden="true"><img src="/public/images/beanbowl-transparent.png" alt="" /><span>MADE FOR<br />ADVENTURE ✳</span></div>
              <div className="hero-card"><span>✳</span><div><strong>PLAY YOUR WAY</strong><small>There’s always more to discover.</small></div></div>
            </div>
          </div>
          <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><span aria-hidden="true">↓</span><span>CREATIVITY HAS NO LIMITS ✳</span></div>
        </section>

        <div className="ticker" aria-hidden="true"><div>MORE TO EXPLORE <span>✳</span> MORE TO CREATE <span>✳</span> MORE TO DISCOVER <span>✳</span> MORE TO EXPLORE <span>✳</span> MORE TO CREATE <span>✳</span></div></div>

        <section id="projects" className="projects section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>01 / THE GOOD STUFF</span> <span>✳</span></p><h2>Made to be <em>played.</em></h2></div>
              <p>Big adventures, clever tools, and a little bit of magic. Find something new for your world.</p>
            </div>
            <div className="project-grid">
              {projects.map((project, index) => (
                <article className={`project-card project-card-${index + 1}`} key={project.slug}>
                  <a className="project-image" href={project.href} aria-label={`Explore ${project.title} on CurseForge`}>
                    <img src={project.image} alt={project.imageAlt} loading="lazy" />
                    <span className="project-number">0{index + 1} / ADD-ON</span>
                    <span className="image-arrow" aria-hidden="true">↗</span>
                  </a>
                  <div className="project-info">
                    <ul className="project-tags" aria-label="Project categories">{project.tags.slice(0, 2).map((tag) => <li key={tag}>{tag}</li>)}</ul>
                    <h3><a href={project.href}>{project.title}</a></h3>
                    <p>{project.description}</p>
                    <a className="project-link" href={project.href}>Explore the add-on <span aria-hidden="true">↗</span></a>
                  </div>
                </article>
              ))}
            </div>
            <div className="project-end"><span>GOOD WORLDS ARE BETTER SHARED.</span><a href="/portfolio.html">Explore our full portfolio <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <section id="about" className="about section-pad">
          <div className="container about-grid">
            <div className="about-visual">
              <img src="/public/images/projects/nations-citizens.png" alt="A conversation with a citizen in Jerry's Nations" loading="lazy" />
              <div className="about-stamp"><span>SMALL STUDIO</span><strong>BIG<br />WORLDS.</strong><span>✳ SINCE 2023 ✳</span></div>
              <span className="image-label">A LITTLE LOOK INSIDE OUR WORLDS ↗</span>
            </div>
            <div className="about-copy">
              <p className="section-kicker"><span>02 / WHO WE ARE</span> <span>✳</span></p>
              <h2>Just a bunch of<br /><em>world builders.</em></h2>
              <p>Bean Bowl Studios is an independent team making imaginative Minecraft Bedrock add-ons for curious people.</p>
              <p>From building a civilization to landing on the moon, we’re here to make the worlds you love feel a little bigger.</p>
              <div className="about-values"><div><strong>01</strong><span>Ideas with<br />personality</span></div><div><strong>02</strong><span>Made for<br />the community</span></div><div><strong>03</strong><span>Always more<br />to discover</span></div></div>
              <a className="button button-dark" href="#team">Meet the people behind it <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section id="team" className="team section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>03 / THE PEOPLE</span> <span>✳</span></p><h2>Meet the <em>bowl.</em></h2></div>
              <p>Developers, artists, and very enthusiastic idea people. Get to know the humans behind the blocks.</p>
            </div>
            <div className="team-grid">
              {team.map((member, index) => (
                <article className="team-card" key={member.name}>
                  <div className={`team-portrait portrait-${index + 1}`}><img src={member.avatar} alt={`Minecraft avatar of ${member.name}`} loading="lazy" /><span className="team-sparkle" aria-hidden="true">✳</span></div>
                  <div className="team-info"><h3>{member.name}</h3><p>{member.role}</p>{member.social && <a href={member.social.href} aria-label={`${member.name} on ${member.social.label}`}>↗</a>}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="community" className="community">
          <div className="container community-inner">
            <div className="community-copy"><p className="section-kicker"><span>04 / BETTER TOGETHER</span> <span>✳</span></p><h2>There’s room<br />in the <em>bowl.</em></h2><p>Share your builds, follow what we’re making, and meet the people who make this community special.</p><a className="button button-lime" href={discord}>Join us on Discord <span aria-hidden="true">↗</span></a></div>
            <div className="community-mark" aria-hidden="true"><span>GOOD PEOPLE. GREAT WORLDS.</span><img src="/public/images/beanbowl-transparent.png" alt="" /><strong>COME AS YOU ARE ✳</strong></div>
          </div>
        </section>
      </main>
    </SiteLayout>
  )
}

export default App
