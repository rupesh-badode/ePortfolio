import { useEffect, useState } from 'react'
import Scene from './Scene'
import { Photo, Services, HireForm } from './Extras'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaCode, FaServer, FaDatabase, FaLayerGroup, FaTools, FaExternalLinkAlt } from 'react-icons/fa'
import { SiReact, SiNodedotjs, SiExpress, SiMongodb, SiJavascript, SiRedux, SiTailwindcss, SiFirebase } from 'react-icons/si'
import { links, skills, jobs, projects } from './data'

const contactIcons = { Email: FaEnvelope, Phone: FaPhone, GitHub: FaGithub, LinkedIn: FaLinkedin }
const skillIcons = [FaCode, FaServer, FaDatabase, FaLayerGroup, FaTools]
const tech = [[SiReact,'React','#61dafb'],[SiNodedotjs,'Node.js','#6cc24a'],[SiExpress,'Express','#ffffff'],[SiMongodb,'MongoDB','#47a248'],[SiJavascript,'JavaScript','#f7df1e'],[SiRedux,'Redux','#a78bfa'],[SiTailwindcss,'Tailwind','#38bdf8'],[SiFirebase,'Firebase','#ffca28']]
const roles = ['MERN Stack Developer', 'React Native Developer']
function Typer() {
  const [s, set] = useState({ w: 0, n: 0, del: false })
  const word = roles[s.w]
  useEffect(() => {
    const full = !s.del && s.n === word.length
    const t = setTimeout(() => set(c => {
      if (full) return { ...c, del: true }
      if (c.del && c.n === 0) return { w: (c.w + 1) % roles.length, n: 0, del: false }
      return { ...c, n: c.n + (c.del ? -1 : 1) }
    }), full ? 1600 : s.del ? 35 : 75)
    return () => clearTimeout(t)
  }, [s, word])
  return <p className="role">{word.slice(0, s.n)}<span className="caret" /></p>
}

// 3D tilt on hover
const tilt = e => {
  const el = e.currentTarget, b = el.getBoundingClientRect()
  const x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5
  el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
}
const reset = e => { e.currentTarget.style.transform = '' }

export default function App() {
  useEffect(() => {
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) x.target.classList.add('in')
    }), { threshold: .15 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
  return <>
    <div className="progress" />
    <div className="blobs" aria-hidden="true"><i /><i /><i /></div>
    <Scene />
    <nav><a href="#top">RB</a><div>{['About','Skills','Work','Hire'].map(x =>
      <a key={x} href={'#' + x.toLowerCase()}>{x}</a>)}</div></nav>
    <main id="top">
      <header>
        <Photo />
        <h1><span>Rupesh</span><span className="outline">Badode</span></h1>
        <Typer />
        <a className="btn" href="#work">See my work</a>
        <a className="btn ghost" href="#hire">Hire me</a>
        <div className="social">{Object.entries(links).map(([k, v]) => { const I = contactIcons[k]; return <a key={k} href={v} aria-label={k}><I /></a> })}</div>
      </header>
      <div className="marquee" aria-hidden="true"><div>{[...tech, ...tech].map(([I, x, c], i) => <span key={i}><I color={c} /> {x}</span>)}</div></div>
      <div className="stats">{[['1.2+','Years experience'],['3','Featured apps and platforms'],[String(Object.values(skills).flat().length),'Tools and skills']].map(([n,t]) =>
        <div key={t}><b>{n}</b><span>{t}</span></div>)}</div>
      <section id="about" className="reveal">
        <h2>About</h2>
        <p className="lead">MERN Stack Developer with 1.2+ years of hands-on experience building responsive, user-friendly web and mobile apps. I care about clean, maintainable and scalable code.</p>
        <p>B.Tech in Computer Science and Engineering, SDITS Khandwa, 2024. Based in Khandwa, Madhya Pradesh.</p>
      </section>
      <section id="skills" className="reveal">
        <h2>Skills</h2>
        {Object.entries(skills).map(([k, v], i) => { const I = skillIcons[i]; return <div className="row" key={k}>
          <h3><I /> {k}</h3><ul>{v.map(x => <li key={x}>{x}</li>)}</ul></div> })}
      </section>
      <section id="experience" className="reveal">
        <h2>Experience</h2>
        {jobs.map(j => <div className="row" key={j.company}>
          <p>{j.time}</p><div><h3>{j.role}</h3><p>{j.company}</p><p>{j.text}</p></div></div>)}
      </section>
      <section id="work" className="reveal">
        <h2>Work</h2>
        <div className="grid">{projects.map(p =>
          <article key={p.name} onPointerMove={tilt} onPointerLeave={reset}>
            <h3>{p.name}</h3><p>{p.text}</p>
            <ul>{p.stack.map(x => <li key={x}>{x}</li>)}</ul>
            <a href={p.url} target="_blank" rel="noreferrer">{p.cta} <FaExternalLinkAlt /></a>
          </article>)}</div>
      </section>
      <Services />
      <section id="hire" className="reveal">
        <h2>Hire me</h2>
        <HireForm />
        {Object.entries(links).map(([k, v]) => { const I = contactIcons[k]; return <a className="btn ghost" key={k} href={v}><I /> {k}</a> })}
      </section>
    </main>
  </>
}
