import { useEffect, useRef, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../../assets/css/festive.css'

/* SEASONAL (Christmas / New Year 2026-27) -- temporary.
   To remove: delete this file, src/assets/css/festive.css, and the <Festive />
   line + import in Layout.jsx. Nothing else depends on it. Renders nothing on
   the server (all content mounts after hydration), so prerendered HTML is
   untouched. Snow is skipped for prefers-reduced-motion. */

const GREETING = {
  en: 'Merry Christmas & Happy New Year from Hikasus Travel!',
  es: '¡Feliz Navidad y próspero Año Nuevo de Hikasus Travel!',
  fr: 'Joyeux Noël et bonne année de la part de Hikasus Travel !',
  de: 'Frohe Weihnachten und ein glückliches neues Jahr von Hikasus Travel!',
  pl: 'Wesołych Świąt i szczęśliwego Nowego Roku od Hikasus Travel!',
  cs: 'Veselé Vánoce a šťastný nový rok od Hikasus Travel!',
  nl: 'Fijne feestdagen en een gelukkig nieuwjaar van Hikasus Travel!',
}

const BULBS = 28
const COLORS = ['#e53935', '#fdd835', '#43a047', '#1e88e5', '#fb8c00']

export default function Festive() {
  const { lang } = useParams()
  const [mounted, setMounted] = useState(false)
  const [toast, setToast] = useState(false)
  const canvasRef = useRef(null)

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true)
    let seen = false
    try { seen = sessionStorage.getItem('festive-toast') === '1' } catch { /* ignore */ }
    if (seen) return undefined
    const show = setTimeout(() => setToast(true), 1200)
    const hide = setTimeout(() => setToast(false), 11000)
    try { sessionStorage.setItem('festive-toast', '1') } catch { /* ignore */ }
    return () => { clearTimeout(show); clearTimeout(hide) }
  }, [])

  useEffect(() => {
    if (!mounted) return undefined
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0, running = true
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const count = w < 700 ? 45 : 90
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      r: 1 + Math.random() * 2.8, v: 0.4 + Math.random() * 1.1,
      s: Math.random() * Math.PI * 2, d: 0.004 + Math.random() * 0.012,
    }))
    const frame = () => {
      if (!running) return
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(255,255,255,0.9)'
      ctx.shadowColor = 'rgba(120,150,190,0.55)'
      ctx.shadowBlur = 3
      for (const f of flakes) {
        f.y += f.v; f.s += f.d
        f.x += Math.sin(f.s) * 0.6
        if (f.y > h + 5) { f.y = -5; f.x = Math.random() * w }
        if (f.x > w + 5) f.x = -5
        if (f.x < -5) f.x = w + 5
        ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2); ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }
    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf) }
      else if (!running) { running = true; raf = requestAnimationFrame(frame) }
    }
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    raf = requestAnimationFrame(frame)
    return () => {
      running = false; cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [mounted])

  if (!mounted) return null
  const msg = GREETING[lang] || GREETING.en
  return (
    <div className="festive" aria-hidden={toast ? undefined : 'true'}>
      <canvas ref={canvasRef} className="festive__snow" aria-hidden="true" />
      <div className="festive__lights" aria-hidden="true">
        {Array.from({ length: BULBS }, (_, i) => (
          <span key={i} className="festive__bulb"
            style={{ '--c': COLORS[i % COLORS.length], '--d': `${(i % 5) * 0.35}s` }} />
        ))}
      </div>
      <div className={'festive__toast' + (toast ? ' is-on' : '')} role="status">
        <span aria-hidden="true">🎄</span> {msg} <span aria-hidden="true">✨</span>
        <button type="button" className="festive__x" aria-label="Close" onClick={() => setToast(false)}>×</button>
      </div>
    </div>
  )
}
