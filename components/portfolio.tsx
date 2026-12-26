"use client";

import { useState } from "react";
import { ArrowDownToLine, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { experience, projects, site, skills, stats } from "@/data/content";

const sections = ["About", "Experience", "Projects", "Gallery", "Contact"];
const cases = [
  { problem: "Debt information can be scattered across multiple sources.", contribution: "Built a dashboard to organize debts and generate repayment plans.", result: "A unified view of debt and actionable repayment suggestions." },
  { problem: "Flight status information needs a clear search interface.", contribution: "Contributed to search views, data retrieval and accessible UI in a course team.", result: "A working flight search experience." },
  { problem: "Manual prospecting took substantial time.", contribution: "Designed an n8n email outreach pipeline around client requirements.", result: "Approximately 70% less manual prospecting time." },
  { problem: "Create a cohesive visual identity for a campaign.", contribution: "Developed illustration led art direction and social visuals.", result: "A consistent visual system for digital storytelling." }
];
const commands: Record<string, string> = {
  whoami: "Bhrugu Varia · Computer Science student at the University of Regina",
  skills: skills.map(s => s.title + ": " + s.items.join(", ")).join("\n"),
  projects: projects.map(p => p.title).join(" · "),
  help: "Available commands: whoami, skills, projects, help, clear"
};

export default function Portfolio() {
  const [dark, setDark] = useState(false);
  const [menu, setMenu] = useState(false);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState(["$ whoami", commands.whoami]);
  return <main className="site">
    <a className="skip" href="#main-content">Skip to content</a>
    <nav aria-label="Main navigation">
      <a className="brand" href="#home" onClick={() => setMenu(false)}>BV<span>_</span></a>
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
        <div className="terminal">
          <div className="terminal-title">● ● ● <span>~/bhrugu/portfolio</span></div>
          <div className="terminal-output" aria-live="polite">{history.map((line, i) => <div key={i}>{line}</div>)}</div>
          <form onSubmit={e => { e.preventDefault(); const cmd = input.trim().toLowerCase(); if (!cmd) return; setHistory(old => cmd === "clear" ? [] : [...old, "$ " + cmd, commands[cmd] ?? "Unknown command. Type help."]); setInput(""); }}>
            <label htmlFor="command">$</label><input id="command" value={input} onChange={e => setInput(e.target.value)} placeholder="Try skills or projects" autoComplete="off" spellCheck={false}/>
            <button type="submit">Run</button>
          </form>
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
      <section id="gallery" className="section"><p className="kicker">04 / DESIGN</p><h2>Graphic design <em>gallery.</em></h2>
        <div className="project-grid gallery-images">
          <figure><img src="/projects/illustration-01.png" alt="Illustration study one"/><figcaption>Illustration study 01</figcaption></figure>
          <figure><img src="/projects/illustration-02.png" alt="Illustration study two"/><figcaption>Illustration study 02</figcaption></figure>
        </div>
        <article className="box project lum"><div className="project-art" aria-hidden="true"><span>LUM</span> / Visual identity</div><div className="project-body"><h3>The LUM Campaign</h3><p>Illustration, campaign art direction and digital storytelling from _theilluminator.</p><a href={site.illustrator}>View work on Instagram <ArrowUpRight size={16}/></a></div></article>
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
