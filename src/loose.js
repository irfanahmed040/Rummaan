const CW = 300, CH = 150, COLS = 6 // loose.webp: single fried onion slices, then single saffron threads
const sheet = new Image()
sheet.src = `${import.meta.env.BASE_URL}img/loose.webp`
const ONION = [0, 1, 3, 4, 5, 6, 7, 10, 11, 13, 14, 15, 0, 1, 5, 6, 12]
const SAFFRON = [16, 18, 19, 22, 23, 27, 28, 32, 33, 17, 20]

// The canvas is a window around the pot, measured in pot widths. Keep in step with .h-loose in the CSS.
const VIEW = { x: -0.2, y: -0.62, w: 1.4, h: 1.0 }
const HEAP = { x: 0.5, y: 0.12 } // where everything rises from and falls back to

// Fried onion and saffron as separate pieces: out of the pot, hang apart, back in.
export class Loose {
  constructor(canvas, { onions, threads }) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.state = { onion: 0, saffron: 0, alpha: 0 } // 0 is in the pot, 1 is fully spread out
    let seed = 29
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    const spread = (count, kinds, band, size, group) => {
      const placed = []
      for (let i = 0; i < count; i++) {
        // of several random spots take the emptiest, so no two pieces clump together
        let best, gap = -1
        for (let k = 0; k < 24; k++) {
          const a = r() * 6.28, d = Math.sqrt(r())
          const p = { x: 0.5 + Math.cos(a) * d * band.w, y: band.y + Math.sin(a) * d * band.h }
          const near = Math.min(9, ...placed.map((o) => Math.hypot(o.x - p.x, (o.y - p.y) * 1.5)))
          if (near > gap) { gap = near; best = p }
        }
        const kind = kinds[i % kinds.length]
        placed.push({ ...best, kind, group, size: size * (0.8 + r() * 0.45) * (kind === 17 ? 0.5 : 1), a: r() * 6.28, turn: (r() - 0.5) * 5, late: r() * 0.35, sway: r() * 6.28 })
      }
      return placed
    }
    this.pieces = [
      ...spread(threads, SAFFRON, { y: -0.03, w: 0.35, h: 0.08 }, 0.09, 'saffron'),
      ...spread(onions, ONION, { y: -0.285, w: 0.41, h: 0.12 }, 0.2, 'onion'),
    ]
    this.resize()
  }
  resize() {
    const d = Math.min(devicePixelRatio || 1, 2)
    this.canvas.width = Math.round(this.canvas.clientWidth * d)
    this.canvas.height = Math.round(this.canvas.clientHeight * d)
  }
  draw(time) {
    const { ctx, canvas, state: s } = this
    if (s.alpha <= 0.003 || !sheet.naturalWidth) {
      if (!this.blank) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, canvas.width, canvas.height); this.blank = true }
      return
    }
    this.blank = false
    const u = canvas.width / VIEW.w
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    for (const p of this.pieces) {
      const t = Math.min(1, Math.max(0, (s[p.group] - p.late) / 0.65))
      const e = 1 - Math.pow(1 - t, 3)
      const x = HEAP.x + (p.x - HEAP.x) * (0.35 + 0.65 * e) + Math.sin(time * 0.5 + p.sway) * 0.005 * e
      const y = HEAP.y + (p.y - HEAP.y) * e + Math.sin(time * 0.8 + p.sway * 2) * 0.007 * e
      const w = p.size * u
      ctx.setTransform(1, 0, 0, 1, (x - VIEW.x) * u, (y - VIEW.y) * u)
      ctx.rotate(p.a + p.turn * (1 - e) + Math.sin(time * 0.35 + p.sway) * 0.12)
      ctx.globalAlpha = s.alpha * Math.min(1, t * 6)
      ctx.drawImage(sheet, (p.kind % COLS) * CW, Math.floor(p.kind / COLS) * CH, CW, CH, -w / 2, -w / 4, w, w / 2)
    }
    ctx.globalAlpha = 1
  }
}
