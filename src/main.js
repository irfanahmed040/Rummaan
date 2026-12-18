import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { runLoader } from './loader.js'
import { biryani } from './scenes/biryani.js'
import { haleem } from './scenes/haleem.js'
import { strip, city, muttons, list, locations } from './scenes/menu.js'

gsap.registerPlugin(ScrollTrigger)
const html = document.documentElement
const motion = html.classList.contains('motion')
window.__rummaan = true

const nav = document.querySelector('.nav')
// the bar takes its shade from whatever section is under it
const tones = [['.scene', 'night'], ['.city', 'deep'], ['.strip', 'bone'], ['.muttons', 'dark'], ['.menu', 'dark'], ['.visit', 'red']]
  .flatMap(([s, tone]) => [...document.querySelectorAll(s)].map((el) => ({ el, tone })))
const onScroll = () => {
  nav.classList.toggle('on', scrollY > 40)
  const under = tones.find(({ el }) => { const r = el.getBoundingClientRect(); return r.top <= 34 && r.bottom > 34 })
  if (under) nav.dataset.tone = under.tone
}
addEventListener('scroll', onScroll, { passive: true })
onScroll()

if (motion) start()

function start() {
  ScrollTrigger.config({ ignoreMobileResize: true }) // the address bar hiding is not a resize
  const isPhone = innerWidth <= 760
  const lenis = new Lenis({ autoRaf: false, lerp: 0.11 })
  lenis.on('scroll', ScrollTrigger.update)

  // decode the big pictures ahead of time so no frame has to wait for one
  document.querySelectorAll('.scene img').forEach((i) => i.decode().catch(() => {}))
  // sideways cards count as off-screen to the browser, so load them as the strip approaches
  new IntersectionObserver((es, io) => {
    if (!es[0].isIntersecting) return
    io.disconnect()
    document.querySelectorAll('.strip img').forEach((i) => { i.loading = 'eager'; i.decode().catch(() => {}) })
  }, { rootMargin: '300% 0px' }).observe(document.querySelector('.strip'))

  const scenes = [biryani(isPhone), haleem(isPhone)]
  city()
  strip(isPhone)
  muttons()
  list()
  locations()

  gsap.ticker.add((time) => {
    lenis.raf(time * 1000)
    for (const s of scenes) s.draw(time)
  })
  gsap.ticker.lagSmoothing(0)

  // logo loading screen, then straight into the first dish. Coming back with the browser's
  // back button, or arriving on a link to a section, goes directly to that place instead.
  const entry = performance.getEntriesByType('navigation')[0]?.type
  const skip = entry === 'back_forward' || location.hash.length > 1
  if (!skip) { history.scrollRestoration = 'manual'; scrollTo(0, 0); lenis.stop() }
  addEventListener('pagehide', () => { history.scrollRestoration = 'auto' })
  runLoader({ skip, reveal: (now) => scenes[0].enter(now) }).then(() => lenis.start())

  // in-page links land on the good part of a scene, not its first empty frame
  const spot = { ...scenes[0].spots, haleem: 0.17 }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]')
    if (!a) return
    const id = a.getAttribute('href').slice(1), el = document.getElementById(id)
    // longer trips take a little longer, so the scenes in between do not flash past
    if (!el) return
    e.preventDefault()
    const f = spot[a.dataset.goto] || 0
    const y = id === 'top' ? 0 : el.getBoundingClientRect().top + scrollY + f * (el.offsetHeight - innerHeight)
    lenis.scrollTo(y, { duration: a.dataset.goto ? 2.2 : 1.6 })
    history.replaceState(null, '', id === 'top' ? location.pathname : '#' + id)
    if (a.classList.contains('skip')) { el.tabIndex = -1; el.focus({ preventScroll: true }) }
  })

  let w = innerWidth, timer
  addEventListener('resize', () => {
    clearTimeout(timer)
    timer = setTimeout(() => {
      // crossing the phone breakpoint changes the choreography, so rebuild cleanly
      if ((innerWidth <= 760) !== isPhone) return location.reload()
      scenes.forEach((s) => s.resize())
      if (innerWidth !== w) { w = innerWidth; ScrollTrigger.refresh() }
    }, 160)
  })
  addEventListener('load', () => ScrollTrigger.refresh())
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
}
