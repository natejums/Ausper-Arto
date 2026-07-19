import { useCallback, useRef, useState, type ReactNode } from 'react'

interface TipState {
  x: number
  y: number
  content: ReactNode
}

/** Shared hover tooltip for charts: position within the chart box, follow the pointer. */
export function useTooltip() {
  const boxRef = useRef<HTMLDivElement>(null)
  const [tip, setTip] = useState<TipState | null>(null)

  const showTip = useCallback((e: { clientX: number; clientY: number }, content: ReactNode) => {
    const box = boxRef.current
    if (!box) return
    const rect = box.getBoundingClientRect()
    const x = Math.min(e.clientX - rect.left + 14, rect.width - 170)
    const y = Math.min(e.clientY - rect.top + 14, rect.height - 20)
    setTip({ x: Math.max(0, x), y: Math.max(0, y), content })
  }, [])

  const hideTip = useCallback(() => setTip(null), [])

  const tipNode = tip ? (
    <div className="chart-tip" style={{ left: tip.x, top: tip.y }}>
      {tip.content}
    </div>
  ) : null

  return { boxRef, showTip, hideTip, tipNode }
}
