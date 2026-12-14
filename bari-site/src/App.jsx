import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import Asterisk, { Wordmark } from './Asterisk.jsx'
import { projects } from './portfolio.js'
import { Facts, ForYou, Preview, Method, Pricing, About, Faq, Contact } from './Sections.jsx'

const INK = '#4A1640'
const spring = { type: 'spring', stiffness: 90, damping: 22, mass: 1.1 }

function useWidth() {
  const [w, setW] = useState(typeof window === 'undefined' ? 1280 : window.innerWidth)
  useEffect(() => {
    const on = () => setW(window.innerWidth)
    window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return w
}

const links = [['Work', 'work'], ['Process', 'process'], ['Pricing', 'pricing'], ['About', 'about'], ['FAQ', 'faq']]
function Nav() {
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 20)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <header className={`cnav ${solid ? 'solid' : ''}`}>
      <a href="#top" className="cnav-logo" aria-label="Bari Studio"><Wordmark size={26} color={INK} dot="#FF5FA8" /></a>
      <nav className="cnav-links" aria-label="Main">
        {links.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}
      </nav>
      <a href="#contact" className="btn-dark sm">Free preview</a>
    </header>
  )
}

function Card({ p, i, off, onPick, onOpen, spread }) {
  const abs = Math.abs(off)
  const isActive = off === 0
  return (
    <motion.button
      type="button"
      className={`gcard ${isActive ? 'is-active' : ''}`}
      aria-label={`${p.name}, ${p.kind}${isActive ? (p.url ? ' — visit the site (opens in a new tab)' : ' — see the screens') : ''}`}
      onClick={isActive ? onOpen : onPick}
      initial={{ y: 120, opacity: 0 }}
      animate={{
        x: off * spread,
        y: abs * 16 + (isActive ? -8 : 0),
        rotateY: off * -16,
        rotate: off * 2.5,
        scale: 1 - abs * 0.05,
        opacity: abs > 2 ? 0 : 1,
      }}
      whileHover={{ y: abs * 16 - 14 }}
      transition={spring}
      style={{ zIndex: 10 - abs, transformPerspective: 1200 }}
    >
      <div className="gart shot"><img src={p.shots[0]} alt="" loading="lazy" draggable="false" /></div>
      <div className="gbody">
        <p className="gname">{p.name}</p>
        <p className="gkind">{p.kind}</p>
        <p className="gdesc">{p.desc}</p>
        <span className="gmore">{p.url ? 'Visit the site ↗' : 'See the screens →'}</span>
      </div>
    </motion.button>
  )
}

function Lightbox({ p, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <motion.div className="lb-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="lb-card" initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95, y: 30 }}
        style={{ background: '#FFFCFA' }} onClick={e => e.stopPropagation()} transition={spring}>
        <div className="lb-head">
          <div>
            <p className="lb-name">{p.name}</p>
            <p className="lb-kind">{p.kind}</p>
          </div>
          <button className="lb-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="lb-body">
          <div className="lb-shots">
            {p.shots.map((src, k) => <img key={src} src={src} alt={`${p.name}, screen ${k + 1}`} loading="lazy" />)}
          </div>
          <div className="lb-info">
            <p className="lb-tag">Concept project</p>
            <p className="lb-lead">{p.lead}</p>
            <ul>
              {p.bullets.map(b => <li key={b}>{b}</li>)}
            </ul>
            <a href="#contact" onClick={onClose} className="btn-dark">Get a free preview like this →</a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Fan() {
  const w = useWidth()
  const spread = w < 640 ? 150 : w < 1024 ? 220 : 290
  const [active, setActive] = useState(2)
  const [open, setOpen] = useState(null)
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || open) return
    const t = setInterval(() => setActive(a => (a + 1) % projects.length), 6000)
    return () => clearInterval(t)
  }, [paused, open])
  const n = projects.length
  const go = d => { setPaused(true); setActive(a => (a + d + n) % n) }
  return (
    <>
      <div className="gstage-bg" aria-hidden="true" />
      <motion.div className="gfan" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onPanEnd={(_, info) => { if (Math.abs(info.offset.x) < 40) return; go(info.offset.x < 0 ? 1 : -1) }}>
        {projects.map((p, i) => (
          <Card key={p.id} p={p} i={i} off={((i - active + n + 2) % n) - 2} spread={spread}
            onPick={() => { setPaused(true); setActive(i) }}
            onOpen={() => { if (p.url) window.open(p.url, '_blank', 'noopener'); else setOpen(p) }} />
        ))}
      </motion.div>
      <div className="gctrl">
        <div className="garrows">
          <button onClick={() => go(-1)} aria-label="Previous project">‹</button>
          <button onClick={() => go(1)} aria-label="Next project">›</button>
        </div>
        <div className="gpills" role="tablist" aria-label="Projects">
          {projects.map((p, i) => (
            <button key={p.id} role="tab" aria-selected={i === active} className={i === active ? 'on' : ''} onClick={() => { setPaused(true); setActive(i) }}>{p.kind.split(' · ')[0]}</button>
          ))}
        </div>
      </div>
      {createPortal(<AnimatePresence>{open && <Lightbox p={open} onClose={() => setOpen(null)} />}</AnimatePresence>, document.body)}
    </>
  )
}

const fadeUp = (d = 0) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay: d, ease: [0.2, 0.7, 0.2, 1] } })

export default function App() {
  return (
    <>
      <Nav />
      <main className="chero" id="top">
        <motion.p className="tagpill" {...fadeUp(0.05)}><Asterisk size={11} color="#FF5FA8" /> By women, for women <span>· Websites for beauty pros</span></motion.p>
        <motion.h1 {...fadeUp(0.15)}>Your work is <em className="it">beautiful.</em><br />Your website should be <span className="mark">too.</span></motion.h1>
        <motion.p className="clead" {...fadeUp(0.3)}>We design easy, beautiful websites for women-led beauty businesses, so new clients find you, love what they see and book.</motion.p>
        <motion.div className="cbtns" {...fadeUp(0.4)}>
          <a href="#contact" className="btn-dark">Get your free preview →</a>
          <a href="#process" className="btn-ghost">How it works</a>
        </motion.div>
        <Facts />
        <section className="cstage" id="work" aria-label="Sample projects">
          <Fan />
        </section>
      </main>
      <ForYou />
      <Preview />
      <Method />
      <Pricing />
      <About />
      <Faq />
      <Contact />
    </>
  )
}
