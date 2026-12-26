export function MappingPanel() {
  const rows = [
    { source: "cust_email", transform: "Normalize address", destination: "email" },
    { source: "item_code", transform: "Preserve identifier", destination: "sku" },
    { source: "inv_dt", transform: "Confirm date format", destination: "issue_date" },
    { source: "acct_ref", transform: "Resolve relationship", destination: "customer_ref" },
  ];

  return (
    <div className="overflow-hidden rounded-[14px] border border-white/10 bg-[#132233]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <p className="mono text-xs uppercase tracking-[0.12em] text-mint">Intelligent field mapping</p>
        <p className="mono text-xs text-white/60">Product example</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="text-white/60">
            <tr>
              <th className="px-4 py-3 font-medium">Source field</th>
              <th className="px-4 py-3 font-medium">Preparation</th>
              <th className="px-4 py-3 font-medium">Destination field</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.source} className="border-t border-white/10">
                <td className="mono px-4 py-3 text-mint">{row.source}</td>
                <td className="px-4 py-3 text-white/80">{row.transform}</td>
                <td className="mono px-4 py-3 text-white">{row.destination}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-white/10 px-4 py-3 text-xs text-white/60">
        Example field labels for illustration. These are not customer records.
      </p>
    </div>
  );
}
