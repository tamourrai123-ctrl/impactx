import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

type V = [number, number, number]
const rad = Math.PI / 180
const sph = (lat: number, lon: number): V =>
  [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)]

const range = (a: number, b: number, s: number) => Array.from({ length: Math.floor((b - a) / s) + 1 }, (_, i) => a + i * s)
const grid: V[][] = [
  ...range(0, 330, 30).map((lon) => range(-90, 90, 5).map((lat) => sph(lat, lon))),
  ...range(-60, 60, 30).map((lat) => range(0, 360, 6).map((lon) => sph(lat, lon))),
]
// connection arcs between a few world cities
const cities: [number, number][] = [[33.6, 73], [51.5, -0.1], [40.7, -74], [25.2, 55.3], [1.35, 103.8], [-33.9, 151.2]]
const links = [[0, 1], [1, 2], [0, 4], [3, 2], [4, 5]]
const arcs: V[][] = links.map(([i, j]) => {
  const a = sph(...cities[i]), b = sph(...cities[j])
  const w = Math.acos(a[0] * b[0] + a[1] * b[1] + a[2] * b[2])
  return range(0, 32, 1).map((k) => {
    const t = k / 32, p = Math.sin((1 - t) * w) / Math.sin(w), q = Math.sin(t * w) / Math.sin(w)
    const lift = 1 + 0.13 * Math.sin(Math.PI * t)
    return [0, 1, 2].map((n) => (a[n] * p + b[n] * q) * lift) as V
  })
})
const pins = cities.map((c) => sph(...c))

export default function Globe({ className = '' }: { className?: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    const el = svg.current!
    const q = (s: string) => el.querySelector(s)!
    const front = q('[data-front]'), back = q('[data-back]'), arc = q('[data-arc]'), dots = q('[data-dots]')
    const tilt = -18 * rad, ct = Math.cos(tilt), st = Math.sin(tilt)
    const draw = (angle: number) => {
      const ca = Math.cos(angle), sa = Math.sin(angle)
      const rot = ([x, y, z]: V): V => {
        const x1 = x * ca + z * sa, z1 = z * ca - x * sa
        return [x1, y * ct - z1 * st, y * st + z1 * ct]
      }
      const path = (lines: V[][], keep: (p: V) => boolean) => {
        let d = ''
        for (const line of lines) {
          let pen = false
          for (const pt of line) {
            const p = rot(pt)
            if (keep(p)) { d += `${pen ? 'L' : 'M'}${(p[0] * 200).toFixed(1)} ${(-p[1] * 200).toFixed(1)}`; pen = true } else pen = false
          }
        }
        return d
      }
      front.setAttribute('d', path(grid, (p) => p[2] >= 0))
      back.setAttribute('d', path(grid, (p) => p[2] < 0))
      arc.setAttribute('d', path(arcs, (p) => p[2] >= -0.05))
      dots.setAttribute('d', pins.map(rot).filter((p) => p[2] > 0)
        .map((p) => `M${p[0] * 200 - 3.5} ${-p[1] * 200}a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0 -7 0`).join(''))
    }
    let angle = -0.9, raf = 0, last = 0, visible = false
    draw(angle)
    if (reduce) return
    const interval = window.matchMedia('(max-width: 768px)').matches ? 50 : 30
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (now - last < interval) return
      angle += Math.min(now - last, 100) * 0.00006
      last = now
      draw(angle)
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !visible) raf = requestAnimationFrame(tick)
      if (!e.isIntersecting) cancelAnimationFrame(raf)
      visible = e.isIntersecting
    })
    io.observe(el)
    return () => { io.disconnect(); cancelAnimationFrame(raf) }
  }, [reduce])
  return (
    <svg ref={svg} viewBox="-280 -280 560 560" aria-hidden className={className} fill="none">
      <circle r="200" stroke="#999999" strokeOpacity=".45" />
      <path data-back stroke="#999999" strokeOpacity=".12" />
      <path data-front stroke="#FFFFFF" strokeOpacity=".32" strokeWidth=".8" />
      <path data-arc stroke="#ED101B" strokeWidth="1.3" strokeLinecap="round" />
      <path data-dots fill="#ED101B" />
      <g transform="rotate(-16)">
        <ellipse rx="268" ry="82" stroke="#999999" strokeOpacity=".28" />
        <ellipse rx="268" ry="82" stroke="#ED101B" strokeWidth="1.6" pathLength="120" className="flow-line" style={{ animationDuration: '14s' }} />
      </g>
    </svg>
  )
}
