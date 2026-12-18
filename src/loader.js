import gsap from 'gsap'

// The logo is the loading screen. It draws itself in CSS while pictures download, then its
// inner hexagon opens and the page comes through it. Nothing here waits for scrolling.
export async function runLoader({ skip, reveal }) {
  const el = document.querySelector('.loader')
  const paper = el.querySelector('.loader-paper'), svg = el.querySelector('svg')
  const done = () => { el.remove(); document.documentElement.classList.add('loaded') }
  if (skip) { reveal(true); return done() }

  const need = [...document.querySelectorAll('.handi .h-pot, .handi .h-mound, .charminar, .picks img')].map((i) => i.decode().catch(() => {}))
  const least = document.documentElement.classList.contains('again') ? 800 : 1500
  const wait = (ms) => new Promise((r) => setTimeout(r, Math.max(0, ms)))
  await Promise.race([Promise.all([...need, document.fonts.ready, wait(least - performance.now())]), wait(6000 - performance.now())])

  const hex = svg.querySelector('.hex-i'), len = hex.getTotalLength()
  const pts = Array.from({ length: 80 }, (_, i) => { const p = hex.getPointAtLength((i / 80) * len); return [p.x - 215, p.y - 130] })
  const W = el.clientWidth, H = el.clientHeight, unit = svg.clientWidth / 430
  const cover = Math.max(W / 2 / (183 * unit), H / 2 / (44 * unit)) * 1.08
  const hole = (k) => { paper.style.clipPath = `path(evenodd, "M0 0H${W}V${H}H0Z M${pts.map(([x, y]) => `${(W / 2 + x * unit * k).toFixed(1)} ${(H / 2 + y * unit * k).toFixed(1)}`).join('L')}Z")` }
  const s = { iris: 0, zoom: 0 }

  await new Promise((resolve) => {
    gsap.timeline({ onComplete: resolve })
      .to(s, { iris: 1, duration: 0.42, ease: 'power3.out', onUpdate: () => hole(s.iris) })
      .add(() => reveal(false), 0.5)
      .to(s, { zoom: 1, duration: 0.95, ease: 'power2.in', onUpdate: () => { const k = Math.exp(Math.log(cover) * s.zoom); hole(k); svg.style.transform = `scale(${k})` } }, 0.52)
      .to(svg.querySelectorAll('.word,.drop,.tag,.orn'), { opacity: 0, duration: 0.35 }, 0.62)
  })
  done()
}
