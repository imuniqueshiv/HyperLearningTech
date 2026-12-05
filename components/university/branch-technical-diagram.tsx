export type DiagramKind =
  | "neural"
  | "systems"
  | "mechanical"
  | "civil"
  | "foundation"
  | "circuit";

interface BranchTechnicalDiagramProps {
  branchId: string;
}

const branchDiagramKind: Record<string, DiagramKind> = {
  common: "foundation",
  aiml: "neural",
  aids: "neural",
  cse: "systems",
  csit: "systems",
  csbs: "systems",
  cscy: "systems",
  me: "mechanical",
  civil: "civil",
  ec: "circuit",
  ee: "circuit",
  eee: "circuit",
  ei: "circuit",
  ex: "circuit",
};

const diagramMeta: Record<DiagramKind, { code: string; caption: string }> = {
  neural: { code: "NN-ARCH // L0–L2", caption: "Computational Layers" },
  systems: { code: "SYS-DAG // 04", caption: "Systems Topology" },
  mechanical: { code: "CAD-ISO // M16", caption: "Precision Assembly" },
  civil: { code: "STR-TRUSS // K4", caption: "Load Framework" },
  foundation: { code: "GEO-REF // 01", caption: "Core Geometry" },
  circuit: { code: "PCB-BUS // 08", caption: "Signal Architecture" },
};

function NeuralSvg() {
  const col0 = [48, 95, 142];
  const col1 = [36, 75, 115, 154];
  const col2 = [68, 122];

  return (
    <g>
      {col0.map((y0) =>
        col1.map((y1) => (
          <line
            key={`n01-${y0}-${y1}`}
            x1="84"
            y1={y0}
            x2="180"
            y2={y1}
            className="stroke-[var(--landing-border)]"
            strokeWidth="1"
          />
        ))
      )}
      {col1.map((y1) =>
        col2.map((y2) => (
          <line
            key={`n12-${y1}-${y2}`}
            x1="180"
            y1={y1}
            x2="276"
            y2={y2}
            className="stroke-[var(--landing-border)]"
            strokeWidth="1"
          />
        ))
      )}

      {/* Restrained midnight-blue active forward pass */}
      <polyline
        points="84,95 180,75 276,68"
        fill="none"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.5"
      />
      <line
        x1="180"
        y1="115"
        x2="276"
        y2="122"
        className="stroke-[#263B63]/65 dark:stroke-[#4B74C4]/70"
        strokeWidth="1.25"
        strokeDasharray="3 3"
      />

      {col0.map((y, idx) => (
        <circle
          key={`c0-${y}`}
          cx="84"
          cy={y}
          r={idx === 1 ? 6 : 5}
          className={
            idx === 1
              ? "fill-[#263B63]/15 stroke-[#263B63] dark:fill-[#101D3A] dark:stroke-[#4B74C4]"
              : "fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
          }
          strokeWidth="1.4"
        />
      ))}
      {col1.map((y, idx) => (
        <circle
          key={`c1-${y}`}
          cx="180"
          cy={y}
          r={idx === 1 ? 6.5 : 5}
          className={
            idx === 1
              ? "fill-[#263B63]/15 stroke-[#263B63] dark:fill-[#101D3A] dark:stroke-[#4B74C4]"
              : "fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
          }
          strokeWidth="1.4"
        />
      ))}
      {col2.map((y, idx) => (
        <circle
          key={`c2-${y}`}
          cx="276"
          cy={y}
          r={idx === 0 ? 7 : 5.5}
          className={
            idx === 0
              ? "fill-[#263B63] stroke-[#263B63] dark:fill-[#4B74C4] dark:stroke-[#789BE0]"
              : "fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
          }
          strokeWidth="1.4"
        />
      ))}
    </g>
  );
}

function SystemsSvg() {
  return (
    <g>
      {/* Orthogonal bus traces */}
      <path
        d="M90 62 H180 V95 H270 M90 128 H142 V95 M180 95 V142 H242"
        fill="none"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.2"
      />
      <path
        d="M90 62 H180 V95 H270"
        fill="none"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.5"
      />

      {/* Nodes */}
      <rect
        x="52"
        y="46"
        width="52"
        height="32"
        rx="6"
        className="fill-[var(--landing-surface-elevated)] stroke-[#263B63]/55 dark:stroke-[#4B74C4]/60"
        strokeWidth="1.3"
      />
      <rect
        x="52"
        y="112"
        width="52"
        height="32"
        rx="6"
        className="fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
        strokeWidth="1.3"
      />
      <rect
        x="154"
        y="79"
        width="52"
        height="32"
        rx="6"
        className="fill-[#263B63]/10 stroke-[#263B63] dark:fill-[#101D3A] dark:stroke-[#4B74C4]"
        strokeWidth="1.4"
      />
      <rect
        x="252"
        y="79"
        width="56"
        height="32"
        rx="6"
        className="fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
        strokeWidth="1.3"
      />
      <rect
        x="216"
        y="128"
        width="52"
        height="28"
        rx="6"
        className="fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
        strokeWidth="1.2"
      />

      {/* Inner terminal glyph bars */}
      <line
        x1="64"
        y1="62"
        x2="92"
        y2="62"
        className="stroke-[var(--landing-text-muted)]"
        strokeWidth="1.5"
      />
      <line
        x1="64"
        y1="128"
        x2="88"
        y2="128"
        className="stroke-[var(--landing-text-muted)]"
        strokeWidth="1.5"
      />
      <line
        x1="166"
        y1="95"
        x2="194"
        y2="95"
        className="stroke-[#263B63] dark:stroke-[#9BB7EC]"
        strokeWidth="1.6"
      />
      <line
        x1="264"
        y1="95"
        x2="296"
        y2="95"
        className="stroke-[var(--landing-text-muted)]"
        strokeWidth="1.5"
      />
    </g>
  );
}

function MechanicalSvg() {
  const teeth = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <g>
      {/* Center crosshairs */}
      <line
        x1="78"
        y1="96"
        x2="286"
        y2="96"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line
        x1="146"
        y1="30"
        x2="146"
        y2="160"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1"
        strokeDasharray="4 4"
      />
      <line
        x1="234"
        y1="42"
        x2="234"
        y2="148"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {/* Primary Gear Assembly */}
      <g transform="translate(146 96)">
        <circle
          r="44"
          fill="none"
          className="stroke-[var(--landing-border)]"
          strokeWidth="1.3"
        />
        <circle
          r="34"
          fill="none"
          className="stroke-[#263B63] dark:stroke-[#4B74C4]"
          strokeWidth="1.5"
          strokeDasharray="5 3"
        />
        <circle
          r="15"
          className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)]"
          strokeWidth="1.4"
        />
        <circle r="5" className="fill-[#263B63] dark:fill-[#4B74C4]" />
        {teeth.map((deg) => (
          <line
            key={`g1-${deg}`}
            x1="0"
            y1="-44"
            x2="0"
            y2="-50"
            transform={`rotate(${deg})`}
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="2.5"
          />
        ))}
      </g>

      {/* Secondary Pinion */}
      <g transform="translate(234 96)">
        <circle
          r="29"
          fill="none"
          className="stroke-[var(--landing-border)]"
          strokeWidth="1.3"
        />
        <circle
          r="20"
          fill="none"
          className="stroke-[var(--landing-text-muted)]/60"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <circle
          r="9"
          className="fill-[var(--landing-surface-elevated)] stroke-[#263B63] dark:stroke-[#4B74C4]"
          strokeWidth="1.3"
        />
        {Array.from({ length: 8 }, (_, i) => i * 45).map((deg) => (
          <line
            key={`g2-${deg}`}
            x1="0"
            y1="-29"
            x2="0"
            y2="-34"
            transform={`rotate(${deg + 22.5})`}
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="2.2"
          />
        ))}
      </g>
    </g>
  );
}

function CivilSvg() {
  return (
    <g>
      {/* Foundation Datum Line */}
      <line
        x1="48"
        y1="140"
        x2="312"
        y2="140"
        className="stroke-[var(--landing-text-muted)]"
        strokeWidth="1.4"
      />

      {/* Truss Members */}
      <polyline
        points="66,140 120,62 240,62 294,140"
        fill="none"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.6"
      />
      <line
        x1="66"
        y1="140"
        x2="294"
        y2="140"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.4"
      />
      <path
        d="M120 62 V140 M180 62 V140 M240 62 V140 M120 140 L180 62 L240 140"
        fill="none"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.2"
      />

      {/* Load Vector Arrows */}
      <line
        x1="180"
        y1="34"
        x2="180"
        y2="56"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.5"
      />
      <polyline
        points="175,51 180,57 185,51"
        fill="none"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.4"
      />

      {/* Gusset Nodes */}
      {[
        [66, 140],
        [120, 140],
        [180, 140],
        [240, 140],
        [294, 140],
        [120, 62],
        [180, 62],
        [240, 62],
      ].map(([cx, cy], idx) => (
        <circle
          key={`truss-${idx}`}
          cx={cx}
          cy={cy}
          r={idx === 6 ? 5.5 : 4}
          className={
            idx === 6
              ? "fill-[#263B63] stroke-[#263B63] dark:fill-[#4B74C4] dark:stroke-[#789BE0]"
              : "fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
          }
          strokeWidth="1.3"
        />
      ))}
    </g>
  );
}

function FoundationSvg() {
  return (
    <g>
      {/* Coordinate Axes */}
      <line
        x1="56"
        y1="96"
        x2="304"
        y2="96"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.1"
      />
      <line
        x1="180"
        y1="28"
        x2="180"
        y2="162"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.1"
      />

      {/* Geometric & Harmonic Curves */}
      <circle
        cx="132"
        cy="96"
        r="44"
        fill="none"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.2"
      />
      <polygon
        points="132,52 170,118 94,118"
        fill="none"
        className="stroke-[#263B63]/75 dark:stroke-[#4B74C4]/80"
        strokeWidth="1.35"
      />
      <path
        d="M180 96 C202 48, 224 48, 244 96 C264 144, 286 144, 304 96"
        fill="none"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.6"
      />
      <circle
        cx="132"
        cy="96"
        r="4"
        className="fill-[#263B63] dark:fill-[#4B74C4]"
      />
      <circle
        cx="244"
        cy="96"
        r="4"
        className="fill-[var(--landing-surface)] stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.5"
      />
    </g>
  );
}

function CircuitSvg() {
  return (
    <g>
      <rect
        x="140"
        y="60"
        width="80"
        height="70"
        rx="8"
        className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)]"
        strokeWidth="1.4"
      />
      <rect
        x="158"
        y="78"
        width="44"
        height="34"
        rx="4"
        className="fill-[#263B63]/10 stroke-[#263B63] dark:fill-[#101D3A] dark:stroke-[#4B74C4]"
        strokeWidth="1.4"
      />
      <path
        d="M72 76 H140 M60 95 H140 M72 114 H140 M220 76 H288 M220 95 H300 M220 114 H288"
        fill="none"
        className="stroke-[var(--landing-border)]"
        strokeWidth="1.3"
      />
      <path
        d="M60 95 H140 M220 95 H300"
        fill="none"
        className="stroke-[#263B63] dark:stroke-[#4B74C4]"
        strokeWidth="1.5"
      />
      {[
        [72, 76],
        [60, 95],
        [72, 114],
        [288, 76],
        [300, 95],
        [288, 114],
      ].map(([cx, cy], idx) => (
        <circle
          key={`pin-${idx}`}
          cx={cx}
          cy={cy}
          r="3.5"
          className={
            idx === 1 || idx === 4
              ? "fill-[#263B63] dark:fill-[#4B74C4]"
              : "fill-[var(--landing-surface)] stroke-[var(--landing-border)]"
          }
          strokeWidth="1.3"
        />
      ))}
    </g>
  );
}

export function BranchTechnicalDiagram({
  branchId,
}: BranchTechnicalDiagramProps) {
  const kind = branchDiagramKind[branchId] ?? "systems";
  const meta = diagramMeta[kind];

  return (
    <div
      aria-hidden="true"
      className="hidden w-full max-w-[390px] select-none lg:flex lg:flex-col lg:items-end"
    >
      <div className="relative w-full [mask-image:radial-gradient(ellipse_at_center,black_62%,transparent_98%)]">
        <svg viewBox="0 0 360 190" className="block h-auto w-full" fill="none">
          <defs>
            <pattern
              id={`grid-${branchId}`}
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                className="stroke-[var(--landing-border-subtle)]"
                strokeWidth="0.85"
              />
            </pattern>
          </defs>
          <rect width="360" height="190" fill={`url(#grid-${branchId})`} />

          {/* Architectural registration ticks */}
          <path
            d="M18 26 V18 H26 M334 18 H342 V26 M18 164 V172 H26 M334 172 H342 V164"
            className="stroke-[var(--landing-border)]"
            strokeWidth="1"
          />

          {kind === "neural" && <NeuralSvg />}
          {kind === "systems" && <SystemsSvg />}
          {kind === "mechanical" && <MechanicalSvg />}
          {kind === "civil" && <CivilSvg />}
          {kind === "foundation" && <FoundationSvg />}
          {kind === "circuit" && <CircuitSvg />}
        </svg>
      </div>
      <div className="mt-1 flex items-center gap-2 pr-3 font-[family-name:var(--font-geist-mono),monospace] text-[10px] tracking-[0.06em] text-[var(--landing-text-muted)]">
        <span>{meta.code}</span>
        <span aria-hidden="true">·</span>
        <span>{meta.caption}</span>
      </div>
    </div>
  );
}
