export const SidebarCard = ({
  title,
  icon,
  children,
}: {
  title: string
  icon: React.ReactNode
  children: React.ReactNode
}) => (
  <section className="overflow-hidden rounded-[20px] border border-border bg-white">
    <h2 className="flex items-center gap-2 border-b border-border px-5 py-4 text-[13px] font-extrabold text-navy">
      <span className="text-orange">{icon}</span>
      {title}
    </h2>
    {children}
  </section>
)

export const Detail = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-start justify-between gap-3 border-b border-bg px-5 py-3 last:border-b-0">
    <span className="shrink-0 text-[12.5px] text-muted">{label}</span>
    <strong className="break-words text-right text-[13px]">{value}</strong>
  </div>
)
