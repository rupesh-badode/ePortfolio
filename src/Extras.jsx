import { useState } from 'react'
import { FaGlobe, FaMobileAlt, FaServer, FaPaperPlane, FaCheckCircle } from 'react-icons/fa'

// Photo: put your picture at public/profile.jpg
export function Photo() {
  const [missing, setMissing] = useState(false)
  return <div className="photo">
    <div>{missing ? <b>RB</b> : <img src="/profile.jpg" alt="Rupesh Badode" onError={() => setMissing(true)} />}</div>
    <span><i /> Open to freelance work</span>
  </div>
}

const services = [
  [FaGlobe, 'Web apps', 'MERN websites, dashboards and business platforms.'],
  [FaMobileAlt, 'Mobile apps', 'Android and iOS apps with React Native and Expo.'],
  [FaServer, 'APIs and backend', 'REST APIs, JWT auth and MongoDB databases.']
]
export function Services() {
  return <section id="services" className="reveal">
    <h2>What I can build for you</h2>
    <div className="grid">{services.map(([Icon, title, text]) =>
      <article key={title}><Icon className="big" /><h3>{title}</h3><p>{text}</p></article>)}</div>
  </section>
}

const types = ['Website / web app', 'Mobile app', 'Backend / API', 'Full-time role', 'Other']

export function HireForm() {
  const [status, setStatus] = useState('idle')
  const [type, setType] = useState(types[0])
  const [text, setText] = useState('')
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      const res = await fetch('https://formsubmit.co/ajax/rupeshbadode77@gmail.com', {
        method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(form)
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error()
      setStatus('sent')
    } catch { setStatus('error') }
  }
  if (status === 'sent') return <div className="form done" role="status">
    <FaCheckCircle />
    <h3>Request sent</h3><p>Thank you. I will reply to your email.</p>
    <button className="btn" onClick={() => { setText(''); setStatus('idle') }}>Send another request</button>
  </div>
  return <form className="form" onSubmit={send}>
    <input type="hidden" name="_subject" value="New hire request from portfolio" />
    <input type="text" name="_honey" className="honey" tabIndex="-1" autoComplete="off" />
    <fieldset className="full"><legend>What do you need?</legend>{types.map(x =>
      <label className="chip" key={x}><input type="radio" name="project" value={x} checked={type === x} onChange={() => setType(x)} /><span>{x}</span></label>)}
    </fieldset>
    <label>Your name<input name="name" autoComplete="name" placeholder="Full name" required /></label>
    <label>Your email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
    <label className="full">Budget (optional)<input name="budget" placeholder="Amount and currency" /></label>
    <label className="full">Project details<textarea name="message" rows="5" maxLength="1000" placeholder="What are you building, and by when?" value={text} onChange={e => setText(e.target.value)} required /><small>{text.length}/1000</small></label>
    <button className="btn" disabled={status === 'sending'}><FaPaperPlane /> {status === 'sending' ? 'Sending…' : 'Send request'}</button>
    {status === 'error' && <p className="full error" role="alert">Could not send. Your text is still here. Try again or email rupeshbadode77@gmail.com.</p>}
  </form>
}
