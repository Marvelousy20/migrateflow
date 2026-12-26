export function FlowDiagram() {
  return (
    <div className="relative overflow-hidden rounded-[14px] border border-line bg-white p-4 shadow-[0_20px_50px_rgba(16,29,45,0.06)] md:p-6">
      <div className="tech-grid absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="relative">
        <div className="mb-4 flex items-center justify-between gap-3">
          <p className="kicker">Source to destination</p>
          <p className="mono text-[11px] text-steel">Migration workflow</p>
        </div>
        <svg viewBox="0 0 560 340" className="h-auto w-full" role="img" aria-labelledby="flow-title flow-desc">
          <title id="flow-title">AI-powered migration workflow</title>
          <desc id="flow-desc">
            Source records pass through AI mapping, validation and transfer stages into a destination system.
          </desc>
          <rect x="12" y="36" width="118" height="268" rx="12" fill="#F5F6F2" stroke="#DCE2E7" />
          <text x="26" y="62" fill="#607084" fontSize="11" fontFamily="ui-monospace, monospace">
            SOURCE
          </text>
          {["customers", "products", "orders", "invoices"].map((label, index) => (
            <g key={label}>
              <rect x="26" y={80 + index * 50} width="90" height="36" rx="8" fill="#FFFFFF" stroke="#DCE2E7" />
              <text x="36" y={102 + index * 50} fill="#101D2D" fontSize="12">
                {label}
              </text>
            </g>
          ))}

          <path className="flow-path" d="M130 170 H148" stroke="#2549E8" strokeWidth="1.6" fill="none" />

          {[
            { x: 148, label: "Map" },
            { x: 236, label: "Validate" },
            { x: 324, label: "Transfer" },
          ].map((stage, index) => (
            <g key={stage.label}>
              <rect
                x={stage.x}
                y="132"
                width="76"
                height="76"
                rx="12"
                fill={index === 1 ? "#101D2D" : "#2549E8"}
              />
              <text
                x={stage.x + 38}
                y="176"
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="13"
                fontFamily="ui-sans-serif, system-ui"
              >
                {stage.label}
              </text>
              {index < 2 ? (
                <path
                  className="flow-path"
                  d={`M${stage.x + 76} 170 H${stage.x + 88}`}
                  stroke="#2549E8"
                  strokeWidth="1.6"
                  fill="none"
                />
              ) : null}
            </g>
          ))}

          <path className="flow-path" d="M400 170 H418" stroke="#2549E8" strokeWidth="1.6" fill="none" />

          <rect x="418" y="36" width="130" height="268" rx="12" fill="#101D2D" />
          <text x="434" y="62" fill="#BDEEDB" fontSize="11" fontFamily="ui-monospace, monospace">
            DESTINATION
          </text>
          {["account", "catalog", "order", "ledger"].map((label, index) => (
            <g key={label}>
              <rect x="434" y={80 + index * 50} width="98" height="36" rx="8" fill="#1A2B40" />
              <text x="446" y={102 + index * 50} fill="#F5F6F2" fontSize="12">
                {label}
              </text>
            </g>
          ))}
        </svg>
        <p className="mt-3 text-sm text-steel">
          Illustrative record types for the migration path. They are not live customer data or a completed transfer.
        </p>
      </div>
    </div>
  );
}
