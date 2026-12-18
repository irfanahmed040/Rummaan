import { defineConfig } from 'vite'
import { readFileSync } from 'node:fs'
import { groups, strip, muttons, picks, words } from './src/data/menu.js'
import { site } from './src/data/site.js'

// The menu, cards, and contact slots are written into the HTML at build
// time, so the page is complete even when JavaScript does not run.
const read = (p) => readFileSync(new URL(p, import.meta.url), 'utf8')
const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])

const photo = (d, sizes) => `<img src="/img/${d.img}-sm.webp" srcset="/img/${d.img}-sm.webp ${d.cut ? 800 : 480}w, /img/${d.img}.webp ${d.cut ? 1400 : 960}w" sizes="${sizes}" alt="" loading="lazy" decoding="async">`

const menuHtml = () => groups.map((g) => `
<section class="group"><h3>${esc(g.title)}</h3><ul>${g.dishes.map((d) =>
  `<li class="dish${d.img ? ' has-photo' : ''}"${d.img ? ` data-img="img/${d.img}-sm.webp"${d.cut ? ' data-cut' : ''}` : ''}><span><b>${esc(d.name)}</b>${d.line ? `<small>${esc(d.line)}</small>` : ''}</span>${d.img ? `<i class="thumb${d.cut ? ' cut' : ''}">${photo(d, '72px')}</i>` : ''}</li>`).join('')}</ul></section>`).join('')

const stripHtml = () => strip.map((d) => d.img
  ? `<article class="card ${d.size}"><div class="pic">${photo(d, '(max-width: 760px) 74vw, 40vw')}</div><h3>${esc(d.name)}</h3><p>${esc(d.line)}</p></article>`
  : `<article class="card type ${d.tone}"><img class="spice" src="/img/${d.spice}.webp" alt="" loading="lazy"><h3>${esc(d.name)}</h3><p>${esc(d.line)}</p></article>`).join('')

const muttonHtml = () => muttons.map((m, i) =>
  `<li class="mcard" style="--bg:${m.bg};--fg:${m.fg};--i:${i}${m.narrow ? `;--kp:${m.narrow}` : ''}"><div class="mcard-in"><span class="ur" lang="ur" dir="rtl" aria-hidden="true">${m.ur}</span><h3>${esc(m.name)}${m.line ? `<small>${esc(m.line)}</small>` : ''}</h3></div></li>`).join('')

const picksHtml = () => picks.map((p) =>
  `<a href="#${p.to === 'haleem' ? 'haleem' : 'biryani'}" data-goto="${p.to}"><img src="/img/${p.img}.webp" alt=""><span><b>${p.name}</b> ${p.kind}</span></a>`).join('')
const wordsHtml = () => words.map(([w, d]) => `<div><dt>${esc(w)}</dt><dd>${esc(d)}</dd></div>`).join('')
const ctaHtml = () => site.orderUrl
  ? `<a class="btn" href="${esc(site.orderUrl)}">Order now</a><a class="btn ghost" href="#menu">See the menu</a>`
  : '<a class="btn" href="#menu">See the full menu</a><a class="btn ghost" href="#visit">Our 3 locations</a>'

const mapsLink = (b) => b.mapUrl || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(`Rummaan Hyderabadi Restaurant ${b.name}`)
const fact = (b) => [
  b.address && `<p>${esc(b.address)}</p>`,
  b.hours && `<p>${esc(b.hours)}</p>`,
  b.phone && `<p><a href="tel:${b.phone.replace(/[^+\d]/g, '')}">${esc(b.phone)}</a></p>`,
].filter(Boolean).join('')
const missing = (b) => {
  const m = ['address', 'phone', 'hours'].filter((k) => !b[k])
  return m.length ? `<p class="todo">Add ${m.join(', ').replace(/, (\w+)$/, ' and $1')}</p>` : ''
}
// one Charminar-style doorway per branch
const arch = (b, i) => `<svg class="arch" viewBox="0 0 300 560" preserveAspectRatio="none" aria-hidden="true"><defs><clipPath id="door${i}" clipPathUnits="objectBoundingBox"><path transform="scale(.0033333 .0017857)" d="M0 560V196C0 130 34 98 78 76 118 56 142 34 150 2c8 32 32 54 72 74 44 22 78 54 78 120v364Z"/></clipPath></defs><path class="door" d="M0 560V196C0 130 34 98 78 76 118 56 142 34 150 2c8 32 32 54 72 74 44 22 78 54 78 120v364Z"/></svg><div class="front" style="clip-path:url(#door${i})"><img src="/img/${b.img}.webp" srcset="/img/${b.img}-sm.webp 560w, /img/${b.img}.webp 1000w" sizes="(max-width: 760px) 92vw, 31vw" alt="The front of Rummaan, ${esc(b.name)}" loading="lazy"></div><svg class="arch over" viewBox="0 0 300 560" preserveAspectRatio="none" aria-hidden="true"><path class="line" d="M12 548V198C12 138 43 108 85 87 122 68 142 50 150 24c8 26 28 44 65 63 42 21 73 51 73 111v350Z"/></svg>`
const branchesHtml = () => site.branches.map((b, i) =>
  `<li class="branch">${arch(b, i)}<div class="where-to"><h3>${esc(b.name)}</h3>${fact(b)}${missing(b)}<a class="btn" href="${esc(mapsLink(b))}" target="_blank" rel="noopener" aria-label="Directions to Rummaan ${esc(b.name)}">Get directions</a></div></li>`).join('')

const parts = {
  badge: () => read('./public/brand/rummaan-badge.svg').replace('role="img" aria-label="Rummaan Hyderabadi Restaurant"', 'aria-hidden="true"'),
  picks: picksHtml, words: wordsHtml, cta: ctaHtml, menu: menuHtml, strip: stripHtml, muttons: muttonHtml, branches: branchesHtml,
}

export default defineConfig({
  base: './',
  plugins: [{
    name: 'rummaan-parts',
    transformIndexHtml: { order: 'pre', handler: (html) => html.replace(/<!--@(\w+)-->/g, (_, k) => parts[k]()) },
  }],
  build: {
    assetsInlineLimit: 0,
  },
})
