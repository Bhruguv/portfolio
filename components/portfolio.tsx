"use client";

import { useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { experience, projects, site, skills, stats } from "@/data/content";

const sections = ["About", "Experience", "Projects", "Services", "Gallery", "Contact"];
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
const views = ["identity", "builds", "toolkit", "studio"] as const;
type View = typeof views[number];
const viewForCommand: Record<string, View> = { whoami: "identity", skills: "toolkit", projects: "builds", design: "studio" };

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [input, setInput] = useState("");
  const [view, setView] = useState<View>("identity");
  const [lastCommand, setLastCommand] = useState("whoami");
  const [notice, setNotice] = useState("");
  const [service, setService] = useState(0);
  const [artIndex, setArtIndex] = useState(0);
  const [scene, setScene] = useState(0);
  const viewer = useRef<HTMLDialogElement>(null);
  function moveArt(direction: number) {
    setArtIndex(i => (i + direction + artworks.length) % artworks.length);
  }
  const selected = offerings[service];
  function runCommand(raw: string) {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setLastCommand(cmd);
    if (viewForCommand[cmd]) { setView(viewForCommand[cmd]); setNotice(""); }
    else if (cmd === "help") setNotice("Try whoami, skills, projects or design.");
    else if (cmd === "clear") { setView("identity"); setNotice(""); setLastCommand("whoami"); }
    else setNotice("Command not found. Type help to explore.");
    setInput("");
  }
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
        <div><p className="kicker">REGINA, SK · AVAILABLE FOR CO-OP</p>
          <h1>AI systems.<br /><em>Visual stories.</em></h1>
          <p className="intro">I’m Bhrugu, a Computer Science student building dashboards, automation systems and useful interfaces.</p>
          <div className="actions"><a className="primary" href="#projects">Explore projects <ArrowUpRight size={17}/></a><a href="/Bhrugu-Varia-Resume.pdf" download><ArrowDownToLine size={17}/> Download resume</a></div>
        </div>
        <div className="hero-studio">
        <div className={`studio-scene scene-${scene}`}>
          <svg viewBox="0 0 400 260" role="img" aria-label="Illustrated creative workspace with a computer, drawing tools and orbiting shapes">
            <g className="orbit" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6"><ellipse cx="200" cy="132" rx="174" ry="87" transform="rotate(-15 200 132)"/></g>
            <g stroke="#25332c" strokeWidth="3" strokeLinejoin="round">
              <path d="M40 206 L208 150 L362 202 L194 254 Z" fill="var(--scene-floor)"/>
              <path d="M99 76 L224 55 L246 146 L119 169 Z" fill="#25332c"/>
              <path d="M108 84 L218 65 L236 137 L125 157 Z" fill="var(--scene-screen)"/>
              <path d="M167 161 L185 157 L193 179 L173 185 Z" fill="#869c85"/>
              <path d="M150 186 L195 174 L214 183 L170 196 Z" fill="#b7c9ad"/>
              <path d="M121 103 L157 97 M125 113 L177 104 M128 123 L164 117" stroke="#397300"/>
              <path d="M193 91 l16 12 -14 15 -15 -12 Z" fill="var(--scene-pop)"/>
              <path d="M237 188 L273 175 L317 190 L280 204 Z" fill="#fff3cf"/>
              <path d="M251 190 l29 -10 M260 194 l29 -10" stroke="#b79564"/>
              <path d="M297 165 L318 159 L329 186 L307 192 Z" fill="var(--scene-pop)"/>
              <path d="M304 161 l-4 -30 6 -1 5 29 M314 159 l4 -35 6 1 -4 36" fill="#f4bd6c"/>
              <path d="M58 132 l13 -24 12 24 -12 22 Z" fill="var(--scene-pop)"/>
              <circle cx="276" cy="62" r="13" fill="#f4bd6c"/>
            </g>
          </svg>
          <div className="scene-caption"><span>STUDIO / 0{scene + 1}</span><button onClick={() => setScene((scene + 1) % 3)}>Change palette ↻</button></div>
        </div>
        <div className="terminal explorer">
          <div className="terminal-title"><span className="window-dots" aria-hidden="true"><i/><i/><i/></span><span>~/bhrugu/portfolio</span><small>PROFILE LAB</small></div>
          <div className="explorer-tabs" aria-label="Explore profile views">
            {views.map(v => <button key={v} type="button" aria-pressed={view === v} onClick={() => runCommand(({identity:"whoami",builds:"projects",toolkit:"skills",studio:"design"})[v])}>{v}</button>)}
          </div>
          <div className="explorer-screen" aria-live="polite">
            <div className="command-line">$ {lastCommand}<span aria-hidden="true"> ▌</span></div>
            {view === "identity" && <><div className="screen-label">PROFILE / 01</div><strong className="screen-name">Bhrugu Varia</strong><p>Computer Science student · University of Regina</p><div className="screen-chips"><span>Data</span><span>Automation</span><span>Design</span></div></>}
            {view === "builds" && <><div className="screen-label">PROJECT INDEX / 04</div><strong className="screen-name">Selected builds</strong><div className="screen-list">{projects.map(p => <a key={p.num} href="#projects"><span>{p.num}</span> {p.title} ↗</a>)}</div></>}
            {view === "toolkit" && <><div className="screen-label">TOOLKIT / 04</div><strong className="screen-name">What I work with</strong><div className="screen-chips">{skills.map(s => <span key={s.title}>{s.title}</span>)}</div><a href="#skills">Explore all skills ↗</a></>}
            {view === "studio" && <><div className="screen-label">CREATIVE STUDIO</div><strong className="screen-name">_theilluminator</strong><p>Illustration, visual identity and campaign storytelling.</p><a href="#gallery">Visit the gallery ↗</a></>}
            {notice && <p>{notice}</p>}
          </div>
          <form onSubmit={e => { e.preventDefault(); runCommand(input); }}>
            <label htmlFor="command">$</label><input id="command" value={input} onChange={e => setInput(e.target.value)} placeholder="Try help or design" autoComplete="off" spellCheck={false}/>
            <button type="submit">Run</button>
          </form>
        </div>
        </div>
      </section>
      <section id="about" className="section"><p className="kicker">01 / PROFILE</p><h2>About <em>me.</em></h2>
        <p>I’m a B.Sc. Computer Science student at the University of Regina, focused on data analytics, IT support and business technology. I enjoy turning operational data into useful systems.</p>
        <p>I also create illustration and campaign design through <a href={site.illustrator}>_theilluminator</a>.</p>
        <div className="stats">{stats.map(s => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}</div>
      </section>
      <section id="experience" className="section"><p className="kicker">02 / EXPERIENCE</p><h2>Work <em>history.</em></h2>
        <div className="stack">{experience.map(x => <article className="box" key={x.company}><p className="kicker">{x.period} · {x.place}</p><h3>{x.role}</h3><p>{x.company}</p><ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul></article>)}</div>
        <article className="box"><h3>Marketing Head — Diwali Gala</h3><p>Led budget tracking, vendor coordination and sponsorship procurement for a 200+ attendee event.</p></article>
      </section>
      <section id="projects" className="section"><p className="kicker">03 / PROJECTS</p><h2>Selected <em>work.</em></h2>
        <div className="project-grid">{projects.map((p, i) => <article className={`box project ${p.style}`} key={p.title}>
          {i === 0 ? <img className="project-image" src="/projects/debtburster.png" alt="Debt Burster application preview"/> : <div className="project-art" aria-hidden="true"><span>{p.num}</span> / {p.type}</div>}
          <div className="project-body"><h3>{p.title}</h3><p>{p.text}</p><div className="tags">{p.tags.map(t => <span key={t}>{t}</span>)}</div>
            <details><summary>Read case study</summary><dl><dt>Problem</dt><dd>{cases[i].problem}</dd><dt>Contribution</dt><dd>{cases[i].contribution}</dd><dt>Tools</dt><dd>{p.tags.join(", ")}</dd><dt>Result</dt><dd>{cases[i].result}</dd></dl></details>
            <a href={p.url}>{p.url.startsWith("http") ? "Visit project" : "Ask about project"} <ArrowUpRight size={16}/></a>
          </div></article>)}</div>
      </section>
      <section id="services" className="section">
        <p className="kicker">SERVICES / WORK WITH ME</p><h2>What I can <em>create.</em></h2>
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
      <section id="gallery" className="section"><p className="kicker">04 / DESIGN</p><h2>Graphic design <em>gallery.</em></h2>
        <p>Select an illustration to view it at full size.</p>
        <div className="project-grid gallery-images">
          {artworks.map((art, i) => <button className="art-tile" key={art.src} onClick={() => { setArtIndex(i); viewer.current?.showModal(); }}>
            <img src={art.src} alt="" loading="lazy"/><span>{art.title} <ArrowUpRight size={17}/></span><small>{art.category}</small>
          </button>)}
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
      <section id="skills" className="section"><p className="kicker">05 / SKILLS</p><h2>Skills &amp; <em>tools.</em></h2>
        <div className="project-grid">{skills.map(s => <article className="box" key={s.title}><h3>{s.title}</h3><div className="tags">{s.items.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
      </section>
      <section id="contact" className="section"><p className="kicker">06 / CONTACT</p><h2>Let’s <em>connect.</em></h2><p>Open to co-op placements, internships and interesting projects.</p>
        <div className="actions"><a className="primary" href={`mailto:${site.email}`}>Email me</a><a href={site.linkedin}>LinkedIn <ArrowUpRight size={16}/></a></div>
      </section>
    </div>
    <footer>© Bhrugu Varia · <a href="#home">Back to top</a></footer>
  </main>;
}
