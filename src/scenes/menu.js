import gsap from 'gsap'

export function strip(isPhone) {
  if (isPhone) return // phones get native sideways swiping
  const root = document.querySelector('.strip'), pin = root.querySelector('.strip-pin')
  const row = document.createElement('div')
  row.className = 'strip-row'
  row.append(...pin.children)
  pin.append(row)
  const dist = () => Math.max(0, row.scrollWidth - innerWidth)
  const size = () => { root.style.height = `${innerHeight + dist()}px` }
  size()
  const st = { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.35, invalidateOnRefresh: true, onRefreshInit: size }
  gsap.to(row, { x: () => -dist(), ease: 'none', scrollTrigger: st })
  gsap.fromTo('.card .pic img', { xPercent: 0 }, { xPercent: -13.5, ease: 'none', scrollTrigger: { ...st, onRefreshInit: undefined } })
  gsap.fromTo('.card .spice', { rotation: -60 }, { rotation: 160, ease: 'none', scrollTrigger: { ...st, onRefreshInit: undefined } })
  // tabbing to something inside must not leave the row scrolled sideways
  pin.addEventListener('scroll', () => { pin.scrollLeft = 0 })
}

export function city() {
  gsap.fromTo('.city-pic img', { scale: 1.22, yPercent: -7 }, { scale: 1.22, yPercent: 7, ease: 'none', scrollTrigger: { trigger: '.city-pic', start: 'top bottom', end: 'bottom top', scrub: 0.35 } })
  gsap.utils.toArray('.tales > div, .glossary > div').forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } }))
}

export function locations() {
  const doors = gsap.utils.toArray('.branch')
  const st = { trigger: '.branches', start: 'top 88%' }
  gsap.from(doors, { y: 140, opacity: 0, duration: 1.1, ease: 'power3.out', stagger: 0.14, scrollTrigger: st })
  doors.forEach((d) => gsap.fromTo(d.querySelector('.food'), { scale: 0.8, y: 40 }, { scale: 1, y: -10, ease: 'none', scrollTrigger: { trigger: d, start: 'top bottom', end: 'center center', scrub: 0.35 } }))
}

export function muttons() {
  const cards = gsap.utils.toArray('.mcard')
  cards.forEach((c, i) => {
    const inner = c.firstElementChild
    gsap.fromTo(c.querySelector('.ur'), { xPercent: -18 }, { xPercent: 0, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'top 10%', scrub: 0.35 } })
    if (i < cards.length - 1) gsap.to(inner, { scale: 0.9 + i * 0.012, ease: 'none', scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 10%', scrub: true } })
  })
}

export function list() {
  gsap.utils.toArray('.dish > span').forEach((el) => gsap.from(el, { yPercent: 60, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el.parentElement, start: 'top 92%' } }))
  if (!matchMedia('(hover: hover) and (min-width: 900px)').matches) return
  const peek = document.querySelector('.peek'), img = peek.firstElementChild
  document.body.append(peek)
  const x = gsap.quickTo(peek, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(peek, 'y', { duration: 0.5, ease: 'power3' })
  const groups = document.querySelector('.groups')
  groups.addEventListener('pointermove', (e) => { x(Math.min(e.clientX + 40, innerWidth - 310)); y(Math.min(Math.max(e.clientY - 180, 10), innerHeight - 370)) })
  groups.addEventListener('pointerover', (e) => {
    const d = e.target.closest('.dish')
    if (!d?.dataset.img) return peek.classList.remove('on')
    img.src = d.dataset.img
    peek.classList.toggle('cut', 'cut' in d.dataset)
    peek.classList.add('on')
  })
  groups.addEventListener('pointerleave', () => peek.classList.remove('on'))
  addEventListener('scroll', () => { if (!groups.matches(':hover')) peek.classList.remove('on') }, { passive: true })
}
