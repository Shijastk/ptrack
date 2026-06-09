'use client'

import { useMemo } from 'react'
import { feature } from 'topojson-client'
import worldTopo from 'world-atlas/countries-110m.json'
import type { ParcelView } from '@/lib/api/types/parcel'
import { useRouteGeo, type ResolvedStop } from '@/features/tracking/queries/useRouteGeo'

/* -- Projection (equirectangular over a fixed 1000×500 world) --------------- */

const W = 1000
const H = 500

function project(lng: number, lat: number): [number, number] {
  return [(lng + 180) * (W / 360), (90 - lat) * (H / 180)]
}

/* -- World land path, built once from the bundled topojson ------------------ */

type Ring = [number, number][]
type Geometry =
  | { type: 'Polygon'; coordinates: Ring[] }
  | { type: 'MultiPolygon'; coordinates: Ring[][] }
type LandFeature = { geometry: Geometry | null }

function ringToPath(ring: Ring): string {
  let d = ''
  ring.forEach(([lng, lat], i) => {
    const [x, y] = project(lng, lat)
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
  })
  return `${d}Z`
}

function buildLandPath(): string {
  const topo = worldTopo as unknown as {
    objects: { countries: unknown }
  }
  const fc = feature(
    topo as never,
    topo.objects.countries as never,
  ) as unknown as { features: LandFeature[] }

  let d = ''
  for (const f of fc.features) {
    const g = f.geometry
    if (!g) continue
    const polygons = g.type === 'Polygon' ? [g.coordinates] : g.coordinates
    for (const poly of polygons) for (const ring of poly) d += ringToPath(ring)
  }
  return d
}

const LAND_PATH = buildLandPath()

/* -- View box: frame the resolved points with padding and a sane min span --- */

interface Box {
  x: number
  y: number
  w: number
  h: number
}

const ASPECT = W / H // keep the framed view undistorted (2:1)

function frame(points: [number, number][]): Box {
  const xs = points.map((p) => p[0])
  const ys = points.map((p) => p[1])
  let minX = Math.min(...xs)
  let maxX = Math.max(...xs)
  let minY = Math.min(...ys)
  let maxY = Math.max(...ys)

  // Pad around the points, and enforce a minimum span so a single city still
  // shows surrounding geography instead of filling the frame.
  const padX = Math.max((maxX - minX) * 0.35, 60)
  const padY = Math.max((maxY - minY) * 0.35, 30)
  minX -= padX
  maxX += padX
  minY -= padY
  maxY += padY

  let w = maxX - minX
  let h = maxY - minY
  // Expand the shorter dimension to match the display aspect ratio.
  if (w / h > ASPECT) {
    const targetH = w / ASPECT
    const cy = (minY + maxY) / 2
    minY = cy - targetH / 2
    h = targetH
  } else {
    const targetW = h * ASPECT
    const cx = (minX + maxX) / 2
    minX = cx - targetW / 2
    w = targetW
  }
  return { x: minX, y: minY, w, h }
}

/* -- Marker styling per role ------------------------------------------------ */

const ROLE_COLOR: Record<ResolvedStop['role'], string> = {
  origin: '#22c55e',
  waypoint: '#94a3b8',
  current: '#f97316',
  destination: '#0f172a',
}

const ROLE_LABEL: Record<ResolvedStop['role'], string> = {
  origin: 'Origin',
  waypoint: 'In transit',
  current: 'Current location',
  destination: 'Destination',
}

/* -- Component -------------------------------------------------------------- */

export const RouteMap = ({ parcel }: { parcel: ParcelView }) => {
  const { resolved, isLoading } = useRouteGeo(parcel)

  const mapped = useMemo(
    () =>
      resolved
        .filter((s): s is ResolvedStop & { point: NonNullable<ResolvedStop['point']> } =>
          Boolean(s.point),
        )
        .map((s) => ({
          ...s,
          xy: project(s.point.lng, s.point.lat),
        })),
    [resolved],
  )

  if (isLoading) {
    return (
      <div className="mb-6 overflow-hidden rounded-[20px] border border-border bg-white">
        <div className="border-b border-border px-5 py-3 text-[13px] font-bold text-navy">
          Route
        </div>
        <div className="flex h-[220px] items-center justify-center text-[12.5px] text-muted">
          Mapping route…
        </div>
      </div>
    )
  }

  // Need at least one pinned location to be worth showing.
  if (mapped.length < 1) return null

  const box = frame(mapped.map((s) => s.xy))
  const r = box.w * 0.012
  const stroke = box.w * 0.0035
  const line = mapped.map((s) => `${s.xy[0]},${s.xy[1]}`).join(' ')
  const unresolved = resolved.length - mapped.length
  // De-duplicate the legend to the roles actually present.
  const legendRoles = Array.from(new Set(mapped.map((s) => s.role)))

  return (
    <div className="mb-6 overflow-hidden rounded-[20px] border border-border bg-white">
      <div className="flex items-center justify-between border-b border-border px-5 py-3">
        <span className="text-[13px] font-bold text-navy">Route</span>
        {unresolved > 0 && (
          <span className="text-[11.5px] text-muted">
            {unresolved} stop{unresolved === 1 ? '' : 's'} couldn’t be mapped
          </span>
        )}
      </div>

      <svg
        viewBox={`${box.x} ${box.y} ${box.w} ${box.h}`}
        className="block h-[260px] w-full bg-[#eaf1f8]"
        role="img"
        aria-label="Map of the parcel's route"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d={LAND_PATH} fill="#dfe7ef" stroke="#cdd8e3" strokeWidth={stroke * 0.5} />

        {mapped.length >= 2 && (
          <polyline
            points={line}
            fill="none"
            stroke="#f97316"
            strokeWidth={stroke}
            strokeLinejoin="round"
            strokeLinecap="round"
            strokeDasharray={`${r * 0.8} ${r * 0.8}`}
            opacity={0.8}
          />
        )}

        {mapped.map((s, i) => (
          <g key={`${s.query}-${i}`}>
            {s.role === 'current' && (
              <circle
                cx={s.xy[0]}
                cy={s.xy[1]}
                r={r * 1.9}
                fill={ROLE_COLOR.current}
                opacity={0.18}
              />
            )}
            <circle
              cx={s.xy[0]}
              cy={s.xy[1]}
              r={r}
              fill={ROLE_COLOR[s.role]}
              stroke="#fff"
              strokeWidth={stroke}
            >
              <title>{`${ROLE_LABEL[s.role]}: ${s.point.label}`}</title>
            </circle>
          </g>
        ))}
      </svg>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 px-5 py-3">
        {legendRoles.map((role) => (
          <span
            key={role}
            className="inline-flex items-center gap-1.5 text-[11.5px] text-muted"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: ROLE_COLOR[role] }}
            />
            {ROLE_LABEL[role]}
          </span>
        ))}
      </div>
    </div>
  )
}
