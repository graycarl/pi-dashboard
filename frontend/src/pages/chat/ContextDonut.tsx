import { memo } from 'react'
import type { ContextUsage, TokenStats } from '../../store/chatSlice'

const DEFAULT_CONTEXT_WINDOW = 200_000

interface Props {
  stats?: TokenStats | null
  contextUsage?: ContextUsage | null
  /** Diameter in px. Defaults to 18. */
  size?: number
}

/**
 * Compact SVG donut showing context-window utilization. Mobile-only indicator
 * rendered in the chat header. Pure display — no tooltip, no click (mobile has
 * no hover; full breakdown remains available on desktop via StatChipRail).
 *
 * Color thresholds and usedPct logic mirror StatChipRail.
 */
const ContextDonut = memo(function ContextDonut({ stats, contextUsage, size = 18 }: Props) {
  const hasData = (stats?.totalTokens ?? 0) > 0 || !!contextUsage?.tokens
  if (!hasData && !(contextUsage?.percent ?? 0)) return null

  const contextWindow = contextUsage?.contextWindow ?? DEFAULT_CONTEXT_WINDOW
  const currentContextTokens = contextUsage?.tokens ?? null
  const usedPct = currentContextTokens != null
    ? Math.min((currentContextTokens / contextWindow) * 100, 100)
    : (contextUsage?.percent ?? 0)

  const color = usedPct >= 90 ? 'var(--danger)' : usedPct >= 70 ? 'var(--warn)' : 'var(--ok)'
  const track = 'var(--border)'

  const r = 7
  const c = 2 * Math.PI * r
  const dash = Math.max(0, Math.min(usedPct, 100)) / 100 * c

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      className="shrink-0"
      style={{ pointerEvents: 'none', display: 'block' }}
      aria-label={`Context ${Math.round(usedPct)}% used`}
      role="img"
    >
      <circle cx="8" cy="8" r={r} fill="none" stroke={track} strokeWidth="2" />
      <circle
        cx="8"
        cy="8"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeDasharray={`${dash} ${c - dash}`}
        strokeLinecap="round"
        transform="rotate(-90 8 8)"
        style={{ transition: 'stroke-dasharray 0.5s, stroke 0.3s' }}
      />
    </svg>
  )
})

export default ContextDonut
