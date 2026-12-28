"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { experience, projects, site, stats } from "@/data/content";

const sections = ["About", "Projects", "Experience", "Services", "Gallery", "Contact"];
const artworks = [
  { src: "/projects/football-cutout.webp", title: "Messi & Ronaldo", category: "Football portrait", description: "A split portrait exploring the visual contrast between two football icons." },
  { src: "/projects/lum-clean.webp", title: "LUM Island", category: "Campaign illustration", description: "A playful campaign world built around LUM Mobile, combining character and cityscape." },
  { src: "/projects/samay-latent.webp", title: "India’s Got Latent", category: "Editorial illustration", description: "A colorful illustration of Samay Raina and the stage of India’s Got Latent." },
  { src: "/projects/yamal-cutout.webp", title: "Lamine Yamal", category: "Football illustration", description: "A gesture study of Yamal celebrating on the pitch." },
  { src: "/projects/delivery-cutout.webp", title: "Food delivery", category: "Social illustration", description: "An editorial illustration depicting a food delivery worker carrying an order." }
];
const offerings = [
  { title: "Graphic design", category: "Create", description: "Visual design for brands, campaigns and digital content, from the first concept to final assets.", deliverables: ["Brand identity and logo concepts", "Illustration, posters and social graphics", "Campaign visuals and export files"], process: ["Discuss your audience and visual direction", "Explore concepts and refine the design", "Deliver assets in the formats you need"] },
  { title: "Google advertising", category: "Advertise", description: "Plan and manage Google Ads campaigns around your business goals and audience.", deliverables: ["Campaign and keyword planning", "Ad copy and campaign setup", "Performance reporting and refinements"], process: ["Define your goals and budget", "Plan campaigns and prepare ads", "Review performance and suggest changes"] },
  { title: "Business data systems", category: "Manage", description: "Build systems where users submit information, your business stores it, and your team can find and use it later.", deliverables: ["Forms and data collection interfaces", "Structured databases and records", "Search, reporting and workflow integration"], process: ["Map what information you collect", "Design input forms and data storage", "Build views and workflows for using the records"] },
  { title: "Custom business bots", category: "Assist", description: "Create tailored bots that answer common questions or help staff carry out routine business tasks.", deliverables: ["Conversation and task design", "Bot integration with approved business sources", "Handoff and usage documentation"], process: ["Identify questions and tasks", "Design the conversation and connect tools", "Review responses and refine the experience"] },
  { title: "Web interfaces", category: "Build", description: "Responsive websites and useful interfaces for your ideas or business.", deliverables: ["Responsive page layouts", "Interactive UI components", "Source code and handoff"], process: ["Discuss goals and audience", "Design the page structure", "Build and refine the interface"] },
  { title: "Data dashboards", category: "Analyze", description: "Turn scattered data into clear reports and visual views for decisions.", deliverables: ["Data preparation", "Interactive charts and reports", "Dashboard handoff"], process: ["Review your data and questions", "Define key metrics", "Build and refine the dashboard"] },
  { title: "Workflow automation", category: "Automate", description: "Reduce repetitive work with connected workflows and practical integrations.", deliverables: ["Workflow mapping", "n8n automation", "Setup and usage notes"], process: ["Map the manual process", "Connect the workflow steps", "Review results and hand off"] }
];
const skillExamples = [
  { title: "Data & analytics", tools: ["Power BI", "SQL", "Excel", "ETL"], use: "I clean and combine datasets, define useful metrics and build dashboards that make trends easy to understand.", example: "At 10X Digital Advertising Agency, I built marketing dashboards and prepared multi-channel data for analysis." },
  { title: "Programming", tools: ["Python", "JavaScript", "Java", "C / C++"], use: "I use code to build application logic, work with data and connect interfaces to services.", example: "Debt Burster brings debt tracking and repayment suggestions into a single web interface." },
  { title: "Automation", tools: ["n8n", "API integration", "PowerShell"], use: "I connect tools and automate repeated steps so teams spend less time transferring information manually.", example: "At Crest Technologies, I designed an outreach workflow that reduced manual prospecting time by about 70%." },
  { title: "IT operations", tools: ["Windows", "macOS", "Linux", "Active Directory"], use: "I use operating system and support tools to organize work, troubleshoot everyday issues and assist users.", example: "I apply structured troubleshooting and documentation to help keep technical tasks clear and repeatable." },
  { title: "Visual design", tools: ["Figma", "Canva", "Inkscape"], use: "I develop visual concepts, create illustrations and prepare consistent graphics for campaigns and digital interfaces.", example: "The LUM campaign combines character illustration and a distinctive visual world." }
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
  const [skill, setSkill] = useState(0);
  const [artIndex, setArtIndex] = useState(0);
  const [showBrand, setShowBrand] = useState(false);
  const heroTitle = useRef<HTMLHeadingElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const updateBrand = () => {
      const title = heroTitle.current;
      const nav = navigation.current;
      if (title && nav) setShowBrand(title.getBoundingClientRect().bottom <= nav.getBoundingClientRect().bottom);
    };
    updateBrand();
    window.addEventListener("scroll", updateBrand, { passive: true });
    window.addEventListener("resize", updateBrand);
    return () => {
      window.removeEventListener("scroll", updateBrand);
      window.removeEventListener("resize", updateBrand);
    };
  }, []);
  function moveArt(direction: number) {
    setArtIndex(i => (i + direction + artworks.length) % artworks.length);
  }
  const selected = offerings[Math.max(0, service)];
  return <main className="site studio-theme palette-0">
    <a className="skip" href="#main-content">Skip to content</a>
    <nav ref={navigation} aria-label="Main navigation">
      <a className={`brand ${showBrand ? "brand-visible" : "brand-hidden"}`} href="#home" tabIndex={showBrand ? 0 : -1} aria-hidden={!showBrand} onClick={() => setMenu(false)}>Bhrugu Varia<span>_</span></a>
      <button className="menu-toggle" aria-expanded={menu} aria-controls="nav-links" aria-label="Toggle navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      <div id="nav-links" className={`links ${menu ? "open" : ""}`}>
        {sections.map(s => <a key={s} href={`#${s.toLowerCase()}`} onClick={() => setMenu(false)}>{s}</a>)}
      </div>
      <button className="theme-switch" aria-label={dark ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={dark} onClick={() => { document.documentElement.dataset.theme = dark ? "light" : "dark"; setDark(!dark); }}>
        {dark ? <Sun size={18}/> : <Moon size={18}/>}<span>{dark ? "Light" : "Dark"}</span>
      </button>
    </nav>
    <div id="main-content">
      <section id="home" className="hero section">
        <div className="hero-copy"><p className="kicker">PERSONAL PORTFOLIO / VOL. 01</p>
          <h1 ref={heroTitle}>Bhrugu<br /><em>Varia.</em></h1>
          <p className="intro">Computer Science student and developer exploring data, automation and visual design. Based in Regina, Canada.</p>
          <div className="actions"><a className="primary" href="#projects">View selected work <ArrowUpRight size={17}/></a><a href="/Bhrugu-Varia-Resume.pdf" download><ArrowDownToLine size={17}/> Download resume</a></div>
          <div className="edition-note"><span>REGINA, SK</span><span>AVAILABLE FOR CO-OP</span></div>
          <div className="catalogue-index" aria-label="Portfolio contents">
            <span>EXPLORE</span><a href="#about">01 About</a><a href="#projects">02 Projects</a><a href="#experience">03 Experience</a>
          </div>
        </div>
        <div className="hero-studio">
        <div className="hero-artwork">
          <div className="artwork-top"><span>FIG. 01 / COMPUTER STUDIES</span><span>GREEN INK</span></div>
          <svg className="tv-plate" viewBox="0 0 440 300" role="img" aria-label="Vintage television with a pixel portrait placeholder">
            <defs>
              <linearGradient id="wood" x2="0" y2="1"><stop stopColor="#a66b3f"/><stop offset="1" stopColor="#624128"/></linearGradient>
              <radialGradient id="glass"><stop stopColor="#749278"/><stop offset="1" stopColor="#273d32"/></radialGradient>
              <pattern id="scanlines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 3H4" stroke="#101b15" opacity=".25"/></pattern>
            </defs>
            <g stroke="#503723" strokeWidth="3" strokeLinejoin="round">
              <path d="M164 60L135 19M185 60L222 13" fill="none"/><circle cx="135" cy="19" r="4" fill="#886440"/><circle cx="222" cy="13" r="4" fill="#886440"/>
              <path d="M143 66Q149 51 176 51Q201 51 208 66" fill="#715031"/>
              <path d="M55 64Q48 64 46 78L46 240Q46 250 58 251H379Q393 251 393 239V79Q393 64 379 64Z" fill="url(#wood)"/>
              <path d="M57 76H321V238H57Z" fill="#c19a6a"/>
              <rect x="65" y="82" width="248" height="148" rx="25" fill="#30362c"/>
              <rect x="73" y="89" width="232" height="134" rx="21" fill="url(#glass)" stroke="#202a22"/>
              <rect x="328" y="77" width="53" height="160" rx="4" fill="#a57548"/>
              <circle cx="354" cy="102" r="15" fill="#d0b488"/><path d="M354 91V111" stroke="#624128"/>
              <circle cx="354" cy="137" r="12" fill="#d0b488"/><path d="M354 129L350 145"/>
              <rect x="336" y="158" width="36" height="67" rx="3" fill="#4f3929"/>
              {Array.from({length:10},(_,i)=><path key={i} d={`M340 ${163+i*6}h28`} stroke="#ad8558" strokeWidth="2"/>)}
              <path d="M73 252l-4 13h34l4-13M330 252l4 13h34l-4-13" fill="#624128"/>
            </g>
            <g shapeRendering="crispEdges" transform="translate(133 96) scale(3)">
              <path d="M7 39v-5h5v-4h20v4h5v5Z" fill="#22372d"/>
              <path d="M15 28h14v7H15Z" fill="#bf865a"/>
              <path d="M11 12h22v14h-3v5h-5v3h-8v-3h-4v-5h-2Z" fill="#d6a477"/>
              <path d="M10 17V8h3V5h5V3h11v2h4v4h2v10h-3v-6h-4v-3h-8v3h-5v6Z" fill="#263027"/>
              <path d="M14 18h6v2h-6zm10 0h6v2h-6z" fill="#493c2c"/>
              <path d="M19 26h8v2h-8z" fill="#86563e"/>
              <path d="M10 36h5v3h-5zm19-2h4v5h-4z" fill="#69816a"/>
            </g>
            <rect x="74" y="90" width="230" height="132" rx="20" fill="url(#scanlines)" pointerEvents="none"/>
            <path d="M85 105q30-14 64-10" stroke="#e2efd1" strokeWidth="3" opacity=".2" fill="none"/>
            <text x="84" y="211" fontFamily="monospace" fontSize="8" fill="#b9d4a7">CH 01</text>
            <circle cx="299" cy="244" r="2.5" fill="#b6dd80"/>
          </svg>
          <div className="artwork-bottom"><div><small>STUDIO BROADCAST</small><strong>Channel 01 / Bhrugu</strong></div></div>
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
        <p>Select a skill area to see how I apply it.</p>
        <div className="mobile-entries">
          {skillExamples.map((s, i) => <div className="mobile-entry" key={s.title}>
            <button type="button" aria-expanded={skill === i} onClick={() => setSkill(skill === i ? -1 : i)}><span>0{i + 1} / {s.title}</span><span aria-hidden="true">{skill === i ? "−" : "+"}</span></button>
            {skill === i && <div className="mobile-entry-body"><div className="file-tags">{s.tools.map(t => <span key={t}>{t}</span>)}</div><p>{s.use}</p><p><strong>In practice:</strong> {s.example}</p></div>}
          </div>)}
        </div>
        <div className="skill-explorer">
          <div className="skill-choices" aria-label="Skill areas">
            {skillExamples.map((s, i) => <button key={s.title} type="button" aria-pressed={skill === i} onClick={() => setSkill(i)}><span>0{i + 1}</span> {s.title}</button>)}
          </div>
          <article className="skill-story" aria-live="polite">
            <p className="kicker">SKILL NOTE / 0{skill + 1}</p>
            <h3>{skillExamples[Math.max(0, skill)].title}</h3>
            <div className="file-tags">{skillExamples[Math.max(0, skill)].tools.map(t => <span key={t}>{t}</span>)}</div>
            <h4>How I use it</h4><p>{skillExamples[Math.max(0, skill)].use}</p>
            <h4>In practice</h4><p>{skillExamples[Math.max(0, skill)].example}</p>
          </article>
        </div>
      </section>
      <section id="services" className="section">
        <p className="kicker">05 / SERVICES / WORK WITH ME</p><h2>What I can <em>create.</em></h2>
        <p>Explore an offering to see what we could build together.</p>
        <div className="mobile-entries">
          {offerings.map((s, i) => <div className="mobile-entry" key={s.title}>
            <button type="button" aria-expanded={service === i} onClick={() => setService(service === i ? -1 : i)}><span>0{i + 1} / {s.title}</span><span aria-hidden="true">{service === i ? "−" : "+"}</span></button>
            {service === i && <div className="mobile-entry-body"><p>{s.description}</p><ul>{s.deliverables.map(d => <li key={d}>{d}</li>)}</ul><a href={`mailto:${site.email}?subject=${encodeURIComponent("Project inquiry: " + s.title)}`}>Discuss this service <ArrowUpRight size={15}/></a></div>}
          </div>)}
        </div>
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
        <div className="artist-note">
          <p>I create illustrations under <strong>_theilluminator</strong> because I like turning the things that catch my attention into visual stories. Sport, culture and everyday life give me ideas; drawing lets me explore them through expression, color and composition.</p>
          <p>I start with a subject and a rough sketch, then build the shapes, outlines and colors until the image has its own character. This archive brings together the pieces I’ve made along the way.</p>
        </div>
        <div className="print-gallery">
          <div className={`print-stage ${artIndex === 3 || artIndex === 4 ? "sticker-art" : ""}`}>
            <button className="print-enlarge" type="button" aria-label={`Enlarge ${artworks[artIndex].title}`} onClick={() => viewer.current?.showModal()}>
              <img key={artIndex} src={artworks[artIndex].src} alt={artworks[artIndex].title} loading="lazy"/>
              <span>View full size <ArrowUpRight size={16}/></span>
            </button>
            <div className="print-caption" aria-live="polite">
              <p className="kicker">PLATE / {String(artIndex + 1).padStart(2, "0")}</p>
              <h3>{artworks[artIndex].title}</h3>
              <p className="print-category">{artworks[artIndex].category}</p>
              <p>{artworks[artIndex].description}</p>
              {artworks.length > 1 && <div className="print-controls">
                <button type="button" onClick={() => moveArt(-1)} aria-label="Previous artwork">←</button>
                <span>{String(artIndex + 1).padStart(2, "0")} / {String(artworks.length).padStart(2, "0")}</span>
                <button type="button" onClick={() => moveArt(1)} aria-label="Next artwork">→</button>
              </div>}
            </div>
          </div>
          {artworks.length > 1 && <div className="print-strip" aria-label="Choose an illustration">
            {artworks.map((art, i) => <button type="button" key={art.src} aria-pressed={artIndex === i} aria-label={`Show ${art.title}`} onClick={() => setArtIndex(i)}>
              <img src={art.src} alt="" loading="lazy"/><span>0{i + 1}</span>
            </button>)}
          </div>}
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
