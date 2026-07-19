import { useEffect, useRef, useState } from 'react'
import type { BurndownPoint } from '../../types'
import { GOLD } from '../../lib/colors'
import { formatMonth } from '../../lib/format'
import { ChartCard } from './ChartCard'
import { useTooltip } from './useTooltip'

const HEIGHT = 220
const PAD = { top: 16, right: 24, bottom: 30, left: 36 }

/** Open POA&M items over time — single gold series with crosshair hover. */
export function Burndown({ points }: { points: BurndownPoint[] }) {
  const { boxRef, showTip, hideTip, tipNode } = useTooltip()
  const wrapRef = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(560)
  const [hoverIdx, setHoverIdx] = useState<number | null>(null)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const ro = new ResizeObserver((entries) => {
      const w = entries[0]?.contentRect.width
      if (w) setWidth(Math.max(280, w))
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const maxVal = Math.max(...points.map((p) => p.open), 1)
  const step = maxVal <= 10 ? 5 : 10
  const yMax = Math.max(Math.ceil(maxVal / step) * step, step)
  const plotW = width - PAD.left - PAD.right
  const plotH = HEIGHT - PAD.top - PAD.bottom
  const x = (i: number) =>
    PAD.left + (points.length > 1 ? (i / (points.length - 1)) * plotW : plotW / 2)
  const y = (v: number) => PAD.top + plotH - (v / yMax) * plotH

  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i)},${y(p.open)}`).join(' ')
  const ticks: number[] = []
  for (let t = 0; t <= yMax; t += step) ticks.push(t)
  const last = points[points.length - 1]

  function handleMove(e: React.MouseEvent<SVGSVGElement>) {
    if (points.length === 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) * (width / Math.max(rect.width, 1))
    let nearest = 0
    let best = Infinity
    points.forEach((_, i) => {
      const d = Math.abs(x(i) - px)
      if (d < best) {
        best = d
        nearest = i
      }
    })
    setHoverIdx(nearest)
    const p = points[nearest]
    showTip(
      e,
      <>
        <div className="tip-label">{formatMonth(p.month)}</div>
        <div>
          Open POA&M items: <strong>{p.open}</strong>
        </div>
      </>,
    )
  }

  const chart = (
    <div className="chart-box" ref={boxRef}>
      <div ref={wrapRef}>
        <svg
          viewBox={`0 0 ${width} ${HEIGHT}`}
          style={{ width: '100%', height: HEIGHT, display: 'block' }}
          role="img"
          aria-label={`Open POA&M items by month, currently ${last?.open ?? 0}`}
          onMouseMove={handleMove}
          onMouseLeave={() => {
            setHoverIdx(null)
            hideTip()
          }}
        >
          {ticks.map((t) => (
            <g key={t}>
              <line
                x1={PAD.left}
                x2={width - PAD.right}
                y1={y(t)}
                y2={y(t)}
                stroke="var(--grid)"
                strokeWidth={1}
              />
              <text
                x={PAD.left - 8}
                y={y(t) + 4}
                textAnchor="end"
                fontSize={11}
                fill="var(--ink-3)"
              >
                {t}
              </text>
            </g>
          ))}
          {points.map((p, i) => (
            <text
              key={p.month}
              x={x(i)}
              y={HEIGHT - 8}
              textAnchor="middle"
              fontSize={11}
              fill="var(--ink-3)"
            >
              {formatMonth(p.month).split(' ')[0]}
            </text>
          ))}
          {hoverIdx !== null ? (
            <line
              x1={x(hoverIdx)}
              x2={x(hoverIdx)}
              y1={PAD.top}
              y2={PAD.top + plotH}
              stroke="var(--axis)"
              strokeWidth={1}
            />
          ) : null}
          <path d={path} fill="none" stroke={GOLD} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
          {points.map((p, i) => {
            const active = hoverIdx === i
            const endpoint = i === points.length - 1
            return (
              <circle
                key={p.month}
                cx={x(i)}
                cy={y(p.open)}
                r={active || endpoint ? 5 : 4}
                fill={GOLD}
                stroke="var(--surface)"
                strokeWidth={2}
              />
            )
          })}
          {last ? (
            <text
              x={x(points.length - 1)}
              y={y(last.open) - 12}
              textAnchor="middle"
              fontSize={12}
              fontWeight={600}
              fill="var(--ink)"
            >
              {last.open}
            </text>
          ) : null}
        </svg>
      </div>
      {tipNode}
    </div>
  )

  const table = (
    <table className="data">
      <thead>
        <tr>
          <th>Month</th>
          <th className="num">Open POA&M items</th>
        </tr>
      </thead>
      <tbody>
        {points.map((p) => (
          <tr key={p.month}>
            <td>{formatMonth(p.month)}</td>
            <td className="num">{p.open}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )

  return (
    <ChartCard
      title="POA&M burndown"
      subtitle="Open POA&M items at month end"
      chart={chart}
      table={table}
    />
  )
}
