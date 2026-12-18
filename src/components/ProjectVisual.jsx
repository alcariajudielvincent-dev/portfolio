export default function ProjectVisual({ type = 'terminal', compact = false }) {
  const heightClass = compact ? 'h-44 sm:h-48' : 'h-48 sm:h-56';

  if (type === 'telemetry') {
    return (
      <div
        aria-hidden="true"
        className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#090a0e]`}
      >
        <div className="absolute inset-0 bg-dot-matrix opacity-55" />
        <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

        {/* Schematic Trace Waterfall */}
        <div className="relative flex h-full flex-col justify-between p-5 font-mono text-[10px] text-zinc-500">
          <div className="flex items-center justify-between border-b border-white/[0.06] pb-2.5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              <span className="text-zinc-300">trace://gateway-edge</span>
            </div>
            <span className="text-cyan-400/90">p99 · 14.2ms</span>
          </div>

          <div className="my-auto space-y-2.5 py-2">
            {[
              { label: 'api.ingress', left: '0%', width: '88%', active: true },
              { label: 'auth.verify', left: '8%', width: '26%', active: false },
              { label: 'query.shard', left: '30%', width: '44%', active: true },
              { label: 'cache.merge', left: '66%', width: '20%', active: false },
            ].map((bar) => (
              <div key={bar.label} className="grid grid-cols-[74px_1fr] items-center gap-3">
                <span className="truncate text-[10px] text-zinc-500">{bar.label}</span>
                <div className="relative h-2.5 rounded-sm bg-white/[0.04]">
                  <div
                    style={{ left: bar.left, width: bar.width }}
                    className={`absolute top-0 bottom-0 rounded-sm ${
                      bar.active
                        ? 'border border-cyan-400/40 bg-cyan-400/20'
                        : 'border border-white/10 bg-zinc-700/45'
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-[10px] text-zinc-600">
            <span>0ms</span>
            <span>5ms</span>
            <span>10ms</span>
            <span>15ms</span>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'canvas') {
    return (
      <div
        aria-hidden="true"
        className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#090a0e]`}
      >
        <div className="absolute inset-0 bg-arch-grid opacity-80" />
        <div className="absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl" />

        {/* Schematic Node Graph */}
        <svg
          viewBox="0 0 420 190"
          className="relative h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connection Paths */}
          <path
            d="M118 68 C156 68, 156 96, 186 96"
            stroke="rgba(34,211,238,0.45)"
            strokeWidth="1.5"
            strokeDasharray="3 3"
          />
          <path
            d="M118 128 C156 128, 156 96, 186 96"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.25"
          />
          <path
            d="M276 96 C306 96, 306 66, 326 66"
            stroke="rgba(34,211,238,0.5)"
            strokeWidth="1.5"
          />
          <path
            d="M276 96 C306 96, 306 128, 326 128"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.25"
          />

          {/* Left Nodes */}
          <rect
            x="30"
            y="48"
            width="88"
            height="38"
            rx="6"
            fill="#0e1016"
            stroke="rgba(255,255,255,0.14)"
          />
          <text x="44" y="71" fill="#d4d4d8" fontSize="10" fontFamily="JetBrains Mono, monospace">
            CRDT Store
          </text>

          <rect
            x="30"
            y="108"
            width="88"
            height="38"
            rx="6"
            fill="#0e1016"
            stroke="rgba(255,255,255,0.12)"
          />
          <text x="45" y="131" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Edge Sync
          </text>

          {/* Center Highlighted Node */}
          <rect
            x="186"
            y="74"
            width="90"
            height="44"
            rx="7"
            fill="#0c151b"
            stroke="rgba(34,211,238,0.6)"
          />
          <circle cx="198" cy="96" r="3" fill="#22d3ee" />
          <text x="208" y="100" fill="#ecfeff" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Layout Engine
          </text>

          {/* Right Nodes */}
          <rect
            x="326"
            y="48"
            width="66"
            height="36"
            rx="6"
            fill="#0e1016"
            stroke="rgba(34,211,238,0.3)"
          />
          <text x="342" y="70" fill="#67e8f9" fontSize="10" fontFamily="JetBrains Mono, monospace">
            SVG
          </text>

          <rect
            x="326"
            y="110"
            width="66"
            height="36"
            rx="6"
            fill="#0e1016"
            stroke="rgba(255,255,255,0.12)"
          />
          <text x="341" y="132" fill="#a1a1aa" fontSize="10" fontFamily="JetBrains Mono, monospace">
            IaC
          </text>
        </svg>
      </div>
    );
  }

  /* Default minimalist terminal preview for any future added projects */
  return (
    <div
      aria-hidden="true"
      className={`relative ${heightClass} w-full overflow-hidden border-b border-white/[0.07] bg-[#090a0e] p-5 font-mono text-xs text-zinc-400`}
    >
      <div className="absolute inset-0 bg-dot-matrix opacity-45" />
      <div className="relative flex h-full flex-col justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-cyan-400/70" />
        </div>
        <div className="space-y-1.5 text-[11px]">
          <p className="text-zinc-500">$ build --target production</p>
          <p className="text-cyan-400/90">✓ modules compiled in 420ms</p>
          <p className="text-zinc-300">→ ready for deployment</p>
        </div>
      </div>
    </div>
  );
}
