import { formatNumber } from '@/lib/painel/format'
import s from './Chart.module.css'
type Point = { label: string; value: number; extra?: number }
// Server-rendered SVG: area (+ optional line) or bars. Native <title> tooltips.
// ponytail: no chart library; add one if zoom/brushing is ever needed.
export function Chart({
  points,
  variant = 'area',
  name,
  extraName,
  ticks = 3,
}: {
  points: Point[]
  variant?: 'area' | 'bars'
  name: string
  extraName?: string
  ticks?: number
}) {
  const W = 600
  const H = 180
  const max = Math.max(1, ...points.map((p) => Math.max(p.value, p.extra ?? 0)))
  const x = (i: number) =>
    points.length > 1 ? (i / (points.length - 1)) * W : W / 2
  const y = (v: number) => H - (v / max) * (H - 8)
  const line = (key: 'value' | 'extra') =>
    points.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p[key] ?? 0)}`).join('')
  const step = Math.max(1, Math.ceil(points.length / ticks))
  const bw = W / Math.max(points.length, 1)
  return (
    <figure className={s.chart}>
      <div className={s.chart__plot}>
        <span className={s.chart__max}>{formatNumber(max)}</span>
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className={s.chart__svg}
          role="img"
          aria-label={`${name}: total ${formatNumber(points.reduce((a, p) => a + p.value, 0))}`}
        >
          {[0.25, 0.5, 0.75].map((g) => (
            <line
              key={g}
              x1="0"
              x2={W}
              y1={H * g}
              y2={H * g}
              className={s.chart__grid}
            />
          ))}
          {variant === 'area' ? (
            <>
              <path
                d={`${line('value')}L${W},${H}L0,${H}Z`}
                className={s.chart__area}
              />
              <path d={line('value')} className={s.chart__line} />
              {extraName && (
                <path d={line('extra')} className={s.chart__line2} />
              )}
              {points.map((p, i) => (
                <rect
                  key={i}
                  x={x(i) - bw / 2}
                  y="0"
                  width={bw}
                  height={H}
                  className={s.chart__hit}
                >
                  <title>
                    {`${p.label} — ${name}: ${formatNumber(p.value)}${extraName ? ` · ${extraName}: ${formatNumber(p.extra ?? 0)}` : ''}`}
                  </title>
                </rect>
              ))}
            </>
          ) : (
            points.map((p, i) => (
              <rect
                key={i}
                x={i * bw + bw * 0.15}
                y={y(p.value)}
                width={bw * 0.7}
                height={H - y(p.value)}
                className={s.chart__bar}
              >
                <title>{`${p.label} — ${name}: ${formatNumber(p.value)}`}</title>
              </rect>
            ))
          )}
        </svg>
      </div>
      <div className={s.chart__axis}>
        {points
          .filter((_, i) => i % step === 0 || i === points.length - 1)
          .map((p, i) => (
            <span key={i}>{p.label}</span>
          ))}
      </div>
      <figcaption className={s.chart__legend}>
        <span className={s.chart__key}>{name}</span>
        {extraName && (
          <span className={`${s.chart__key} ${s['chart__key--muted']}`}>
            {extraName}
          </span>
        )}
      </figcaption>
    </figure>
  )
}
