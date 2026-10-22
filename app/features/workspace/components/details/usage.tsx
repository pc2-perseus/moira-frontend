export default function Usage() {
  const resources = [
    ['CPU normal', '20%', '17.5 million', '7.5 million'],
    ['CPU large', '17.5%', '3.72 million', '3.6 million'],
    ['GB200 GPU', '40%', '42 thousand', '40 thousand'],
    ['H200 GPU', '23%', '3.5 thousand', '0.03 thousand'],
  ]

  return (
    <section className="min-w-0 space-y-4">
      <h2 className="text-sm font-semibold">Resource usage</h2>
      <div className="bg-card text-card-foreground overflow-hidden rounded-xl border">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b px-5 py-4">
          <h3 className="text-sm font-semibold">Paderborn</h3>
          <p className="text-muted-foreground text-xs">
            Current period: 01.12.2026–30.11.2027
          </p>
          <p className="text-muted-foreground text-xs">CID: 21-13-1234567</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[38rem] text-left text-sm">
            <thead className="bg-muted/50 text-muted-foreground border-b text-xs">
              <tr>
                <th className="px-5 py-3 font-medium">Resource</th>
                <th className="px-5 py-3 text-right font-medium">
                  Allocated (%)
                </th>
                <th className="px-5 py-3 text-right font-medium">
                  Allocated (absolute)
                </th>
                <th className="px-5 py-3 text-right font-medium">Usage</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {resources.map(([name, percent, allocation, usage]) => (
                <tr key={name}>
                  <td className="px-5 py-3 font-medium">{name}</td>
                  <td className="px-5 py-3 text-right tabular-nums">
                    {percent}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">
                    {allocation}
                  </td>
                  <td className="px-5 py-3 text-right tabular-nums">{usage}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
