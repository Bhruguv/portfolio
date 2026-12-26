"use client";

import { useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { experience, projects, site, skills, stats } from "@/data/content";

const sections = ["About", "Projects", "Experience", "Services", "Gallery", "Contact"];
const artworks = [
  { src: "/projects/lum-campaign.webp", title: "LUM Island", category: "Campaign illustration", description: "A playful world built around LUM Mobile, combining a character, cityscape and floating island into one campaign scene." },
  { src: "/projects/football-portrait.webp", title: "Football portrait", category: "Portrait", description: "A split-color portrait exploring football identity through contrasting team colors." },
  { src: "/projects/illustrated-scene.webp", title: "Illustrated adventure", category: "Narrative illustration", description: "A character-driven scene with expressive movement and a colorful environment." },
  { src: "/projects/portrait-study.webp", title: "Portrait study", category: "Portrait", description: "A stylized portrait using bold contours and a warm color palette." },
  { src: "/projects/figure-study.webp", title: "Figure study", category: "Figure", description: "An expressive figure study focused on gesture and form." },
  { src: "/projects/color-portrait.webp", title: "Color portrait", category: "Portrait", description: "A portrait study exploring graphic shadows and color contrast." }
];
const offerings = [
  { title: "Web interfaces", category: "Build", description: "Responsive websites and useful interfaces for your ideas or business.", deliverables: ["Responsive page layouts", "Interactive UI components", "Source code and handoff"], process: ["Discuss goals and audience", "Design the page structure", "Build and refine the interface"] },
  { title: "Data dashboards", category: "Analyze", description: "Turn scattered data into clear reports and visual views for decisions.", deliverables: ["Data preparation", "Interactive charts and reports", "Dashboard handoff"], process: ["Review your data and questions", "Define key metrics", "Build and refine the dashboard"] },
  { title: "Workflow automation", category: "Automate", description: "Reduce repetitive work with connected workflows and practical integrations.", deliverables: ["Workflow mapping", "n8n automation", "Setup and usage notes"], process: ["Map the manual process", "Connect the workflow steps", "Review results and hand off"] },
  { title: "Graphic design", category: "Create", description: "Create expressive illustrations and campaign visuals with a consistent identity.", deliverables: ["Campaign concepts", "Illustration and social graphics", "Digital asset exports"], process: ["Discuss the creative brief", "Explore visual directions", "Refine and deliver assets"] }
];
const cases = [
  { problem: "Debt information can be scattered across multiple sources.", contribution: "Built a dashboard to organize debts and generate repayment plans.", result: "A unified view of debt and actionable repayment suggestions." },
  { problem: "Flight status information needs a clear search interface.", contribution: "Contributed to search views, data retrieval and accessible UI in a course team.", result: "A working flight search experience." },
  { problem: "Manual prospecting took substantial time.", contribution: "Designed an n8n email outreach pipeline around client requirements.", result: "Approximately 70% less manual prospecting time." },
];
const profileFiles = [
  { name: "Overview", file: "profile.txt", title: "Bhrugu Varia", text: "Computer Science student at the University of Regina, interested in building practical tools that connect data, software and people.", tags: ["University of Regina", "Regina, SK"], link: "#experience", action: "View experience" },
  { name: "Toolkit", file: "toolkit.txt", title: "Tools I work with", text: "I use programming, analytics and automation tools to turn messy information into useful workflows.", tags: ["Python", "SQL", "Power BI", "n8n"], link: "#skills", action: "View all skills" },
  { name: "Projects", file: "projects.txt", title: "What I build", text: "From a personal finance dashboard to a flight search interface, I enjoy making technical ideas usable.", tags: ["Debt Burster", "ManifestAir", "Automation"], link: "#projects", action: "Explore projects" },
  { name: "Studio", file: "studio.txt", title: "_theilluminator", text: "My creative practice explores illustration, campaign visuals and graphic storytelling.", tags: ["Illustration", "Campaigns", "Visual design"], link: "#gallery", action: "Open gallery" }
];

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [profileFile, setProfileFile] = useState(0);
  const [service, setService] = useState(0);
  const [artIndex, setArtIndex] = useState(0);
  const [scene, setScene] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  function moveArt(direction: number) {
    setArtIndex(i => (i + direction + artworks.length) % artworks.length);
  }
  const selected = offerings[service];
  return <main className={`site studio-theme palette-${scene}`}>
    <a className="skip" href="#main-content">Skip to content</a>
    <nav aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setMenu(false)}>Bhrugu Varia<span>_</span></a>
      <button className="menu-toggle" aria-expanded={menu} aria-controls="nav-links" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <div id="nav-links" className={`links ${menu ? "open" : ""}`}>
        {sections.map(s => <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setMenu(false)}>{s}</a>)}
      </div>
      <button aria-label={dark ? "Use light theme" : "Use dark theme"} onClick={() => { document.documentElement.dataset.theme = dark ? "light" : "dark"; setDark(!dark); }}>{dark ? <Sun size={19} /> : <Moon size={19} />}</button>
    </nav>
    <div id="main-content">
      <section id="home" className="hero section">
        <div className="hero-copy"><p className="kicker">PERSONAL PORTFOLIO / VOL. 01</p>
          <h1>Bhrugu<br /><em>Varia.</em></h1>
          <p className="intro">Computer Science student and developer exploring data, automation and visual design. Based in Regina, Canada.</p>
          <div className="actions"><a className="primary" href="#projects">View selected work <ArrowUpRight size={17}/></a><a href="/Bhrugu-Varia-Resume.pdf" download><ArrowDownToLine size={17}/> Download resume</a></div>
          <div className="edition-note"><span>REGINA, SK</span><span>AVAILABLE FOR CO-OP</span></div>
          <div className="catalogue-index" aria-label="Portfolio contents">
            <span>EXPLORE</span><a href="#about">01 About</a><a href="#projects">02 Projects</a><a href="#experience">03 Experience</a>
          </div>
        </div>
        <div className="hero-studio">
        <div className="hero-artwork">
          <div className="artwork-top"><span>FIG. 01 / COMPUTER STUDIES</span><button type="button" onClick={() => setScene((scene + 1) % 3)}>Ink 0{scene + 1} ↻</button></div>
          <svg className="computer-plate" viewBox="0 0 420 300" role="img" aria-label="Vintage desktop computer technical illustration">
            <defs>
              <pattern id="grid" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="currentColor" strokeWidth=".55" opacity=".32"/></pattern>
              <pattern id="hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="currentColor" strokeWidth=".7" opacity=".65"/></pattern>
            </defs>
            <rect width="420" height="300" fill="url(#grid)"/>
            <g stroke="currentColor" strokeWidth="2" strokeLinejoin="round" fill="var(--surface)">
              <path d="M99 211L264 190 329 216 164 244Z" fill="url(#hatch)"/>
              <path d="M113 180L267 159 301 176 148 200Z"/>
              <path d="M113 180V208L148 224V200Z" fill="url(#hatch)"/>
              <path d="M148 200L301 176V202L148 224Z"/>
              <path d="M126 67L247 48 284 69 161 91Z"/>
              <path d="M126 67L161 91V178L126 160Z" fill="url(#hatch)"/>
              <path d="M161 91L284 69V154L161 178Z"/>
              <path d="M173 99L269 82V137L173 156Z" fill="url(#hatch)"/>
              <path d="M180 104L263 89V130L180 147Z" fill="var(--soft)"/>
              <path d="M133 82L152 95M133 89L152 102M133 96L152 109M133 103L152 116M133 110L152 123"/>
              <path d="M231 155L269 148M231 159L269 152"/>
              <path d="M171 211L215 204M171 216L215 209"/>
              <circle cx="281" cy="190" r="3"/>
              <path d="M121 236L261 215 306 236 164 263Z"/>
              <path d="M121 236V243L164 271V263L306 243V236L164 263Z" fill="url(#hatch)"/>
              {Array.from({length:4},(_,r) => <path key={r} d={`M${135+r*8} ${237+r*5} l${121-r*2} -19`} fill="none" strokeWidth="1.5"/>)}
              {Array.from({length:12},(_,c) => <path key={c} d={`M${137+c*10} ${236-c*1.5} l23 13`} fill="none" strokeWidth="1.2"/>)}
            </g>
            <g stroke="currentColor" fill="none" strokeWidth="1"><path d="M190 115l9 5-9 7m15-5 22-4"/><path d="M77 62h35m-17-17v35M317 162h35m-17-17v35" strokeDasharray="3 3"/><path d="M70 193h31l20-25M290 57l22-19h39"/></g>
            <g fill="currentColor" fontFamily="monospace" fontSize="9"><text x="42" y="188">BASE</text><text x="311" y="32">CRT UNIT</text><text x="18" y="284">PLATE 001</text></g>
          </svg>
          <div className="artwork-bottom"><div><small>STUDIO SKETCH</small><strong>Desktop, no. 01</strong></div></div>
        </div>
        </div>
      </section>
      <section id="about" className="section"><p className="kicker">01 / PROFILE</p><h2>About <em>me.</em></h2>
        <p>I’m a B.Sc. Computer Science student at the University of Regina, focused on data analytics, IT support and business technology. I enjoy turning operational data into useful systems.</p>
        <p>I also create illustration and campaign design through <a href={site.illustrator}>_theilluminator</a>.</p>
        <div className="profile-dossier">
          <div className="dossier-heading"><span>PERSONAL FILE / BV</span><span>ARCHIVE 001</span></div>
          <div className="dossier-body">
            <div className="dossier-tabs" aria-label="Choose a profile file">
              {profileFiles.map((file, i) => <button key={file.file} type="button" aria-pressed={profileFile === i} onClick={() => setProfileFile(i)}><span>0{i + 1}</span> {file.name}</button>)}
            </div>
            <article className="dossier-page" aria-live="polite">
              <p className="file-name">FILE / {profileFiles[profileFile].file}</p>
              <h3>{profileFiles[profileFile].title}</h3>
              <p>{profileFiles[profileFile].text}</p>
              <div className="file-tags">{profileFiles[profileFile].tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <a href={profileFiles[profileFile].link}>{profileFiles[profileFile].action} <ArrowUpRight size={16}/></a>
            </article>
          </div>
        </div>
        <div className="stats">{stats.map(s => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
      </section>
      <section id="projects" className="section"><p className="kicker">02 / SELECTED PROJECTS</p><h2>Selected <em>work.</em></h2>
        <div className="project-grid">{projects.map((p, i) => <article className={`box project ${p.style}`} key={p.title}>
          {i === 0 ? <img className="project-image" src="/projects/debtburster.png" alt="Debt Burster application preview"/> : <div className="project-art" aria-hidden="true"><span>{p.num}</span> / {p.type}</div>}
          <div className="project-body"><h3>{p.title}</h3><p>{p.text}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
            <details><summary>Read case study</summary><dl><dt>Problem</dt><dd>{cases[i].problem}</dd><dt>Contribution</dt><dd>{cases[i].contribution}</dd><dt>Tools</dt><dd>{p.tags.join(", ")}</dd><dt>Result</dt><dd>{cases[i].result}</dd></dl></details>
            <a href={p.url}>{p.url.startsWith("http") ? "Visit project" : "Ask about project"} <ArrowUpRight size={16}/></a>
          </div></article>)}</div>
      </section>
      <section id="experience" className="section"><p className="kicker">03 / EXPERIENCE</p><h2>Work <em>history.</em></h2>
        <div className="stack">{experience.map(x => <article className="box" key={x.company}><p className="kicker">{x.period} · {x.place}</p><h3>{x.role}</h3><p>{x.company}</p><ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul></article>)}</div>
        <article className="box"><h3>Marketing Head — Diwali Gala</h3><p>Led budget tracking, vendor coordination and sponsorship procurement for a 200+ attendee event.</p></article>
      </section>
      <section id="skills" className="section"><p className="kicker">04 / SKILLS</p><h2>Skills &amp; <em>tools.</em></h2>
        <div className="project-grid">{skills.map(s => <article className="box" key={s.title}><h3>{s.title}</h3><div className="tags">{s.items.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
      </section>
      <section id="services" className="section">
        <p className="kicker">05 / SERVICES / WORK WITH ME</p><h2>What I can <em>create.</em></h2>
        <p>Explore an offering to see what we could build together.</p>
        <div className="services-layout">
          <div className="service-options" aria-label="Choose a service">
            {offerings.map((s, i) => <button key={s.title} type="button" aria-pressed={service === i} onClick={() => setService(i)}><small>0{i + 1} / {s.category}</small><strong>{s.title}</strong></button>)}
          </div>
          <article className="box service-detail" aria-live="polite">
            <p className="kicker">OFFERING / 0{service + 1}</p><h3>{selected.title}</h3><p>{selected.description}</p>
            <h4>What you get</h4><ul>{selected.deliverables.map(d => <li key={d}>{d}</li>)}</ul>
            <h4>How we work</h4><ol>{selected.process.map(p => <li key={p}>{p}</li>)}</ol>
            <a className="service-inquiry" href={`mailto:${site.email}?subject=${encodeURIComponent("Project inquiry: " + selected.title)}`}>Discuss this service <ArrowUpRight size={17}/></a>
          </article>
        </div>
      </section>
      <section id="gallery" className="section"><p className="kicker">06 / ILLUSTRATION ARCHIVE</p><h2>Graphic design <em>gallery.</em></h2>
        <div className="print-gallery">
          <div className="print-stage">
            <button className="print-enlarge" type="button" aria-label={`Enlarge ${artworks[artIndex].title}`} onClick={() => viewer.current?.showModal()}>
              <img key={artIndex} src={artworks[artIndex].src} alt={artworks[artIndex].title} loading="lazy"/>
              <span>View full size <ArrowUpRight size={16}/></span>
            </button>
            <div className="print-caption" aria-live="polite">
              <p className="kicker">PLATE / {String(artIndex + 1).padStart(2, "0")}</p>
              <h3>{artworks[artIndex].title}</h3>
              <p className="print-category">{artworks[artIndex].category}</p>
              <p>{artworks[artIndex].description}</p>
              <div className="print-controls">
                <button type="button" onClick={() => moveArt(-1)} aria-label="Previous artwork">←</button>
                <span>{String(artIndex + 1).padStart(2, "0")} / {String(artworks.length).padStart(2, "0")}</span>
                <button type="button" onClick={() => moveArt(1)} aria-label="Next artwork">→</button>
              </div>
            </div>
          </div>
          <div className="print-strip" aria-label="Choose an illustration">
            {artworks.map((art, i) => <button type="button" key={art.src} aria-pressed={artIndex === i} aria-label={`Show ${art.title}`} onClick={() => setArtIndex(i)}>
              <img src={art.src} alt="" loading="lazy"/><span>0{i + 1}</span>
            </button>)}
          </div>
        </div>
        <dialog ref={viewer} className="art-viewer" aria-label="Illustration viewer" onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") { e.preventDefault(); moveArt(e.key === "ArrowLeft" ? -1 : 1); }
        }}>
          <div className="viewer-header"><span>{artIndex + 1} / {artworks.length} · {artworks[artIndex].title}</span><button aria-label="Close viewer" onClick={() => viewer.current?.close()}><X size={20}/></button></div>
          <img src={artworks[artIndex].src} alt={artworks[artIndex].title}/>
          <p className="art-description">{artworks[artIndex].description}</p>
          <div className="viewer-controls"><button onClick={() => moveArt(-1)}>← Previous</button><button onClick={() => moveArt(1)}>Next →</button></div>
        </dialog>
        <p className="gallery-follow"><a href={site.illustrator}>More from _theilluminator <ArrowUpRight size={16}/></a></p>
      </section>
      <section id="contact" className="section"><p className="kicker">07 / CONTACT</p><h2>Let’s <em>connect.</em></h2><p>Open to co-op placements, internships and interesting projects.</p>
        <div className="actions"><a className="primary" href={`mailto:${site.email}`}>Email me</a><a href={site.linkedin}>LinkedIn <ArrowUpRight size={16}/></a></div>
      </section>
    </div>
    <footer>© Bhrugu Varia · <a href="#home">Back to top</a></footer>
  </main>;
}
