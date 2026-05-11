// components/sections/FeaturesStats.tsx
import React from 'react'

const featureStats = [
  { value: '3,200+', label: 'Carriers Supported' },
  { value: '50K+', label: 'Active Users' },
  { value: '6', label: 'Continents Covered' },
  { value: '100%', label: 'Free to Use' },
]

export const FeaturesStats = () => {
  return (
    <section className="px-6 pb-14" aria-label="Key statistics">
      <div className="mx-auto flex max-w-[1160px] flex-wrap items-center justify-center gap-10 rounded-[20px] bg-white px-6 py-8">
        {featureStats.map((stat, i) => (
          <React.Fragment key={stat.label}>
            <div className="text-center">
              <strong className="block text-[26px] font-extrabold tracking-[-0.5px] text-navy">
                {stat.value}
              </strong>
              <span className="text-[13px] font-medium text-muted">
                {stat.label}
              </span>
            </div>
            {i < featureStats.length - 1 && (
              <div
                className="h-9 w-px bg-border max-[600px]:hidden"
                role="separator"
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </section>
  )
}
