export const Coverage = () => {
  const hubs = [
    { name: 'New York', x: 280, y: 175 },
    { name: 'London', x: 495, y: 145 },
    { name: 'Frankfurt', x: 520, y: 155 },
    { name: 'Dubai', x: 605, y: 215 },
    { name: 'Mumbai', x: 670, y: 235 },
    { name: 'Singapore', x: 745, y: 280 },
    { name: 'Shanghai', x: 800, y: 195 },
    { name: 'Tokyo', x: 845, y: 195 },
    { name: 'Sydney', x: 855, y: 380 },
    { name: 'São Paulo', x: 360, y: 350 },
    { name: 'Los Angeles', x: 195, y: 195 },
    { name: 'Mexico City', x: 240, y: 250 },
  ]

  const routes: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 8],
    [0, 11], [11, 9], [10, 0], [10, 8], [2, 9], [3, 6],
  ]

  const arc = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const mx = (a.x + b.x) / 2
    const my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * 0.18
    return `M ${a.x} ${a.y} Q ${mx} ${my} ${b.x} ${b.y}`
  }

  return (
    <section
      className="relative overflow-hidden bg-[#0B0E14] px-6 py-24 text-white"
      aria-labelledby="coverage-title"
    >
      <div className="relative mx-auto max-w-[1100px]">
        <div className="mx-auto max-w-[640px] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-white/60">
            Global coverage
          </div>
          <h2
            id="coverage-title"
            className="mt-5 text-[32px] font-semibold leading-[1.1] tracking-[-0.025em] md:text-[44px]"
          >
            One tool, every shipping lane
            <br />
            <span className="text-white/40">on earth.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-[520px] text-[15px] leading-relaxed text-white/60">
            Express, postal, regional — Parceler talks to 3,200+ carrier APIs
            so a label scanned in Shenzhen reaches you in Bangalore before the
            doorbell does.
          </p>
        </div>

        {/* World map */}
        <div className="relative mt-12">
          <svg
            viewBox="0 0 1000 500"
            className="h-auto w-full"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="routeGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
                <stop offset="50%" stopColor="#F97316" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
              </radialGradient>
            </defs>

            {(() => {
              const dots: { x: number; y: number }[] = []
              for (let y = 60; y <= 440; y += 11) {
                for (let x = 60; x <= 940; x += 11) {
                  const onLand =
                    (x > 130 && x < 320 && y > 110 && y < 260 &&
                      !(x < 200 && y > 220) && !(x > 280 && y < 140)) ||
                    (x > 280 && x < 380 && y > 250 && y < 410 &&
                      !(x < 320 && y > 380) && !(x > 360 && y < 280)) ||
                    (x > 470 && x < 560 && y > 100 && y < 200 &&
                      !(x < 490 && y > 180)) ||
                    (x > 490 && x < 600 && y > 200 && y < 380 &&
                      !(x < 510 && y > 350)) ||
                    (x > 560 && x < 830 && y > 110 && y < 280 &&
                      !(x > 760 && y < 150)) ||
                    (x > 640 && x < 700 && y > 220 && y < 280) ||
                    (x > 730 && x < 820 && y > 260 && y < 330) ||
                    (x > 800 && x < 900 && y > 340 && y < 400)
                  if (onLand) dots.push({ x, y })
                }
              }
              return dots.map((d, i) => (
                <circle
                  key={i}
                  cx={d.x}
                  cy={d.y}
                  r={1.3}
                  fill="rgba(255,255,255,0.22)"
                />
              ))
            })()}

            {routes.map(([a, b], i) => (
              <path
                key={i}
                d={arc(hubs[a], hubs[b])}
                fill="none"
                stroke="url(#routeGrad)"
                strokeWidth="1.4"
              />
            ))}

            {hubs.map((h) => (
              <g key={h.name}>
                <circle cx={h.x} cy={h.y} r={14} fill="url(#hubGlow)" />
                <circle cx={h.x} cy={h.y} r={3} fill="#F97316" />
                <circle cx={h.x} cy={h.y} r={1.5} fill="#FFFFFF" />
              </g>
            ))}
          </svg>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-2 text-center gap-x-6 gap-y-8 border-t border-white/[0.08] pt-10 md:grid-cols-4">
          {[
            { v: '3,200+', l: 'Carriers' },
            { v: '250+', l: 'Countries' },
            { v: '99.9%', l: 'Uptime' },
            { v: '24/7', l: 'Live scans' },
          ].map((s) => (
            <div key={s.l}>
              <div className="text-[34px] font-semibold leading-none tracking-[-0.025em] text-white md:text-[40px]">
                {s.v}
              </div>
              <div className="mt-2 text-[12px] uppercase tracking-[0.12em] text-white/40">
                {s.l}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
