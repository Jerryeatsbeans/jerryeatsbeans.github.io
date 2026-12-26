import SiteLayout from './components/SiteLayout'
import { useEffect, useState } from 'react'
import './portfolio.css'
import jnLogo from '../assets/JNlogo.png'
import curseforgeIcon from '../assets/curseforge.png'
import citizenUI from '../assets/citizenUI.png'

const nations = 'https://www.curseforge.com/minecraft-bedrock/addons/jerrys-nations'
const artGallery = [
  { src: '/public/images/portfolio/art-village.png', alt: "Village houses from Jerry's Nations", caption: 'Custom Workbenches' },
  { src: '/public/images/portfolio/art-farm-market.png', alt: "Farm and market stands from Jerry's Nations", caption: 'Market' },
  { src: '/public/images/portfolio/art-nation-box.png', alt: "Nation block from Jerry's Nations", caption: 'Custom Blocks' },
  { src: '/public/images/portfolio/art-market.png', alt: "Market from Jerry's Nations", caption: 'Cosmetics' },
  { src: '/public/images/portfolio/art-tower.png', alt: "Nation tower from Jerry's Nations", caption: 'Builds' },
  { src: '/public/images/portfolio/art-nation-tower.png', alt: "Tall nation tower from Jerry's Nations", caption: 'Rockets' },
  { src: '/public/images/portfolio/art-blue-roof.png', alt: "Blue roof building from Jerry's Nations", caption: 'The Moon' },
  { src: '/public/images/portfolio/art-inventory.png', alt: "Jerry's Nations inventory art", caption: 'Items' },
  { src: '/public/images/portfolio/art-workstations.png', alt: "Jerry's Nations workstations", caption: 'More Workbenches' },
  { src: '/public/images/portfolio/art-citizens.png', alt: 'Citizen and settlement scene', caption: 'NPCs' },
  { src: '/public/images/portfolio/art-creature.png', alt: 'Creature character model', caption: 'Robots' },
  { src: '/public/images/portfolio/art-dragon.png', alt: 'Red dragon character model', caption: 'Creatures' },
  { src: '/public/images/portfolio/art-gold-armor.png', alt: 'Gold armored character art', caption: 'Mechs' },
  { src: '/public/images/portfolio/art-gold-armor-side.png', alt: 'Gold armored character side art', caption: 'Even more mechs' },
  { src: '/public/images/portfolio/art-pink-citizen.png', alt: 'Pink citizen character art', caption: 'Custom Biomes' },
]

export default function Portfolio() {
  const [trailerStats, setTrailerStats] = useState({ views: 96577, likes: 2121 })
  const [selectedArt, setSelectedArt] = useState<(typeof artGallery)[number] | null>(null)

  useEffect(() => {
    const controller = new AbortController()
    fetch('https://returnyoutubedislikeapi.com/votes?videoId=PApBqjFzeUQ', { signal: controller.signal })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (data?.viewCount && data?.likes) {
          setTrailerStats({ views: data.viewCount, likes: data.likes })
        }
      })
      .catch(() => undefined)
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (!selectedArt) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedArt(null)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedArt])

  return (
    <SiteLayout>
      <main id="main">
        <section className="portfolio-hero">
          <div className="container portfolio-hero-grid">
            <div className="portfolio-hero-copy">
              <p className="eyebrow"><span className="status-dot" /> BEAN BOWL STUDIOS / SELECTED WORK</p>
              <h1>
                <a href={nations} target="_blank" rel="noreferrer" aria-label="Play Jerry's Nations on CurseForge">
                  <img className="portfolio-hero-logo" src={jnLogo} alt="Jerry's Nations" />
                </a>
              </h1>
              <p className="portfolio-hero-subtitle">A living Minecraft world shaped by citizens, choices, and the stories players build together.</p>
              <div className="portfolio-actions">
                <a className="button button-lime" href="#portfolio-work">Explore the pitch <span aria-hidden="true">↓</span></a>
                <a className="text-link" href={nations}>Play the existing add-on <span aria-hidden="true">↗</span></a>
              </div>
            </div>
            <div className="portfolio-hero-image">
              <img src="/public/images/projects/nations-flag.png" alt="A nation flag flying over a settlement in Jerry's Nations" />
              <div className="portfolio-hero-caption">
                <span>01 / CURRENT WORLD</span>
                <strong>Raise a nation.<br />Write the history.</strong>
              </div>
              <span className="portfolio-hero-tag">PLAYABLE / MINECRAFT BEDROCK</span>
            </div>
            <nav className="portfolio-hero-dock" aria-label="Portfolio sections">
              <a className="active" href="#portfolio-work"><span>01</span><strong>The pitch</strong></a>
              <a href="#player-experience"><span>02</span><strong>The experience</strong></a>
              <a href="#systems"><span>03</span><strong>Systems</strong></a>
              <a href="#proof"><span>04</span><strong>Proof</strong></a>
            </nav>
          </div>
        </section>

        <section className="portfolio-stats" aria-label="Studio highlights">
          <div className="container portfolio-stats-grid">
            <div><strong>10</strong><span>NATION TIERS</span></div>
            <div><strong>50</strong><span>PLAYER MEMBERS</span></div>
            <div><strong>7</strong><span>RESEARCH BRANCHES</span></div>
          </div>
        </section>

        <section id="portfolio-work" className="portfolio-work section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>01 / THE PRODUCT</span> <span>✳</span></p><h2 className="portfolio-oneline-heading">Raise your colors. <em>Shape the world.</em></h2></div>
              <p>A complete, playable civilization system for Minecraft Bedrock, designed for builders, survival players, roleplayers, and multiplayer communities.</p>
            </div>
            <article className="portfolio-feature">
              <div className="portfolio-feature-image">
                <img src={citizenUI} alt="A conversation with a citizen in Jerry's Nations" loading="lazy" />
                <span>IN-GAME / CITIZEN INTERACTION</span>
              </div>
              <div className="portfolio-feature-copy">
                <p className="portfolio-label">CIVILIZATION / CREATIVE SURVIVAL / MULTIPLAYER</p>
                <h3>Jerry’s Nations</h3>
                <p>Jerry’s Nations gives players an expanding purpose beyond survival: found a nation, claim territory, recruit citizens, manage resources, train soldiers, and negotiate with neighboring nations. The nation is not a menu detached from the world. Its people, buildings, workstations, claims, and defenses grow around the player’s own Minecraft builds.</p>
                <p>Long-term progression connects the full loop. Population capacity, settlement types, territory limits, citizen jobs, research, relations, and raids unlock at different stages, so a first flag can develop into a settlement, city, fortress, or superpower.</p>
                <a className="portfolio-link" href={nations}>Explore the playable add-on <span aria-hidden="true">↗</span></a>
              </div>
            </article>
            <div className="pitch-scope">
              <div><span>FORMAT</span><strong>Minecraft Bedrock add-on</strong></div>
              <div><span>PLAY STYLE</span><strong>Solo or multiplayer</strong></div>
              <div><span>PRODUCT FOUNDATION</span><strong>Existing playable release</strong></div>
              <div><span>PITCH STATUS</span><strong>Proposed Marketplace product</strong></div>
            </div>
          </div>
        </section>

        <section id="player-experience" className="pitch-loop section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>02 / THE PLAYER EXPERIENCE</span> <span>✳</span></p><h2>From first flag to <em>lasting legacy.</em></h2></div>
              <p>A connected gameplay loop gives every building session a reason and every player room to lead differently.</p>
            </div>
            <div className="pitch-steps">
              <article><span>01 / FOUND</span><h3>Claim your beginning.</h3><p>Place a colony flag, choose a name, capital, colors, crown, and election style, then claim 100 × 100 block parcels for territory.</p></article>
              <article><span>02 / GROW</span><h3>Build and supply a nation.</h3><p>Recruit named citizens, assign beds and jobs, supply workstations, grow food, and build settlement types from farmlands and outposts to cities and fortresses.</p></article>
              <article><span>03 / LEAD</span><h3>Set laws and relationships.</h3><p>Configure nation roles and permissions, manage the treasury and taxes, vote in elections, and form alliances or rivalries with other nations.</p></article>
              <article><span>04 / ENDURE</span><h3>Defend and keep progressing.</h3><p>Train soldiers and face marauder raids, conduct diplomacy and battles, research seven technology branches, and advance through ten tiers toward superpower status.</p></article>
            </div>
          </div>
        </section>

        <section id="systems" className="pitch-systems section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>03 / CONTENT &amp; SYSTEMS</span> <span>✳</span></p><h2>A civilization with <em>depth.</em></h2></div>
              <p>The existing add-on brings these systems together around one goal: making the player’s nation feel alive.</p>
            </div>
            <div className="pitch-gallery">
              <article>
                <img src="/public/images/portfolio/nations-quest-ui.png" alt="Quest and citizen interaction interface in Jerry's Nations" loading="lazy" />
                <div><p className="portfolio-label">PEOPLE / PROGRESSION</p><h3>Citizens with purpose</h3><p>Meet named citizens, talk and trade with them, respond to requests and quests, and assign professions. Jobs like farming, mining, and crafting connect citizens to the settlement’s daily life. Citizens need food and can be assigned beds.</p></div>
              </article>
              <article>
                <img src="/public/images/portfolio/nations-blueprint-ui.png" alt="Construction blueprint interface in Jerry's Nations" loading="lazy" />
                <div><p className="portfolio-label">BUILDING / MANAGEMENT</p><h3>A nation that grows</h3><p>Manage members, citizens, and settlements from the Leader’s Table. Plan construction, develop settlement types, and expand territory toward a city or fortress.</p></div>
              </article>
              <article>
                <img src="/public/images/portfolio/nations-research-ui.png" alt="Research table interface in Jerry's Nations" loading="lazy" />
                <div><p className="portfolio-label">RESEARCH / SHARED STORIES</p><h3>Challenges to face together</h3><p>Train soldiers, organize regiments, research technologies, and defend against marauder raids. Multiplayer nations add shared leadership, alliances, and rivalries to the mix.</p></div>
              </article>
            </div>
            <div className="pitch-note"><strong>Designed to invite different play styles.</strong><p>Builders can create a capital; survival players can manage resources and defend it; friends can take on roles and shape a shared world. Long-term progression, citizen interactions, and player-made settlements offer new goals beyond the first session.</p></div>
            <div className="nations-progress">
              <div className="nations-progress-intro"><p className="portfolio-label">ART &amp; INTERFACE GALLERY</p><h3>Our art gallery.</h3><p>From custom blocks and character art to research screens and mail systems, these pieces show the look and craft of Jerry’s Nations.</p></div>
              <div className="nations-art-gallery">
                {artGallery.map((art) => (
                  <button
                    className="nations-art-card"
                    type="button"
                    key={art.src}
                    onClick={() => setSelectedArt(art)}
                    aria-label={`View full size image: ${art.caption}`}
                  >
                    <img src={art.src} alt={art.alt} />
                    <span>{art.caption}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="proof" className="pitch-proof section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>04 / PROOF OF EXECUTION</span> <span>✳</span></p><h2>More than <em>an idea.</em></h2></div>
              <p>Jerry’s Nations is an existing, playable Bedrock add-on with an expanding system of connected features. Its release and development visuals show the team’s ability to deliver the experience.</p>
            </div>
            <div className="proof-feature">
              <div><p className="portfolio-label">PLAYABLE NOW / MINECRAFT BEDROCK</p><h3>See Jerry’s Nations in action.</h3><p>The existing CurseForge release lets reviewers explore the nation, citizen, settlement, and combat systems firsthand. The Marketplace product described above is a proposal, not an approved Marketplace listing.</p><a className="button button-dark" href={nations}>View the playable release <span aria-hidden="true">↗</span></a></div>
              <img src="/public/images/projects/nations-flag.png" alt="A Jerry's Nations flag overlooking a settlement" loading="lazy" />
            </div>
            <article className="trailer-feature">
              <div className="trailer-player">
                <iframe
                  key="jerrys-nations-trailer-20261224"
                  src="https://www.youtube.com/embed/PApBqjFzeUQ?autoplay=0&controls=1&rel=0&playsinline=1&enablejsapi=1&cb=20261224"
                  title="Jerry's Nations official trailer"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </div>
              <div className="trailer-copy">
                <p className="portfolio-label">OFFICIAL TRAILER / WATCH NOW</p>
                <h3>Meet the world in motion.</h3>
                <p>See nations, citizens, settlements, and player-led stories come together in the official trailer. Yes, we did obtain the rights to use Viva La Vida 😏</p>
                <div className="trailer-stats" aria-label="YouTube trailer engagement">
                  <div><strong>{trailerStats.views.toLocaleString()}</strong><span>VIEWS</span></div>
                  <div><strong>{trailerStats.likes.toLocaleString()}</strong><span>LIKES</span></div>
                </div>
                <a className="portfolio-link" href="https://www.youtube.com/watch?v=PApBqjFzeUQ" target="_blank" rel="noreferrer">Watch &amp; comment on YouTube ↗</a>
              </div>
            </article>
            <article className="colonies-history">
              <div className="colonies-history-heading"><p className="portfolio-label">PRODUCT SCOPE / RELEASE FOUNDATION</p><h3>Built from a complete playable system.</h3><p>Jerry’s Nations is already beyond a concept pitch: the current release includes founding and tier progression, territory claims, citizen systems, construction and workstations, a treasury and taxes, diplomacy, elections, battles, raids, mail, bounties, and configurable world settings. The next Marketplace-focused release would prioritize balance, accessibility, and onboarding around those systems.</p></div>
              <div className="colonies-details">
                <div><h4>Core loop</h4><p>Found → build → supply → govern → defend → expand. Each step adds to the same settlement and player-made world.</p></div>
                <div><h4>Retention</h4><p>Ten nation tiers, seven research branches, citizen quests and needs, escalating raids, elections, diplomacy, and multiplayer rivalries provide recurring goals.</p></div>
                <div><h4>Broad appeal</h4><p>Builders can create capitals, survival players can manage resources and defenses, and groups can assign leaders, soldiers, diplomats, and specialists.</p></div>
              </div>
            </article>
            <section className="more-work" aria-labelledby="more-work-title">
              <div className="more-work-heading">
                <p className="portfolio-label">SELECTED RELEASES / OTHER PROJECTS</p>
                <h3 id="more-work-title">More work from us.</h3>
              </div>
              <div className="more-work-grid">
                <a className="more-work-card" href="https://www.curseforge.com/minecraft-bedrock/addons/fly-me-to-the-moon-space-exploration" target="_blank" rel="noreferrer">
                  <img src="/public/images/portfolio/fly-me-to-the-moon-icon.png" alt="Fly Me to the Moon" />
                  <div className="more-work-card-copy">
                    <p>Fly Me to the Moon</p>
                    <span className="more-work-description">Build a rocket and explore a custom lunar dimension in survival.</span>
                    <span>Explore add-on ↗</span>
                  </div>
                  <div className="more-work-badge more-work-badge-orange">
                    <img src={curseforgeIcon} alt="" />
                    <span>2025 MODJAM WINNER</span>
                  </div>
                </a>
                <a className="more-work-card" href="https://www.curseforge.com/minecraft-bedrock/addons/custom-paintings-instant-image-from-web-or-camera-roll" target="_blank" rel="noreferrer">
                  <img src="/public/images/portfolio/custom-paintings-icon.png" alt="Custom Paintings" />
                  <div className="more-work-card-copy">
                    <p>Custom Paintings</p>
                    <span className="more-work-description">Turn images from your phone or the web into paintings inside Minecraft.</span>
                    <span>Explore add-on ↗</span>
                  </div>
                </a>
                <a className="more-work-card" href="https://www.curseforge.com/minecraft-bedrock/addons/bedrock-arduous-journey" target="_blank" rel="noreferrer">
                  <img src="/public/images/portfolio/bedrock-arduous-journey-icon.png" alt="Bedrock Arduous Journey" />
                  <div className="more-work-card-copy">
                    <p>Bedrock Arduous Journey</p>
                    <span className="more-work-description">A challenge-focused survival add-on that expands exploration, combat, progression, and the difficulty of surviving in Minecraft Bedrock.</span>
                    <span>Explore add-on ↗</span>
                  </div>
                  <div className="more-work-badge more-work-badge-dark"><span>GUEST DEVELOPER</span></div>
                </a>
              </div>
            </section>
            <article className="studio-systems">
              <div>
                <p className="portfolio-label">COMMUNITY SYSTEMS / OPERATIONS</p>
                <h3>More than add-ons.</h3>
              </div>
              <div className="studio-system-grid">
                <section>
                  <span>01</span>
                  <h4><a href="https://realmhub.org/" target="_blank" rel="noreferrer">RealmHub ↗</a></h4>
                  <p>We created RealmHub and grew it to <strong>1,800 verified users</strong> before it was sold to another studio.</p>
                </section>
                <section>
                  <span>02</span>
                  <h4><a href="https://mccompanion.net/" target="_blank" rel="noreferrer">MC Companion ↗</a></h4>
                  <p>We helped <strong>MC Companion, a GeyserMC subsidiary</strong>, set up a Bedrock server voting system for its community.</p>
                </section>
              </div>
            </article>
          </div>
        </section>

        <section className="frontier-proof section-pad">
          <div className="container">
            <div className="section-heading">
              <div><p className="section-kicker"><span>05 / COMMUNITY IN ACTION</span> <span>✳</span></p><h2>One shared <em>Frontier.</em></h2></div>
              <p>The Frontier shows the multiplayer setting in which Jerry’s Nations is designed to thrive: player-built cities, alliances, rivalries, and shared territory.</p>
            </div>
            <div className="frontier-feature">
              <img src="/public/images/portfolio/frontier-harbor.png" alt="A harbor built on The Frontier server" loading="lazy" />
              <div><p className="portfolio-label">THE FRONTIER / COMMUNITY SERVER</p><h3>Stories built together.</h3><p>In one shared, limited-size world, players build cities, form alliances, and create rivalries. Active moderation helps keep the community safe and welcoming.</p><p>A multiplayer settlement gives leadership, diplomacy, territory, and defense systems a real social stage: friends can divide responsibilities while neighboring groups compete or cooperate.</p><a className="portfolio-link" href="https://discord.gg/eEHrqWTaKn">Visit The Frontier ↗</a></div>
            </div>
          </div>
        </section>

        <section className="portfolio-team">
          <div className="container portfolio-team-inner">
            <div><p className="section-kicker"><span>06 / THE STUDIO</span> <span>✳</span></p><h2>Built by players.<br /><em>Made to last.</em></h2></div>
            <div><p>With five years of experience, our developers and artists cover scripting, gameplay systems, UI, entity and block modeling, texturing, testing, and content production.</p>
              <ul className="portfolio-credits">
                <li><strong>Jerryeatsbeans</strong><span>Lead developer</span></li>
                <li><strong>CapitainePro</strong><span>Systems developer</span></li>
                <li><strong>Lupullus</strong><span>Block &amp; entity artist</span></li>
                <li><strong>VolitantSerpent</strong><span>Texture artist</span></li>
                <li><strong>Rosvoltaz</strong><span>Block &amp; UI artist</span></li>
              </ul>
              <div className="portfolio-actions"><a className="button button-lime" href="/#team">Meet the team <span aria-hidden="true">↗</span></a></div>
            </div>
          </div>
        </section>
      </main>
      {selectedArt && (
        <div className="art-modal" role="dialog" aria-modal="true" aria-label={selectedArt.caption} onMouseDown={(event) => {
          if (event.target === event.currentTarget) setSelectedArt(null)
        }}>
          <button className="art-modal-close" type="button" onClick={() => setSelectedArt(null)} aria-label="Close full size image">×</button>
          <figure>
            <img src={selectedArt.src} alt={selectedArt.alt} />
            <figcaption>{selectedArt.caption}</figcaption>
          </figure>
        </div>
      )}
    </SiteLayout>
  )
}
