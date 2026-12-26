import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FaGlobe, FaMobileAlt, FaServer, FaPaperPlane, FaCheckCircle, FaDownload, FaExternalLinkAlt, FaTimes, FaFilePdf } from 'react-icons/fa'

export const CV_URL = '/Rupesh_Badode_CV.pdf'

export function CvModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  if (!open) return null
  return <div className="modal-backdrop" role="presentation" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="cv-modal-title">
      <div className="modal-head">
        <div className="modal-title">
          <FaFilePdf />
          <h3 id="cv-modal-title">Rupesh Badode — CV</h3>
        </div>
        <div className="modal-actions">
          <a className="btn ghost sm" href={CV_URL} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Open</a>
          <a className="btn sm" href={CV_URL} download="Rupesh_Badode_CV.pdf"><FaDownload /> Download</a>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close CV preview"><FaTimes /></button>
      </div>
      <div className="modal-body">
        <object data={`${CV_URL}#view=FitH`} type="application/pdf" className="cv-frame" aria-label="Rupesh Badode CV PDF preview">
          <div className="cv-fallback">
            <FaFilePdf />
            <p>Inline PDF preview isn&apos;t supported on this browser.</p>
            <div className="actions">
              <a className="btn ghost" href={CV_URL} target="_blank" rel="noreferrer"><FaExternalLinkAlt /> Open CV</a>
              <a className="btn" href={CV_URL} download="Rupesh_Badode_CV.pdf"><FaDownload /> Download PDF</a>
            </div>
          </div>
        </object>
      </div>
    </div>
  </div>
}

// Photo: put your picture at public/profile.jpg
export function Photo() {
  const [missing, setMissing] = useState(false)
  return <div className="photo">
    <div>{missing ? <b>RB</b> : <img src="../public/IMG_1984.png" alt="Rupesh Badode" onError={() => setMissing(true)} />}</div>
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

export function HireForm() {
  const [status, setStatus] = useState('idle')
  const [text, setText] = useState('')
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus('sending')
    try {
      await emailjs.sendForm(
        'service_1s170i5',
        'template_u0fby1e',
        form,
        { publicKey: 'U7XQSvK-2W4g8ZDnc' }
      )
      setStatus('sent')
    } catch (error) {
      console.error('EmailJS Error:', error);

      alert(
        `Email Error: ${error?.status || 'Unknown'} - ${error?.text || error?.message || 'Unknown error'
        }`
      );

      setStatus('error');
    }

  }
  if (status === 'sent') return <div className="form done" role="status">
    <FaCheckCircle />
    <h3>Request sent</h3><p>Thank you. I will reply to your email.</p>
    <button className="btn" onClick={() => { setText(''); setStatus('idle') }}>Send another request</button>
  </div>
  return <form className="form" onSubmit={send}>
    <input type="text" name="_honey" className="honey" tabIndex="-1" autoComplete="off" />
    <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
    <label>Subject<input name="_subject" placeholder="Subject" required /></label>
    <label className="full">Mail<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
    <label className="full">Message<textarea name="message" rows="5" maxLength="1000" placeholder="Write your message" value={text} onChange={e => setText(e.target.value)} required /><small>{text.length}/1000</small></label>
    <button className="btn" disabled={status === 'sending'}><FaPaperPlane /> {status === 'sending' ? 'Sending…' : 'Send request'}</button>
    {status === 'error' && <p className="full error" role="alert">Could not send. Your text is still here. Try again or email rupeshbadode77@gmail.com.</p>}
  </form>
}
