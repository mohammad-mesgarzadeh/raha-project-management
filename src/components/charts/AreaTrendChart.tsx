import { useId } from 'react'
import type { ProductivityPoint } from '@/types'

interface AreaTrendChartProps {
  data: ProductivityPoint[]
  height?: number
  showLabels?: boolean
}

interface Point {
  x: number
  y: number
  value: number
  label: string
}

const WIDTH = 680
const PADDING_X = 20
const PADDING_TOP = 18
const PADDING_BOTTOM = 16

function getCoordinates(
  values: number[],
  maxValue: number,
  height: number,
  yOffset = 0,
): Array<{ x: number; y: number }> {
  const usableWidth = WIDTH - PADDING_X * 2
  const usableHeight = height - PADDING_TOP - PADDING_BOTTOM
  const count = values.length

  return values.map((value, index) => {
    const ratio = count <= 1 ? 0.5 : index / (count - 1)
    const x = WIDTH - PADDING_X - ratio * usableWidth
    const y =
      PADDING_TOP + usableHeight - (value / Math.max(maxValue, 1)) * usableHeight + yOffset
    return { x, y }
  })
}

function buildSmoothPath(points: Point[]): string {
  if (points.length === 0) return ''
  const first = points[0]
  if (!first) return ''

  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    const previous = points[index - 1]
    if (!previous) return path
    const controlX = (previous.x + point.x) / 2
    return `${path} C ${controlX} ${previous.y}, ${controlX} ${point.y}, ${point.x} ${point.y}`
  }, '')
}

export function AreaTrendChart({
  data,
  height = 230,
  showLabels = true,
}: AreaTrendChartProps) {
  const gradientId = useId().replaceAll(':', '')
  const maxValue = Math.max(
    ...data.map((point) => Math.max(point.value, point.secondaryValue)),
    1,
  )
  const scaleMax = Math.ceil(maxValue / 5) * 5

  const primaryCoordinates = getCoordinates(
    data.map((point) => point.value),
    scaleMax,
    height,
  )
  const secondaryCoordinates = getCoordinates(
    data.map((point) => point.secondaryValue),
    scaleMax,
    height,
  )

  const primaryPoints: Point[] = primaryCoordinates.map((coordinate, index) => {
    const item = data[index]
    return {
      ...coordinate,
      value: item?.value ?? 0,
      label: item?.label ?? '',
    }
  })

  const secondaryPoints: Point[] = secondaryCoordinates.map((coordinate, index) => ({
    ...coordinate,
    value: data[index]?.secondaryValue ?? 0,
    label: data[index]?.label ?? '',
  }))

  const primaryPath = buildSmoothPath(primaryPoints)
  const secondaryPath = buildSmoothPath(secondaryPoints)
  const firstPrimary = primaryPoints[0]
  const lastPrimary = primaryPoints[primaryPoints.length - 1]
  const areaPath =
    firstPrimary && lastPrimary
      ? `${primaryPath} L ${lastPrimary.x} ${height - PADDING_BOTTOM} L ${firstPrimary.x} ${height - PADDING_BOTTOM} Z`
      : ''

  const gridLines = [0, 1, 2, 3, 4]

  return (
    <figure className="w-full" aria-label="نمودار روند بهره‌وری تیم">
      <svg
        viewBox={`0 0 ${WIDTH} ${height}`}
        className="block h-auto w-full overflow-visible"
        role="img"
        aria-label="خط سبز وظایف تکمیل‌شده و خط خاکستری جلسات و بازبینی‌ها را در طول زمان نشان می‌دهد."
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2e8a6f" stopOpacity="0.2" />
            <stop offset="75%" stopColor="#6aab92" stopOpacity="0.035" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {gridLines.map((line) => {
          const y =
            PADDING_TOP +
            (line / (gridLines.length - 1)) * (height - PADDING_TOP - PADDING_BOTTOM)
          return (
            <line
              key={line}
              x1={PADDING_X}
              x2={WIDTH - PADDING_X}
              y1={y}
              y2={y}
              className="chart-grid-line"
            />
          )
        })}

        <path d={areaPath} fill={`url(#${gradientId})`} className="chart-area-fade" />
        <path
          d={secondaryPath}
          fill="none"
          stroke="#c7cdc5"
          strokeWidth="1.6"
          strokeDasharray="4 6"
          strokeLinecap="round"
        />
        <path
          d={primaryPath}
          fill="none"
          stroke="#1b755d"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="chart-path-draw"
        />

        {secondaryPoints.map((point, index) => (
          <circle
            key={`secondary-${data[index]?.label ?? index}`}
            cx={point.x}
            cy={point.y}
            r="2.4"
            fill="#ffffff"
            stroke="#c0c8bf"
            strokeWidth="1.4"
          >
            <title>{`${point.label}: ${point.value}`}</title>
          </circle>
        ))}

        {primaryPoints.map((point, index) => (
          <g key={`primary-${data[index]?.label ?? index}`} className="group">
            <circle
              cx={point.x}
              cy={point.y}
              r="10"
              fill="#1b755d"
              opacity="0"
              className="transition-opacity duration-200 group-hover:opacity-10"
            />
            <circle
              cx={point.x}
              cy={point.y}
              r="3.8"
              fill="#ffffff"
              stroke="#1b755d"
              strokeWidth="2.2"
            >
              <title>{`${point.label}: ${point.value} وظیفه`}</title>
            </circle>
          </g>
        ))}
      </svg>

      {showLabels && (
        <div className="mt-2 flex justify-between px-1 text-[9px] font-medium text-muted-soft sm:text-[10px]">
          {data.map((point) => (
            <span key={point.label} className="flex-1 text-center">
              {point.label}
            </span>
          ))}
        </div>
      )}
    </figure>
  )
}
