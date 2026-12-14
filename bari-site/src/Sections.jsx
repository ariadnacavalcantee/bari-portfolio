import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView, useSpring, useScroll } from 'framer-motion'
import Asterisk, { Wordmark } from './Asterisk.jsx'

const ease = [0.2, 0.7, 0.2, 1]
const INK = '#4A1640'
// E-mail oficial da Bari: recebe os pedidos do formulário.
export const CONTACT_EMAIL = 'hellobaristudio@outlook.com'
// O conteúdo já nasce visível; a animação é só um leve deslize quando entra na tela.
export const Reveal = ({ children, delay = 0, y = 14, className, style }) => (
  <motion.div className={className} style={style}
    initial={{ y }} whileInView={{ y: 0 }}
    viewport={{ once: true }} transition={{ duration: 0.8, delay, ease }}>
    {children}
  </motion.div>
)
const It = ({ children, className = '' }) => <em className={`it ${className}`}>{children}</em>

/* ---------- fatos rápidos: uma frase só, digitada na introdução ---------- */
// Cada grupo fica junto na mesma linha. 'b' = número em destaque, 'it' = itálico serifado.
const FACT_GROUPS = [
  [['t', 'Free preview']],
  [['b', '2'], ['t', ' rounds of edits']],
  [['t', 'live in '], ['b', '7'], ['t', ' '], ['it', 'days.']],
]
const FACT_TEXT = 'Free preview, 2 rounds of edits, live in 7 days.'
const FACT_TOTAL = FACT_GROUPS.flat().reduce((n, [, t]) => n + t.length, 0)
export function Facts() {
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? FACT_TOTAL : 0)
  useEffect(() => {
    if (n >= FACT_TOTAL) return
    const t = setTimeout(() => setN(v => v + 1), n === 0 ? 1100 : 55)
    return () => clearTimeout(t)
  }, [n])
  const done = n >= FACT_TOTAL
  let left = n, caretShown = false
  const caret = () => { if (caretShown || done) return null; caretShown = true; return <i className="hcaret" /> }
  return (
    <p className="hfact" aria-label={FACT_TEXT}>
      {FACT_GROUPS.map((g, gi) => {
        const out = (
          <span key={gi} aria-hidden="true">
            {g.map(([k, txt], si) => {
              const shown = Math.max(0, Math.min(txt.length, left)); left -= shown
              const typed = txt.slice(0, shown), rest = txt.slice(shown)
              const inner = <>{typed}{rest && caret()}{rest && <span className="ghost">{rest}</span>}</>
              return k === 'b' ? <b key={si}>{inner}</b> : k === 'it' ? <em key={si} className="it">{inner}</em> : <span key={si}>{inner}</span>
            })}
          </span>
        )
        const sep = gi < FACT_GROUPS.length - 1 && (
          <motion.span key={'s' + gi} className="hsep" aria-hidden="true" initial={false} animate={{ opacity: left > 0 ? 1 : 0, scale: left > 0 ? 1 : 0.4 }} transition={{ duration: 0.3 }}>
            <Asterisk size={10} color="#FF5FA8" />
          </motion.span>
        )
        return [out, sep]
      })}
    </p>
  )
}

/* ---------- para quem é ---------- */
const pains = [
  ['New clients can’t find you', 'You’re great at what you do, but Google doesn’t know it yet.'],
  ['Instagram does it all', 'Your prices, address and booking live in DMs and highlights.'],
  ['You gave up on site builders', 'Templates, plugins, settings… and still nothing you love.'],
  ['DMs and calls everywhere', 'The same questions, every day, between clients.'],
]
export function ForYou() {
  return (
    <section className="csec" id="for-you">
      <div className="cwrap">
        <Reveal><p className="ckicker">Is this you?</p></Reveal>
        <Reveal delay={0.05}><h2 className="ch2">This is for you <It>if…</It></h2></Reveal>
        <div className="grid4">
          {pains.map(([t, d], i) => (
            <Reveal key={t} delay={0.1 + i * 0.06} className="gcell">
              <span className="gnum"><It>0{i + 1}</It></span>
              <p className="gtitle">{t}</p>
              <p className="gtext">{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3}><p className="cnote">Two or more? <a href="#contact">Let’s talk →</a></p></Reveal>
      </div>
    </section>
  )
}

/* ---------- o segredo ---------- */
const chat = [
  { me: true, t: 'Hi! We made a free preview of your new site ✨' },
  { me: true, t: 'yoursalon-preview.link', link: true },
  { me: false, t: 'Wait… this is mine? 😍' },
  { me: true, t: 'It can be. Live in about a week!' },
  { me: false, t: 'I love it, let’s do it 💖' },
]
function Chat() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView || n >= chat.length) return
    const t = setTimeout(() => setN(v => v + 1), n === 0 ? 600 : 1000)
    return () => clearTimeout(t)
  }, [inView, n])
  return (
    <div className="cchat" ref={ref}>
      <div className="cchat-top"><span className="cchat-av"><Asterisk size={14} color="#fff" /></span><b>Bari Studio</b><small>online</small></div>
      <div className="cchat-body">
        <AnimatePresence initial={false}>
          {chat.slice(0, n).map((m, i) => (
            <motion.span key={i} className={`cb ${m.me ? 'me' : 'you'} ${m.link ? 'link' : ''}`}
              initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>{m.t}</motion.span>
          ))}
        </AnimatePresence>
      </div>
      {n >= chat.length && <button className="cchat-replay" onClick={() => setN(0)}>↺ replay</button>}
    </div>
  )
}
export function Preview() {
  return (
    <section className="csec tint" id="preview">
      <div className="cwrap ctwo">
        <div>
          <Reveal><p className="ckicker">The Bari secret</p></Reveal>
          <Reveal delay={0.05}><h2 className="ch2 left">You see your new site <span className="chl">before</span> you <It>pay.</It></h2></Reveal>
          <Reveal delay={0.1}><p className="ctext">We don’t ask you to imagine your new website. We design it first, send you the link, and you decide.</p></Reveal>
          <Reveal delay={0.15}><div className="cchips"><span>Free preview</span><span>2 rounds of edits</span><span>Live in about a week</span></div></Reveal>
        </div>
        <Reveal delay={0.1}><Chat /></Reveal>
      </div>
    </section>
  )
}

/* ---------- método ---------- */
const steps = [
  ['Free preview', 'Send us your Instagram. We design a preview of your new site, for free.'],
  ['Make it yours', 'You tell us what to change. Two rounds of edits are included.'],
  ['Go live', 'We publish it with your own domain, in about a week.'],
]
export function Method() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] })
  const draw = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const [step, setStep] = useState(-1)
  useEffect(() => draw.on('change', v => setStep(v < 0.06 ? -1 : v < 0.42 ? 0 : v < 0.8 ? 1 : 2)), [draw])
  return (
    <section className="csec" id="process">
      <div className="cwrap">
        <Reveal><p className="ckicker">How it works</p></Reveal>
        <Reveal delay={0.05}><h2 className="ch2">The <It>Bari</It> method, in 3 steps</h2></Reveal>
        <Reveal delay={0.1}><p className="ctext center">Made for busy salon owners who don’t have time to learn tech, and shouldn’t have to.</p></Reveal>
        <div className="grid3 steps" ref={ref}>
          <motion.span className="sline" style={{ scaleX: draw }} aria-hidden="true" />
          {steps.map(([t, d], i) => (
            <div key={t} className={`cstep ${i <= step ? 'on' : ''}`}>
              <span className="cstep-n">{i + 1}</span>
              <motion.div initial={false} animate={{ opacity: i <= step ? 1 : 0.45, y: i <= step ? 0 : 6 }} transition={{ duration: 0.6, ease }}>
                <p className="gtitle">{t}</p>
                <p className="gtext">{d}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- preços: 3 cards, o site em destaque ---------- */
const plans = [
  { name: 'Website', price: '$750', per: 'one-time', desc: 'Your new site, designed and live.', feats: ['One-page site, made for phones first', 'Booking button + Google Maps', 'Your own domain, in your name', '2 rounds of edits', 'Live in about a week'], featured: true },
  { name: 'Care plan', price: '$75', per: '/month', desc: 'We keep your site fresh for you.', feats: ['Up to 2 updates a month', 'Google profile care', 'Plain-words help by DM'] },
  { name: 'Social media', price: '$450', per: '/month', desc: 'Your Instagram, done for you.', feats: ['8 posts a month', '8 stories a month', 'Captions written for you'] },
]
export function Pricing() {
  return (
    <section className="csec tint" id="pricing">
      <div className="cwrap">
        <Reveal><p className="ckicker">Pricing</p></Reveal>
        <Reveal delay={0.05}><h2 className="ch2">Clear <It>prices,</It> no surprises</h2></Reveal>
        <Reveal delay={0.1}><p className="ctext center">Start with a free preview. Only pay when you love it.</p></Reveal>
        <div className="plans">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={0.12 + i * 0.08} className={`plan ${p.featured ? 'featured' : ''}`}>
              {p.featured && <span className="plan-badge"><Asterisk size={11} color="#FF5FA8" /> Start here</span>}
              <p className="plan-name">{p.name}</p>
              <p className="plan-desc">{p.desc}</p>
              <p className="plan-price">{p.price}<span>{p.per}</span></p>
              <ul className="plan-list">
                {p.feats.map(f => <li key={f}><Asterisk size={10} color="#FF5FA8" />{f}</li>)}
              </ul>
              <a href="#contact" className={p.featured ? 'btn-dark full' : 'btn-ghost full'}>{p.featured ? 'Get your free preview →' : 'Ask about it →'}</a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.3}><div className="plan-notes"><span>Free preview first</span><span>50% to start, 50% on delivery</span><span>Your domain stays in your name</span></div></Reveal>
      </div>
    </section>
  )
}

/* ---------- sobre ---------- */
export function About() {
  return (
    <section className="csec" id="about">
      <div className="cwrap narrow center-all">
        <Reveal><div className="about-mark"><Asterisk size={34} color="#FF5FA8" /></div></Reveal>
        <Reveal delay={0.05}><h2 className="ch2">Two women. One studio. <It>Your glow, online.</It></h2></Reveal>
        <Reveal delay={0.1}><p className="ctext center">We’re two designers and communicators. We started Bari Studio to help women-led beauty businesses look as good online as they do in person. You’ll always talk to one of us, in plain words, with no tech jargon.</p></Reveal>
        <Reveal delay={0.15}><p className="sign">Ariadna & Bianca</p></Reveal>
      </div>
    </section>
  )
}

/* ---------- FAQ ---------- */
const faqs = [
  ['Who owns my website and domain?', 'You do. Your domain and hosting are in your name, and you can take them anywhere, anytime.'],
  ['How long does it take?', 'About a week from your approval of the preview to your site going live.'],
  ['How do I pay?', '50% when we start and 50% when your site is ready. The care plan and social media are billed monthly.'],
  ['Do I need to send photos and texts?', 'Your own photos work best, and we help with the words. If you have none yet, we start with tasteful stock photos.'],
  ['What if I don’t like the preview?', 'No problem. The preview is free, and two rounds of edits are included once we start.'],
  ['What if I want changes later?', 'The care plan covers up to 2 updates a month. Bigger changes get a quote first.'],
]
export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="csec" id="faq">
      <div className="cwrap faq-grid">
        <div>
          <Reveal><p className="ckicker left">FAQ</p></Reveal>
          <Reveal delay={0.05}><h2 className="ch2 left">Questions? <It>We’ve got you.</It></h2></Reveal>
        </div>
        <div className="cfaq">
          {faqs.map(([q, a], i) => {
            const on = open === i
            return (
              <div key={q} className={`cfaq-item ${on ? 'on' : ''}`}>
                <button aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  <span>{q}</span>
                  <motion.span className="cfaq-sign" animate={{ rotate: on ? 45 : 0 }} transition={{ duration: 0.25 }}>+</motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }} style={{ overflow: 'hidden' }}>
                      <p>{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ---------- contato ---------- */
function ContactForm() {
  const [sent, setSent] = useState(false)
  const onSubmit = e => {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const body = `Name: ${f.get('name')}\nBusiness: ${f.get('business')}\nEmail: ${f.get('email')}\nInstagram or website: ${f.get('link') || '-'}\n\n${f.get('msg') || ''}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Free preview request: ' + f.get('business'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  return (
    <form className="cform" onSubmit={onSubmit}>
      <p className="cform-title">Prefer email? <It>Tell us about your business.</It></p>
      <div className="cform-row">
        <label>Your name<input name="name" required autoComplete="name" /></label>
        <label>Business name<input name="business" required placeholder="e.g. Glow Nails" /></label>
      </div>
      <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Instagram or current website <span>(optional)</span><input name="link" placeholder="@yoursalon" /></label>
      <label>Anything we should know? <span>(optional)</span><textarea name="msg" rows={3} /></label>
      <button type="submit" className="btn-dark full">Request my free preview →</button>
      <p className="cform-note">{sent ? 'Your email app should open with everything filled in. Just hit send.' : <>This opens your email app. Or write to us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}</p>
    </form>
  )
}
export function Contact() {
  return (
    <section className="csec" id="contact">
      <div className="cwrap">
        <div className="ccta">
          <div className="ccta-copy">
            <Reveal><p className="ckicker left">Free preview</p></Reveal>
            <Reveal delay={0.05}><h2 className="ch2 left">Want to see your new site <It>first?</It></h2></Reveal>
            <Reveal delay={0.1}><p className="ctext">Send us a DM on Instagram or fill in the form, and we’ll design a free preview of your new site. No cost, no pressure.</p></Reveal>
            <Reveal delay={0.15}>
              <div className="ccontacts">
                <a href="https://www.instagram.com/hellobaristudio/"><b>Instagram</b>@hellobaristudio</a>
                <a href={`mailto:${CONTACT_EMAIL}`}><b>Email</b>{CONTACT_EMAIL}</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}><ContactForm /></Reveal>
        </div>
        <footer className="foot-big">
          <div className="foot-word"><Wordmark size={220} color={INK} dot="#FF5FA8" /></div>
          <div className="foot-row">
            <span>By women, for women.</span>
            <span>© 2026 Bari Studio · <a href="/privacy">Privacy Policy</a></span>
            <span>@hellobaristudio</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
