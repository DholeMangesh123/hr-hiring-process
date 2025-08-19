type Props = { label: string; value: string; helper?: string }
export function KPICard({label, value, helper}: Props){
  return (
    <div className="rounded-xl2 border border-ink-200 p-5 shadow-soft">
      <div className="text-ink-600 text-sm">{label}</div>
      <div className="text-3xl font-semibold mt-1">{value}</div>
      {helper ? <div className="text-ink-500 text-sm mt-1">{helper}</div> : null}
    </div>
  )
}
