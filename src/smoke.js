// Live smoke: domain-warped noise in a fragment shader, drawn at reduced resolution.
const VERT = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'
const FRAG = `precision highp float;
uniform vec2 res,src;uniform float t,den,wid,rise,swirl;uniform vec3 tint;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return s;}
void main(){
 vec2 uv=gl_FragCoord.xy/res;vec2 q=vec2((uv.x-src.x)*res.x/res.y,uv.y-src.y);
 float up=max(q.y,0.);
 float a=swirl*(1.2-up)*2.2;vec2 c=q-vec2(0.,.18);c=mat2(cos(a),-sin(a),sin(a),cos(a))*c;vec2 s=mix(q,c+vec2(0.,.18),min(swirl,1.));
 vec2 k=vec2(s.x*(3.4/(.55+up*.9)),s.y*2.1-t*.26-rise);
 vec2 w=vec2(fbm(k+vec2(0.,-t*.1)),fbm(k+vec2(5.2,1.3-t*.14)));
 float f=fbm(k*.9+w*2.1);
 float f2=fbm(k*2.3+w.yx*1.6+vec2(0.,-t*.2));
 float wisp=pow(1.-abs(2.*f-1.),4.)*(.45+f2*1.1);
 float body=smoothstep(.36,.86,f)*smoothstep(.2,.75,f2);
 // ragged, widening plume: the edge itself is pushed about by the noise
 float width=wid*(.5+up*1.5)*(.7+w.x*.75);
 float off=q.x+(w.y-.5)*(.16+up*.5);
 float m=exp(-pow(off/max(width,.02),2.)*1.25)*smoothstep(-.06,.2,q.y+(w.x-.5)*.16)*exp(-up*.55);
 float alpha=.82*(1.-exp(-(wisp*.95+body*.6)*m*den));
 gl_FragColor=vec4(tint*alpha,alpha);}`

export class Smoke {
  constructor(canvas, { tint = [1, 0.95, 0.89], scale = 0.5 } = {}) {
    this.canvas = canvas
    this.scale = scale
    this.state = { density: 0, x: 0.5, y: 0.45, width: 0.3, rise: 0, swirl: 0 }
    this.visible = false
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' })
    if (!gl) { canvas.remove(); return }
    this.gl = gl
    const prog = gl.createProgram()
    for (const [type, srcText] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const s = gl.createShader(type)
      gl.shaderSource(s, srcText)
      gl.compileShader(s)
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { console.error(gl.getShaderInfoLog(s)); canvas.remove(); this.gl = null; return }
      gl.attachShader(prog, s)
    }
    gl.linkProgram(prog)
    gl.useProgram(prog)
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    gl.enableVertexAttribArray(0)
    gl.bindAttribLocation(prog, 0, 'p')
    gl.vertexAttribPointer(gl.getAttribLocation(prog, 'p'), 2, gl.FLOAT, false, 0, 0)
    this.u = Object.fromEntries(['res', 'src', 't', 'den', 'wid', 'rise', 'swirl', 'tint'].map((k) => [k, gl.getUniformLocation(prog, k)]))
    gl.uniform3fv(this.u.tint, tint)
    this.resize()
    new IntersectionObserver(([e]) => { this.visible = e.isIntersecting }).observe(canvas)
  }
  resize() {
    if (!this.gl) return
    // cap the pixel count so large screens cost no more than small ones
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight
    const k = Math.min(this.scale, Math.sqrt(360000 / Math.max(1, w * h)))
    this.canvas.width = Math.max(2, Math.round(w * k))
    this.canvas.height = Math.max(2, Math.round(h * k))
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height)
  }
  draw(time) {
    const { gl, u, state: s } = this
    if (!gl || !this.visible) return
    if (s.density <= 0.002) {
      if (!this.clear) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); this.clear = true }
      return
    }
    this.clear = false
    gl.uniform2f(u.res, this.canvas.width, this.canvas.height)
    gl.uniform2f(u.src, s.x, s.y)
    gl.uniform1f(u.t, time % 600)
    gl.uniform1f(u.den, s.density)
    gl.uniform1f(u.wid, s.width)
    gl.uniform1f(u.rise, s.rise)
    gl.uniform1f(u.swirl, s.swirl)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
}
