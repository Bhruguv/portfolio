"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, X } from "lucide-react";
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
  const [channel, setChannel] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [tuning, setTuning] = useState(false);
  const tuneTimer = useRef<number | null>(null);
  function changeChannel() {
    if (tuneTimer.current !== null) window.clearTimeout(tuneTimer.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setChannel(c => (c + 1) % 4); return; }
    setTuning(true);
    tuneTimer.current = window.setTimeout(() => {
      setChannel(c => (c + 1) % 4);
      setTuning(false);
      tuneTimer.current = null;
    }, 650);
  }
  useEffect(() => () => { if (tuneTimer.current !== null) window.clearTimeout(tuneTimer.current); }, []);
  const broadcasts = [
    { name: "Bhrugu", src: "/projects/bhrugu-portrait-v2.svg" },
    { name: "LUM Island", src: "/projects/lum-clean.webp" },
    { name: "Debt Burster", src: "/projects/debtburster.png" },
    { name: "Messi & Ronaldo", src: "/projects/football-cutout.webp" }
  ];
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!reduced.matches);
    update();
    reduced.addEventListener("change", update);
    return () => reduced.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(changeChannel, 5000);
    return () => window.clearInterval(timer);
  }, [playing]);
  const [dark, setDark] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    let saved: string | null = null;
    try { saved = localStorage.getItem("portfolio-mode"); } catch {}
    const apply = (value: boolean) => {
      document.documentElement.dataset.theme = value ? "dark" : "light";
      setDark(value);
    };
    apply(saved ? saved === "dark" : media.matches);
    const onChange = (event: MediaQueryListEvent) => {
      try { if (localStorage.getItem("portfolio-mode")) return; } catch {}
      apply(event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
  function toggleTheme() {
    const next = document.documentElement.dataset.theme !== "dark";
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
    try { localStorage.setItem("portfolio-mode", next ? "dark" : "light"); } catch {}
    try {
      const audio = audioRef.current ?? (audioRef.current = new AudioContext());
      void audio.resume();
      const length = Math.floor(audio.sampleRate * .035);
      const buffer = audio.createBuffer(1, length, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 8);
      const source = audio.createBufferSource();
      const filter = audio.createBiquadFilter();
      const gain = audio.createGain();
      source.buffer = buffer; filter.type = "bandpass"; filter.frequency.value = 2300;
      gain.gain.value = .18;
      source.connect(filter); filter.connect(gain); gain.connect(audio.destination); source.start();
    } catch {}
  }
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
          <svg className="tv-plate" viewBox="0 0 440 310" role="img" aria-label="Vintage television displaying a hand drawn pixel portrait of Bhrugu">
            <defs>
              <linearGradient id="wood" x2="0" y2="1"><stop stopColor="#b78350"/><stop offset="1" stopColor="#654329"/></linearGradient>
              <pattern id="scanlines" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 3H4" stroke="#101b15" opacity=".22"/></pattern>
              <clipPath id="screen-clip"><rect x="43" y="65" width="303" height="199" rx="22"/></clipPath>
            </defs>
            <g stroke="#513822" strokeWidth="3" strokeLinejoin="round">
              <path d="M165 52L132 12M187 52L226 8" fill="none"/><circle cx="132" cy="12" r="4" fill="#886440"/><circle cx="226" cy="8" r="4" fill="#886440"/>
              <path d="M143 55Q150 43 176 43Q201 43 209 55" fill="#715031"/>
              <path d="M30 53Q20 53 20 68V274Q20 284 32 284H408Q420 284 420 270V68Q420 53 405 53Z" fill="url(#wood)"/>
              <rect x="31" y="59" width="327" height="214" rx="25" fill="#c19a6a"/>
              <rect x="37" y="62" width="315" height="205" rx="24" fill="#30362c"/>
              <rect x="365" y="61" width="44" height="211" rx="5" fill="#a57548"/>
              <circle cx="387" cy="91" r="14" fill="#d0b488"/><path d="M387 80V102" stroke="#624128"/>
              <circle cx="387" cy="127" r="12" fill="#d0b488"/><path d="M387 119L382 135"/>
              <rect x="372" y="148" width="30" height="108" rx="3" fill="#4f3929"/>
              {Array.from({length:16},(_,i)=><path key={i} d={`M376 ${154+i*6}h22`} stroke="#ad8558" strokeWidth="2"/>)}
              <path d="M51 285l-4 11h36l4-11M352 285l4 11h36l-4-11" fill="#624128"/>
            </g>
            <g clipPath="url(#screen-clip)">
              {broadcasts.map((broadcast, index) => (
                <image key={broadcast.src} href={broadcast.src} x="43" y="65" width="303" height="199"
                  preserveAspectRatio={index === 0 ? "none" : "xMidYMid meet"}
                  visibility={channel === index ? "visible" : "hidden"}
                  style={{imageRendering:index === 0 ? "pixelated" : "auto"}}/>
              ))}
              {tuning && <g className="tv-tuning" pointerEvents="none">
                <rect x="43" y="65" width="303" height="199" fill="#28342c"/>
                {Array.from({length:50},(_,i) => <path key={i} d={`M43 ${66+i*4}h303`} stroke={i%3 === 0 ? "#dbe3cb" : "#82957e"} strokeWidth={i%4 === 0 ? 2 : 1} opacity={.25+(i%5)*.13}/>)}
                <rect className="tuning-band" x="43" y="145" width="303" height="9" fill="#e6ecd8" opacity=".7"/>
                <text x="194" y="169" textAnchor="middle" fill="#e6ecd8" fontFamily="monospace" fontSize="11">TUNING...</text>
              </g>}
              <rect x="43" y="65" width="303" height="199" fill="url(#scanlines)" pointerEvents="none"/>
              <path d="M48 82q28-15 79-13" stroke="#e2efd1" strokeWidth="3" opacity=".18" fill="none"/>
              <text x="53" y="251" fontFamily="monospace" fontSize="9" fill="#d0dfb6">{`CH 0${channel + 1}`}</text>
            </g>
          </svg>
          <div className="artwork-bottom"><div><small>STUDIO BROADCAST</small><strong>{`Channel 0${channel + 1} / ${broadcasts[channel].name}`}</strong></div>
            <div className="broadcast-controls">
              <button type="button" onClick={changeChannel} disabled={tuning} aria-label="Next TV channel">Next →</button>
              <button type="button" onClick={() => setPlaying(!playing)}>{playing ? "Pause" : "Play"}</button>
            </div>
          </div>
        </div>
        <button type="button" className="wall-switch" role="switch" aria-label="Dark mode" aria-checked={dark} onClick={toggleTheme}>
          <span className="wall-switch__screw wall-switch__screw--top" aria-hidden="true"/>
          <span className="wall-switch__well" aria-hidden="true"><span className="wall-switch__rocker"><span className="wall-switch__dot"/></span></span>
          <span className="wall-switch__screw wall-switch__screw--bottom" aria-hidden="true"/>
        </button>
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
