import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../assets/css/festive.css'

/* SEASONAL (Christmas / New Year 2026-27) -- temporary.
   To remove: delete this file, src/assets/css/festive.css, and the <Festive />
   line + import in Layout.jsx. Nothing else depends on it. Renders nothing on
   the server (all content mounts after hydration), so prerendered HTML is
   untouched. Motion is skipped for prefers-reduced-motion.

   Pieces: parallax snow (reacts to the mouse), a draped garland with glowing
   bulbs and stars, a Santa hat on the logo (CSS), a countdown to midnight in
   Tbilisi that fires fireworks at zero (and on click), and a greeting pill. */

const GREETING = {
  en: 'Merry Christmas & Happy New Year from Hikasus Travel!',
  es: '¡Feliz Navidad y próspero Año Nuevo de Hikasus Travel!',
  fr: 'Joyeux Noël et bonne année de la part de Hikasus Travel !',
  de: 'Frohe Weihnachten und ein glückliches neues Jahr von Hikasus Travel!',
  pl: 'Wesołych Świąt i szczęśliwego Nowego Roku od Hikasus Travel!',
  cs: 'Veselé Vánoce a šťastný nový rok od Hikasus Travel!',
  nl: 'Fijne feestdagen en een gelukkig nieuwjaar van Hikasus Travel!',
}
const COUNT = {
  en: 'New Year in', es: 'Año Nuevo en', fr: 'Nouvel An dans', de: 'Neujahr in',
  pl: 'Do Nowego Roku', cs: 'Do Nového roku', nl: 'Nieuwjaar over',
}
const DONE = {
  en: 'Happy New Year 2027!', es: '¡Feliz 2027!', fr: 'Bonne année 2027 !', de: 'Frohes neues Jahr 2027!',
  pl: 'Szczęśliwego 2027!', cs: 'Šťastný rok 2027!', nl: 'Gelukkig 2027!',
}
// Midnight 1 Jan 2027 in Tbilisi (UTC+4)
const NEW_YEAR = Date.UTC(2026, 11, 31, 20, 0, 0)
const BULB_COLORS = ['#ff4b4b', '#ffd54a', '#4cd97b', '#4aa8ff', '#ff9a3c', '#d77bff']
const FW_COLORS = ['#ffd54a', '#ff6b6b', '#ffffff', '#6bc5ff', '#8dffb0', '#ff9af0']

function garlandGeometry(w) {
  const gap = w < 700 ? 90 : 150
  const n = Math.max(3, Math.round(w / gap))
  const step = w / n
  const sag = w < 700 ? 6 : 7
  const per = w < 700 ? 3 : 5
  let d = ''
  const bulbs = []
  const stars = []
  for (let i = 0; i < n; i++) {
    const x0 = i * step, x1 = x0 + step, cx = x0 + step / 2
    d += (i === 0 ? `M${x0},2` : '') + ` Q${cx},${2 + 2 * sag} ${x1},2`
    for (let k = 0; k < per; k++) {
      const t = (k + 0.5) / per
      const x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1
      const y = (1 - t) * (1 - t) * 2 + 2 * (1 - t) * t * (2 + 2 * sag) + t * t * 2
      bulbs.push({ x, y: y + 3, c: BULB_COLORS[(i * per + k) % BULB_COLORS.length], delay: ((i * per + k) % 6) * 0.3 })
    }
  }
  return { d, bulbs, stars, n, step }
}

const pad = (v) => String(v).padStart(2, '0')

// SEASONAL snow-covered ground strip, placed above <Footer /> in Layout.jsx
export function FestiveGround() {
  const [on, setOn] = useState(false)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOn(true)
  }, [])
  return on ? <div className="festive-ground" aria-hidden="true" /> : null
}

export default function Festive() {
  const { lang } = useParams()
  const [mounted, setMounted] = useState(false)
  const [toast, setToast] = useState(false)
  const [width, setWidth] = useState(1200)
  const [left, setLeft] = useState(null)
  const [hidden, setHidden] = useState(false)
  const snowRef = useRef(null)
  const fwRef = useRef(null)
  const burstRef = useRef(null)
  const reduced = useRef(false)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
    setWidth(window.innerWidth)
    reduced.current = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)
    const onResize = () => setWidth(window.innerWidth)
    window.addEventListener('resize', onResize)
    let seen = false
    try { seen = sessionStorage.getItem('festive-toast') === '1' } catch { /* ignore */ }
    let show, hide
    if (!seen) {
      show = setTimeout(() => setToast(true), 1200)
      hide = setTimeout(() => setToast(false), 11000)
      try { sessionStorage.setItem('festive-toast', '1') } catch { /* ignore */ }
    }
    return () => { window.removeEventListener('resize', onResize); clearTimeout(show); clearTimeout(hide) }
  }, [])

  // Countdown + automatic fireworks at midnight
  useEffect(() => {
    if (!mounted) return undefined
    let fired = Date.now() >= NEW_YEAR
    const tick = () => {
      const ms = NEW_YEAR - Date.now()
      setLeft(ms)
      if (ms <= 0 && !fired) {
        fired = true
        setHidden(false)
        const b = burstRef.current
        if (b) for (let i = 0; i < 9; i++) setTimeout(() => b(), i * 450)
      }
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [mounted])

  // Snow
  useEffect(() => {
    if (!mounted || reduced.current) return undefined
    const canvas = snowRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0, running = true, mx = 0, wind = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const count = w < 700 ? 55 : 120
    const flakes = Array.from({ length: count }, () => {
      const z = [0.45, 0.75, 1][Math.floor(Math.random() * 3)]
      return {
        x: Math.random() * w, y: Math.random() * h, z,
        r: (1.2 + Math.random() * 2.6) * z * 1.15,
        v: (0.5 + Math.random() * 0.9) * (0.6 + z * 0.7),
        s: Math.random() * 6.28, d: 0.004 + Math.random() * 0.012,
        a: Math.random() * 6.28, spin: (Math.random() - 0.5) * 0.02,
      }
    })
    const crystal = (f) => {
      ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.a)
      ctx.beginPath()
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3
        ctx.moveTo(Math.cos(a) * f.r * 1.9, Math.sin(a) * f.r * 1.9)
        ctx.lineTo(-Math.cos(a) * f.r * 1.9, -Math.sin(a) * f.r * 1.9)
      }
      ctx.stroke(); ctx.restore()
    }
    const frame = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      wind += (mx - wind) * 0.03
      ctx.shadowColor = 'rgba(110,150,200,0.7)'
      ctx.shadowBlur = 4
      ctx.fillStyle = 'rgba(255,255,255,0.92)'
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'
      ctx.lineWidth = 1.1
      for (const f of flakes) {
        f.y += f.v; f.s += f.d; f.a += f.spin
        f.x += Math.sin(f.s) * 0.5 + wind * f.z * 1.6
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w }
        if (f.x > w + 8) f.x = -8
        if (f.x < -8) f.x = w + 8
        if (f.r > 2.6) crystal(f)
        else { ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill() }
      }
      raf = requestAnimationFrame(frame)
    }
    const onMove = (e) => { mx = (e.clientX / w - 0.5) * 2 }
    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf) }
      else if (!running) { running = true; raf = requestAnimationFrame(frame) }
    }
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(frame)
    return () => {
      running = false; cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [mounted])

  // Fireworks (loop only runs while particles exist)
  useEffect(() => {
    if (!mounted) return undefined
    const canvas = fwRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0
    const parts = []
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const frame = () => {
      ctx.globalCompositeOperation = 'source-over'
      ctx.clearRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]
        p.vx *= 0.985; p.vy = p.vy * 0.985 + 0.045
        p.x += p.vx; p.y += p.vy; p.life -= 0.012
        if (p.life <= 0) { parts.splice(i, 1); continue }
        ctx.globalAlpha = Math.min(1, p.life * 1.4)
        ctx.fillStyle = p.c
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill()
      }
      ctx.globalAlpha = 1
      if (parts.length) raf = requestAnimationFrame(frame)
      else { raf = 0; ctx.clearRect(0, 0, w, h) }
    }
    burstRef.current = (x, y) => {
      if (reduced.current) return
      const cx = x ?? w * (0.15 + Math.random() * 0.7)
      const cy = y ?? h * (0.12 + Math.random() * 0.4)
      const c1 = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)]
      const c2 = FW_COLORS[Math.floor(Math.random() * FW_COLORS.length)]
      const n = 70
      for (let i = 0; i < n; i++) {
        const a = (i / n) * 6.2832 + Math.random() * 0.1
        const sp = 1.5 + Math.random() * 3.6
        parts.push({ x: cx, y: cy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 1.2 + Math.random() * 1.4, life: 0.9 + Math.random() * 0.5, c: i % 3 ? c1 : c2 })
      }
      if (!raf) raf = requestAnimationFrame(frame)
    }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); burstRef.current = null; window.removeEventListener('resize', resize) }
  }, [mounted])

  if (!mounted) return null
  const msg = GREETING[lang] || GREETING.en
  const g = garlandGeometry(width)
  let pill = ''
  if (left !== null) {
    if (left <= 0) pill = DONE[lang] || DONE.en
    else {
      const s = Math.floor(left / 1000)
      const d = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60
      pill = `${COUNT[lang] || COUNT.en} ${d}d ${pad(hh)}:${pad(mm)}:${pad(ss)}`
    }
  }
  const fire = () => {
    const b = burstRef.current
    if (!b) return
    b(); setTimeout(() => b(), 250); setTimeout(() => b(), 520)
  }
  return (
    <div className="festive">
      <canvas ref={snowRef} className="festive__snow" aria-hidden="true" />
      <canvas ref={fwRef} className="festive__fw" aria-hidden="true" />
      <svg className="festive__garland" width={width} height="26" viewBox={`0 0 ${width} 26`} aria-hidden="true">
        <path d={g.d} fill="none" stroke="#1f6b3a" strokeWidth="3.2" strokeLinecap="round" />
        <path d={g.d} fill="none" stroke="#4fae6b" strokeWidth="1" strokeDasharray="2 5" strokeLinecap="round" />
        {g.bulbs.map((b, i) => (
          <g key={i} className="festive__bulb" style={{ '--c': b.c, animationDelay: `${b.delay}s` }}>
            <rect x={b.x - 1.6} y={b.y - 4} width="2.6" height="3.5" fill="#3b3b3b" rx="1" />
            <ellipse cx={b.x} cy={b.y + 3} rx="2.8" ry="4" fill={b.c} />
          </g>
        ))}
        {g.stars.map((s, i) => (
          <g key={'s' + i} className="festive__star" style={{ animationDelay: `${i * 0.5}s` }}>
            <line x1={s.x} y1={s.y - 12} x2={s.x} y2={s.y - 5} stroke="#c8a24a" strokeWidth="1" />
            <polygon fill="#ffd54a" points={`${s.x},${s.y - 6} ${s.x + 2},${s.y - 1.5} ${s.x + 6.5},${s.y - 1.5} ${s.x + 3},${s.y + 1.5} ${s.x + 4.3},${s.y + 6} ${s.x},${s.y + 3.3} ${s.x - 4.3},${s.y + 6} ${s.x - 3},${s.y + 1.5} ${s.x - 6.5},${s.y - 1.5} ${s.x - 2},${s.y - 1.5}`} />
          </g>
        ))}
      </svg>
      <div className={'festive__toast' + (toast ? ' is-on' : '')} role="status">
        <span aria-hidden="true">🎄</span> {msg} <span aria-hidden="true">✨</span>
        <button type="button" className="festive__x" aria-label="Close" onClick={() => setToast(false)}>×</button>
      </div>
      {pill && !hidden && (
        <div className="festive__count">
          <button type="button" className="festive__countbtn" onClick={fire}>
            <span aria-hidden="true">🎆</span> {pill}
          </button>
          <button type="button" className="festive__cx" aria-label="Close" onClick={() => setHidden(true)}>×</button>
        </div>
      )}
    </div>
  )
}
