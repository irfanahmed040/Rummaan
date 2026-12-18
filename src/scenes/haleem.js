import gsap from 'gsap'
import { Smoke } from '../smoke.js'

export function haleem(isPhone) {
  const root = document.querySelector('.haleem')
  const smoke = new Smoke(root.querySelector('.smoke'), { tint: [1, 0.91, 0.8] })
  const s = smoke.state
  Object.assign(s, { y: isPhone ? 0.5 : 0.4, width: 0.42 })

  // split the sentence so each word can light up; screen readers keep the whole line
  const line = root.querySelector('.litany')
  const text = line.textContent
  line.innerHTML = `<span class="sr">${text}</span><span aria-hidden="true">${text.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ')}</span>`

  const side = isPhone ? 0.5 : 0.71 // words on the left, bowl on the right; on phones the bowl sits above the words
  s.x = side
  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top 60%', end: 'bottom bottom', scrub: 0.35 } })
  tl.fromTo('.bowl', { xPercent: -50, yPercent: 40, scale: 0.75, rotation: -16 }, { xPercent: -50, yPercent: -50, scale: 1, rotation: 0, duration: 1, ease: 'power3.out' }, 0)
    .to(s, { density: 1.4, duration: 0.8 }, 0.3)
    .to(s, { rise: 2.6, duration: 5.4 }, 0)
    .fromTo('.c-haleem > *', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.07, ease: 'power2.out' }, 0.5)
    .to('.bowl', { rotation: 7, duration: 1.7 }, 1)
    .to('.c-haleem', { opacity: 0, y: -50, duration: 0.3 }, 2.45)

  // lean right into the bowl, then let the line light up word by word
    .to(s, { swirl: 1, density: 1.7, width: 0.6, x: 0.5, duration: 1.2 }, 2.6)
    .to('.bowl', { left: '50%', duration: 1.2, ease: 'power2.inOut' }, 2.6)
    .to('.bowl', { scale: isPhone ? 4.2 : 3.6, rotation: 30, duration: 1.8, ease: 'power2.inOut' }, 2.6)
    .to('.veil', { opacity: 0.76, duration: 0.8 }, 3.3)
    .to(s, { density: 0.4, duration: 0.7 }, 3.6)
    .set(line, { opacity: 1 }, 3.5)
    .fromTo('.litany .w', { opacity: 0 }, { opacity: 0.2, duration: 0.25, immediateRender: false }, 3.5)
    .to('.litany .w', { opacity: 1, duration: 0.16, stagger: 0.065 }, 3.8)
    .to({}, { duration: 0.6 }, 5.2)

  return { draw: (t) => smoke.draw(t), resize: () => smoke.resize() }
}
