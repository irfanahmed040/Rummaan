const CW = 360, CH = 150 // one grain in the sheet: 5 across, 10 golden ones above 10 pale ones
const sheet = new Image()
sheet.src = `${import.meta.env.BASE_URL}img/grains.webp`

// Loose basmati. Grains drift with time, fly with scroll, and can burst outward from a point.
export class Rice {
  constructor(canvas, { count = 60, near = false } = {}) {
    this.canvas = canvas
    this.ctx = canvas.getContext('2d')
    this.state = { alpha: 0, travel: 0, burst: 0, clear: 0 } // clear: keep grains away from the opening text
    this.near = near
    let seed = near ? 11 : 4
    const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
    this.grains = Array.from({ length: count }, () => ({
      x: r(), y: r(), z: near ? 0.9 + r() * 0.9 : 0.35 + r() * 0.6, a: r() * 6.28, spin: (r() - 0.5) * 1.4,
      tilt: r() * 6.28, dir: r() * 6.28, power: 0.35 + r() * 0.9, tone: r(), kind: [0, 1, 3, 4, 5, 6, 7, 9][Math.floor(r() * 8)],
    }))
    this.resize()
  }
  resize() {
    const d = Math.min(devicePixelRatio || 1, 1.5)
    this.w = this.canvas.clientWidth
    this.h = this.canvas.clientHeight
    this.canvas.width = this.w * d
    this.canvas.height = this.h * d
    this.d = d
  }
  draw(time) {
    const { ctx, state: s, w, h } = this
    if (s.alpha <= 0.003 || !sheet.naturalWidth) { if (!this.clear) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, this.canvas.width, this.canvas.height); this.clear = true } return }
    this.clear = false
    ctx.setTransform(this.d, 0, 0, this.d, 0, 0)
    ctx.clearRect(0, 0, w, h)
    const b = s.burst, ease = 1 - Math.pow(1 - b, 3), unit = Math.min(w, h)
    for (const g of this.grains) {
      let x, y
      if (b > 0) {
        x = w * 0.5 + Math.cos(g.dir) * g.power * ease * w * 0.62 * g.z
        y = h * 0.46 - Math.abs(Math.sin(g.dir)) * g.power * ease * h * 0.75 + b * b * h * 0.5 * g.z
      } else {
        const span = 1.5
        x = (g.x + Math.sin(time * 0.15 + g.a) * 0.012) * w
        y = ((((g.y - s.travel * g.z * 0.9 - time * 0.008 * g.z) % span) + span) % span - 0.25) * h
      }
      const inText = w > 760 ? 1 - Math.min(1, Math.max(0, (x / w - 0.44) / 0.08)) : 1 - Math.min(1, Math.max(0, (y / h - 0.36) / 0.06))
      const seen = 1 - s.clear * inText
      if (seen < 0.02) continue
      const len = unit * 0.021 * g.z, squash = 0.72 + 0.28 * Math.abs(Math.cos(g.tilt + time * g.spin * 0.5 + s.travel * 3))
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(g.a + time * g.spin * 0.25 + s.travel * g.spin * 3 + b * g.spin * 5)
      ctx.globalAlpha = seen * s.alpha * (this.near ? 0.9 : 0.5 + g.z * 0.4)
      // each grain is a photo of a real one, cut out and tinted saffron
      const W = len * 2.5 * squash, H = len * 2.5 * (CH / CW)
      ctx.drawImage(sheet, (g.kind % 5) * CW, (Math.floor(g.kind / 5) + (g.tone > 0.6 ? 2 : 0)) * CH, CW, CH, -W / 2, -H / 2, W, H)
      ctx.restore()
    }
  }
}
