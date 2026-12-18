import gsap from 'gsap'
import { Smoke } from '../smoke.js'
import { Rice } from '../rice.js'

// One long sticky scene, timed in "beats" (1 beat is roughly 0.75 of a screen of scrolling).
export function biryani(isPhone) {
  const root = document.querySelector('.biryani')
  const $ = (s) => root.querySelector(s)
  const night = $('.night')
  const smoke = new Smoke($('.smoke'))
  const back = new Rice($('.rice-back'), { count: isPhone ? 26 : 60 })
  const front = new Rice($('.rice-front'), { count: isPhone ? 12 : 26, near: true })

  // ---- loose spices at three depths
  const layer = $('.spices')
  const S = [ // file, x%, depth, size(vmin), start, spin
    ['spice-2', 12, 1.0, 17, 0.1, 160], ['spice-0', 84, 1.5, 34, 0.35, -80], ['spice-3', 72, 0.7, 11, 0.0, -200],
    ['spice-1', 4, 1.9, 44, 0.75, 70], ['spice-4', 33, 0.6, 8, 0.5, 220], ['spice-5', 60, 0.8, 6, 0.25, 300],
    ['spice-8', 90, 0.9, 7, 0.9, -260], ['spice-2', 93, 2.0, 30, 1.15, 120], ['spice-5', 22, 1.2, 8, 1.0, -320],
  ].slice(0, isPhone ? 6 : 9)
  const base = import.meta.env.BASE_URL
  const spices = S.map(([f, x, z, size, at, spin]) => {
    const el = new Image()
    el.src = `${base}img/${f}.webp`
    el.alt = ''
    el.style.cssText = `width:${size}vmin;left:${x}%;margin-left:${-size / 2}vmin;${z > 1.4 ? 'filter:blur(5px)' : z < 0.7 ? 'filter:blur(1.5px) brightness(.7)' : ''}`
    layer.append(el)
    return { el, z, at, spin }
  })

  const q = (s) => root.querySelectorAll(s)
  const sm = smoke.state
  sm.width = 0.36
  const grp = isPhone ? (innerHeight < 740 ? 0.74 : 0.92) : 0.7 // how big the pot is while it is taken apart
  const heroX = isPhone ? 0 : 0.185 // the pot starts right of centre, leaving room for the pitch
  const small = isPhone && innerHeight < 740 // little phones: smaller pot, sitting lower, clear of the text
  const heroScale = small ? 0.52 : isPhone ? 0.8 : 0.9
    gsap.set('.handi-wrap', { y: innerHeight * (small ? 0.165 : isPhone ? 0.065 : 0), x: () => innerWidth * heroX, scale: heroScale })
  sm.x = 0.5 + heroX
  back.state.clear = front.state.clear = 1
  // centring lives here, not in CSS, because GSAP misreads CSS percentages at some sizes
  gsap.set(q('.plate'), { transformOrigin: '50% 50%', xPercent: -50, yPercent: -50 })
  if (!isPhone) gsap.set(q('.layers li'), { yPercent: -50 })

  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.35 } })

  // 2.4 to 3.4: the pitch clears and the pot takes centre stage, spices rushing past
  tl.to('.c-intro', { autoAlpha: 0, y: -90, duration: 0.5, ease: 'power1.in' }, 2.6)
    .to('.handi-wrap', { x: 0, duration: 0.9, ease: 'power2.inOut' }, 2.65)
    .to(sm, { x: 0.5, duration: 0.9, ease: 'power2.inOut' }, 2.65)
    .fromTo('.charminar', { opacity: 1, y: 0 }, { opacity: 0, y: '-12vh', duration: 0.8, immediateRender: false }, 2.7)
    .to([back.state, front.state], { clear: 0, duration: 0.4 }, 3.0)
    .to([back.state, front.state], { travel: 1.5, duration: 4 }, 2.4)
    .to(sm, { rise: 1.2, duration: 4.4 }, 2.4)
  spices.forEach(({ el, z, at, spin }) => {
    tl.fromTo(el, { y: '125vh', rotation: 0 }, { y: '-60vh', rotation: spin, duration: 1.9 / Math.sqrt(z) }, 2.5 + at * 0.7)
  })

  // 3.5 to 6.4: the pot comes apart, layer by layer
  tl.fromTo('.handi-wrap', { scale: heroScale }, { immediateRender: false, scale: grp, y: isPhone ? '-5vh' : '-5vh', duration: 0.8, ease: 'power2.inOut' }, 3.4)
    .fromTo(sm, { density: 1.3 }, { density: 0.25, duration: 0.7, immediateRender: false }, 3.4)
    .to(front.state, { alpha: 0, duration: 0.5 }, 3.5)
    .to(back.state, { alpha: 0.55, duration: 0.5 }, 3.5)
    .set('.h-masala,.h-rice,.h-saffron,.h-onion', { opacity: 1 }, 3.5)
    .to('.h-mound', { opacity: 0, duration: 0.22 }, 3.52) // the served heap gives way to its separate parts
    .fromTo('.h-saffron', { scale: 0.5, yPercent: 70 }, { scale: 1, yPercent: 0, duration: 0.9, ease: 'power3.out' }, 3.65)
    .to('.h-onion', { yPercent: -112, rotation: -5, duration: 1, ease: 'power3.inOut' }, 3.5)
    .to('.h-rice', { yPercent: 24, rotation: 1.5, duration: 1, ease: 'power3.inOut' }, 3.5)
    .to('.h-masala', { yPercent: 118, rotation: -1.5, duration: 1, ease: 'power3.inOut' }, 3.5)
    .to('.h-pot,.h-back', { yPercent: 38, duration: 1, ease: 'power3.inOut' }, 3.5)
  const lay = [...q('.layers li')]
  lay.forEach((li, i) => {
    const at = isPhone ? 4.0 + i * 0.55 : 4.1 + i * 0.22
    tl.fromTo(li, { opacity: 0, x: isPhone ? 0 : i % 2 ? -50 : 50, y: isPhone ? 30 : 0 }, { opacity: 1, x: 0, y: 0, duration: isPhone ? 0.2 : 0.35, ease: 'power2.out' }, at)
    tl.to(li, { opacity: 0, duration: 0.18 }, isPhone ? at + 0.42 : 5.75)
  })
  // slow float while apart
  tl.to('.h-saffron', { rotation: 40, duration: 2 }, 4.2)

  // 5.9 to 7.6: back together, lid on, everything goes quiet
    .set('.h-mound', { yPercent: 11, scale: 0.84 }, 5.9)
    .to('.h-onion', { yPercent: 10, scale: 0.8, rotation: 0, duration: 0.65, ease: 'power3.in' }, 5.9)
    .to('.h-mound', { opacity: 1, duration: 0.14 }, 6.46)
    .to('.h-saffron', { yPercent: 60, scale: 0.4, duration: 0.6, ease: 'power3.in' }, 5.9)
    .to('.h-rice', { yPercent: 0, rotation: 0, duration: 0.65, ease: 'power3.in' }, 5.9)
    .to('.h-masala', { yPercent: 0, rotation: 0, duration: 0.6, ease: 'power3.in' }, 5.9)
    .to('.h-pot,.h-back', { yPercent: 0, duration: 0.65, ease: 'power3.in' }, 5.9)
    .set('.h-masala,.h-rice,.h-saffron,.h-onion', { opacity: 0 }, 6.62)
    .to(back.state, { alpha: 0, duration: 0.5 }, 5.8)
    .to('.handi-wrap', { scale: 0.92, y: '3vh', duration: 0.7, ease: 'power2.inOut' }, 6.1)
    .fromTo('.h-lid', { yPercent: -150, rotation: -16, opacity: 1 }, { yPercent: 0, rotation: -2.7, opacity: 1, duration: 0.75, ease: 'power3.in', immediateRender: false }, 6.0)
    .to(sm, { density: 0, duration: 0.4 }, 6.4)
    .to('.handi', { y: 10, duration: 0.06 }, 6.75).to('.handi', { y: 0, duration: 0.14, ease: 'power2.out' }, 6.81)
    .to('.ember', { opacity: 1, duration: 0.9 }, 6.7)
    .fromTo('.c-sealed', { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.35, ease: 'power2.out' }, 6.8)
    .to('.handi', { keyframes: { rotation: [0, 0.5, -0.5, 0.7, -0.7, 0.6, 0] }, duration: 0.6 }, 7.3)
    .to('.c-sealed', { opacity: 0, duration: 0.25 }, 7.7)

  // 7.9 to 9: lid flies, steam bursts
    .to('.h-lid', { yPercent: -190, xPercent: 34, rotation: 42, duration: 0.75, ease: 'power2.out' }, 7.9)
    .to('.h-lid', { opacity: 0, duration: 0.2 }, 8.5)
    .to('.h-mound', { yPercent: 0, scale: 1, duration: 0.45, ease: 'back.out(2)' }, 7.95)
    .fromTo(sm, { density: 0 }, { density: 2.5, duration: 0.45, ease: 'power2.out', immediateRender: false }, 7.9)
    .to(sm, { width: 0.75, rise: 2.4, duration: 0.9 }, 7.9)
    .set([back.state, front.state], { alpha: 1, burst: 0.001 }, 7.95)
    .to([back.state, front.state], { burst: 1, duration: 1.15 }, 7.96)
    .to([back.state, front.state], { alpha: 0, duration: 0.35 }, 8.75)
    .set([back.state, front.state], { burst: 0 }, 9.12)
    .fromTo('.c-open', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' }, 8.1)
    .to('.c-open', { opacity: 0, y: -40, duration: 0.25 }, 8.95)
    .to(sm, { density: 1.1, width: 0.4, duration: 0.6 }, 8.8)
    .to('.ember', { opacity: 0.4, duration: 0.6 }, 8.6)

  // 9.1 to 14: chicken, mutton, beef roll through
  const word = (c, a, b) => {
    tl.fromTo(`${c} .info`, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }, a + 0.3)
    tl.to(`${c} .info`, { opacity: 0, y: -30, duration: 0.25 }, b || 14.15)
    tl.fromTo(`${c} h3`, { opacity: 0, x: '16vw' }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }, a)
    if (b) tl.to(`${c} h3`, { opacity: 0, x: '-16vw', duration: 0.4, ease: 'power2.in' }, b)
  }
  // a plate seen from straight above can roll like a wheel; one seen at an angle glides in with a tilt
  const roll = (c, a, b, spin = 260, drop = '46vh') => {
    tl.fromTo(`${c} .plate`, { opacity: 1, x: '110vw', y: drop, rotation: spin }, { opacity: 1, x: 0, y: 0, rotation: 0, duration: 0.9, ease: 'power2.out', immediateRender: false }, a)
      .to(`${c} .plate`, { rotation: spin > 90 ? -14 : -3, duration: Math.max(0.1, b - a - 0.9) }, a + 0.9)
      .to(`${c} .plate`, { x: '-110vw', y: drop, rotation: -spin, duration: 0.8, ease: 'power2.in' }, b)
  }
  word('.t-chicken', 9.1, 10.2)
  tl.to('.handi-wrap', { x: '-110vw', y: '46vh', rotation: -70, duration: 0.8, ease: 'power2.in' }, 10.2)
  word('.t-mutton', 10.7, 11.9)
  roll('.t-mutton', 10.5, 11.9, 16, '8vh')
  word('.t-beef', 12.4)
  roll('.t-beef', 12.2, 14.2)
  tl.to('.t-beef h3', { opacity: 0, x: '-16vw', duration: 0.4 }, 14.2)
    .to(sm, { density: 0, duration: 0.5 }, 14.3)
    .to(sm, { rise: 4, duration: 5 }, 9.1)
    .to({}, { duration: 0.05 }, 15)

  // the first two and a bit beats used to be the logo; that is the loading screen now
  const lead = 2.4
  tl.shiftChildren(-lead)
  const at = (beat) => (beat - lead) / (15.05 - lead)

  // plays once by itself as the loading screen opens
  const intro = gsap.timeline({ paused: true })
    .fromTo('.handi-wrap', { yPercent: 120 }, { yPercent: 0, duration: 1.5, ease: 'power3.out' }, 0)
    .fromTo('.handi', { rotation: -10 }, { rotation: 0, duration: 1.7, ease: 'power3.out' }, 0)
    .fromTo('.charminar', { opacity: 0, yPercent: 14 }, { opacity: 1, yPercent: 0, duration: 1.8, ease: 'power2.out' }, 0.1)
    .fromTo(sm, { density: 0 }, { density: 1.3, duration: 1.4 }, 0.3)
    .fromTo([back.state, front.state], { alpha: 0 }, { alpha: 1, duration: 1.2 }, 0.5)
    .fromTo('.c-intro .kicker, .c-intro h1, .c-intro .lead, .c-intro .near, .c-intro .btns', { opacity: 0, y: 44 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', stagger: 0.1 }, 0.55)
    .fromTo('.picks a', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.6, ease: 'back.out(1.6)', stagger: 0.07 }, 1.0)

  return {
    spots: { biryani: at(9.9), chicken: at(9.9), mutton: at(11.6), beef: at(13.7) },
    enter(now) { now ? intro.progress(1) : intro.play() },
    draw(t) {
      // keep the steam glued to the food
      const r = night.getBoundingClientRect()
      if (r.bottom <= 0) return
      const plateTime = tl.time() > 8.2
      sm.y = plateTime ? (isPhone ? 0.5 : 0.44) : (isPhone ? 0.52 : 0.5)
      smoke.draw(t); back.draw(t); front.draw(t)
    },
    resize() { smoke.resize(); back.resize(); front.resize() },
  }
}
