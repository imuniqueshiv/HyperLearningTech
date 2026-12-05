export type DisciplineKind =
  | "physics"
  | "chemistry"
  | "math"
  | "mechanical"
  | "civil"
  | "microprocessor"
  | "dsa"
  | "ai_ml"
  | "dbms"
  | "network"
  | "os"
  | "electronics"
  | "security"
  | "framework";

const DISCIPLINE_RULES: ReadonlyArray<{
  kind: DisciplineKind;
  pattern: RegExp;
}> = [
  {
    kind: "ai_ml",
    pattern:
      /artificial intelligence|\b(ai|ml|nlp)\b|machine learning|deep learning|reinforcement learning|neural|computer vision|pattern recognition|robotics|robotic|cognitive|predictive|computational intelligence|natural language|image( and video)? processing|augmented and virtual reality/i,
  },
  {
    kind: "security",
    pattern:
      /cyber|cryptograph|cryptology|security|forensic|penetration|ethical hacking|biometric|malware|financial crime/i,
  },
  {
    kind: "dbms",
    pattern:
      /database|dbms|rdbms|data mining|warehousing|big data|information retrieval|information storage|data visualization|data and visual|data engineering|data analytics|data science|business intelligence/i,
  },
  {
    kind: "os",
    pattern: /operating system|os internals|\blinux\b/i,
  },
  {
    kind: "network",
    pattern:
      /network|wireless|mobile computing|cloud|microservice|iot|internet of things|web technology|web applications|semantic web|conversational|e-commerce|block\s*chain/i,
  },
  {
    kind: "dsa",
    pattern:
      /data structure|algorithm|\bada\b|theory of computation|automata|autometa|compiler|object oriented|oop|ooad|python|programming language|software (design|engineering|architecture)|agile|uml|matlab|android/i,
  },
  {
    kind: "microprocessor",
    pattern:
      /basic computer|fundamentals of computer|microprocessor|computer org|computer architecture|\baca\b|\bcoa\b|embedded|hardware/i,
  },
  {
    kind: "electronics",
    pattern:
      /electrical|electronics|digital (system|circuit)|communication|instrumentation|signal|control/i,
  },
  {
    kind: "mechanical",
    pattern:
      /mechanical|thermodynamic|thermal|fluid|machine|machining|manufacturing|turbomachinery|ic engine|internal combustion|mechatronics|refrigeration|automobile|tribology|vibration|heat and mass|power plant|finite element|fem\/cfd|engineering graphics|\bcad\b|\bcam\b|product design|materials technology|strength of material/i,
  },
  {
    kind: "civil",
    pattern:
      /civil|surveying|structural|concrete|\brcc\b|steel|geotechnical|foundation|bridge|highway|pavement|transportation|hydrology|water resource|water management|geology|remote sensing|construction|building|urban|marine|earthquake|retrofitting/i,
  },
  {
    kind: "chemistry",
    pattern: /chemistry|chemical|environmental|energy|bio\s*informatics|waste/i,
  },
  {
    kind: "physics",
    pattern: /physics|quantum/i,
  },
  {
    kind: "math",
    pattern:
      /math|calculus|algebra|discrete|probability|statistic|numerical|operations? research|operation research|game theory|optimization|simulation/i,
  },
];

export function resolveDisciplineKind(
  subjectName: string,
  subjectCode?: string
): DisciplineKind {
  const haystack = `${subjectCode ?? ""} ${subjectName}`;
  for (const rule of DISCIPLINE_RULES) {
    if (rule.pattern.test(haystack)) {
      return rule.kind;
    }
  }
  return "framework";
}

function DisciplineSvgGeometry({ kind }: { kind: DisciplineKind }) {
  switch (kind) {
    case "physics":
      return (
        <g>
          <ellipse
            cx="56"
            cy="42"
            rx="34"
            ry="13"
            transform="rotate(-24 56 42)"
            className="stroke-[var(--landing-border)] dark:stroke-[#3A3F4B]"
            strokeWidth="1.2"
          />
          <ellipse
            cx="56"
            cy="42"
            rx="34"
            ry="13"
            transform="rotate(24 56 42)"
            className="stroke-[#263B63]/70 dark:stroke-[#4B74C4]/75"
            strokeWidth="1.2"
          />
          <path
            d="M18 42 C30 22, 42 22, 56 42 C70 62, 82 62, 94 42"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.4"
          />
          <circle
            cx="56"
            cy="42"
            r="4.5"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
          <circle
            cx="26"
            cy="32"
            r="2.5"
            className="fill-[var(--landing-text-muted)]"
          />
        </g>
      );

    case "chemistry":
      return (
        <g>
          <polygon
            points="56,16 74,26.5 74,47.5 56,58 38,47.5 38,26.5"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.35"
          />
          <circle
            cx="56"
            cy="37"
            r="10"
            strokeDasharray="3 2.5"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.15"
          />
          <line
            x1="74"
            y1="26.5"
            x2="89"
            y2="18"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <line
            x1="38"
            y1="47.5"
            x2="23"
            y2="56"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <line
            x1="56"
            y1="58"
            x2="56"
            y2="71"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          {[
            [89, 18],
            [23, 56],
            [56, 71],
          ].map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3"
              className="fill-[var(--landing-surface)] stroke-[#263B63] dark:stroke-[#4B74C4]"
              strokeWidth="1.2"
            />
          ))}
        </g>
      );

    case "math":
      return (
        <g>
          <line
            x1="16"
            y1="42"
            x2="96"
            y2="42"
            className="stroke-[var(--landing-border)] dark:stroke-[#3A3F4B]"
            strokeWidth="1.1"
          />
          <line
            x1="56"
            y1="12"
            x2="56"
            y2="72"
            className="stroke-[var(--landing-border)] dark:stroke-[#3A3F4B]"
            strokeWidth="1.1"
          />
          <path
            d="M20 62 C34 62, 42 18, 56 18 C70 18, 78 62, 92 22"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.5"
          />
          <line
            x1="34"
            y1="30"
            x2="78"
            y2="14"
            strokeDasharray="3 2.5"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.1"
          />
          <circle
            cx="56"
            cy="18"
            r="3.5"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
          <circle
            cx="56"
            cy="42"
            r="2.5"
            className="fill-[var(--landing-text-muted)]"
          />
        </g>
      );

    case "mechanical":
      return (
        <g>
          <g transform="translate(44 43)">
            <circle
              r="19"
              className="stroke-[var(--landing-border)] dark:stroke-[#3E434E]"
              strokeWidth="1.3"
            />
            <circle
              r="13"
              strokeDasharray="3.5 2.5"
              className="stroke-[#263B63] dark:stroke-[#4B74C4]"
              strokeWidth="1.35"
            />
            <circle r="4.5" className="fill-[#263B63] dark:fill-[#4B74C4]" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-19"
                x2="0"
                y2="-23"
                transform={`rotate(${deg})`}
                className="stroke-[var(--landing-text-muted)]"
                strokeWidth="2"
              />
            ))}
          </g>
          <g transform="translate(77 38)">
            <circle
              r="12"
              className="stroke-[var(--landing-border)] dark:stroke-[#3E434E]"
              strokeWidth="1.2"
            />
            <circle
              r="4"
              className="fill-[var(--landing-surface)] stroke-[#263B63] dark:stroke-[#4B74C4]"
              strokeWidth="1.2"
            />
            {[22.5, 82.5, 142.5, 202.5, 262.5, 322.5].map((deg) => (
              <line
                key={deg}
                x1="0"
                y1="-12"
                x2="0"
                y2="-15"
                transform={`rotate(${deg})`}
                className="stroke-[var(--landing-text-muted)]"
                strokeWidth="1.75"
              />
            ))}
          </g>
        </g>
      );

    case "civil":
      return (
        <g>
          <line
            x1="16"
            y1="62"
            x2="96"
            y2="62"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.25"
          />
          <polyline
            points="22,62 40,26 72,26 90,62"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.4"
          />
          <path
            d="M22 62 H90 M40 26 V62 M56 26 V62 M72 26 V62 M40 62 L56 26 L72 62"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.1"
          />
          <line
            x1="56"
            y1="12"
            x2="56"
            y2="23"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.3"
          />
          <circle
            cx="56"
            cy="26"
            r="3.2"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
          <circle
            cx="40"
            cy="26"
            r="2.5"
            className="fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
            strokeWidth="1.1"
          />
          <circle
            cx="72"
            cy="26"
            r="2.5"
            className="fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
            strokeWidth="1.1"
          />
        </g>
      );

    case "microprocessor":
      return (
        <g>
          <rect
            x="36"
            y="22"
            width="40"
            height="40"
            rx="5"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.25"
          />
          <rect
            x="45"
            y="31"
            width="22"
            height="22"
            rx="3"
            className="fill-[#263B63]/10 stroke-[#263B63] dark:fill-[#12284A] dark:stroke-[#4B74C4]"
            strokeWidth="1.25"
          />
          <path
            d="M20 32 H36 M20 42 H36 M20 52 H36 M76 32 H92 M76 42 H92 M76 52 H92 M46 12 V22 M56 12 V22 M66 12 V22 M46 62 V72 M56 62 V72 M66 62 V72"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.15"
          />
          <circle
            cx="56"
            cy="42"
            r="3"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
        </g>
      );

    case "dsa":
      return (
        <g>
          <path
            d="M56 19 L34 42 M56 19 L78 42 M34 42 L22 63 M34 42 L46 63 M78 42 L68 63 M78 42 L90 63"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <path
            d="M56 19 L34 42 L46 63"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.45"
          />
          {[
            [56, 19, true],
            [34, 42, true],
            [78, 42, false],
            [22, 63, false],
            [46, 63, true],
            [68, 63, false],
            [90, 63, false],
          ].map(([cx, cy, active], i) => (
            <circle
              key={i}
              cx={cx as number}
              cy={cy as number}
              r={active ? 4.5 : 3.8}
              className={
                active
                  ? "fill-[#263B63] stroke-[#263B63] dark:fill-[#12284A] dark:stroke-[#4B74C4]"
                  : "fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
              }
              strokeWidth="1.25"
            />
          ))}
        </g>
      );

    case "ai_ml":
      return (
        <g>
          {[24, 42, 60].map((y0) =>
            [18, 34, 50, 66].map((y1) => (
              <line
                key={`a-${y0}-${y1}`}
                x1="26"
                y1={y0}
                x2="56"
                y2={y1}
                className="stroke-[var(--landing-border)] dark:stroke-[#323741]"
                strokeWidth="0.95"
              />
            ))
          )}
          {[18, 34, 50, 66].map((y1) =>
            [30, 54].map((y2) => (
              <line
                key={`b-${y1}-${y2}`}
                x1="56"
                y1={y1}
                x2="86"
                y2={y2}
                className="stroke-[var(--landing-border)] dark:stroke-[#323741]"
                strokeWidth="0.95"
              />
            ))
          )}
          <polyline
            points="26,42 56,34 86,30"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.45"
          />
          {[24, 42, 60].map((y, i) => (
            <circle
              key={i}
              cx="26"
              cy={y}
              r="3.2"
              className={
                i === 1
                  ? "fill-[#263B63]/20 stroke-[#263B63] dark:fill-[#12284A] dark:stroke-[#4B74C4]"
                  : "fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
              }
              strokeWidth="1.2"
            />
          ))}
          {[18, 34, 50, 66].map((y, i) => (
            <circle
              key={i}
              cx="56"
              cy={y}
              r="3.2"
              className={
                i === 1
                  ? "fill-[#263B63]/20 stroke-[#263B63] dark:fill-[#12284A] dark:stroke-[#4B74C4]"
                  : "fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
              }
              strokeWidth="1.2"
            />
          ))}
          {[30, 54].map((y, i) => (
            <circle
              key={i}
              cx="86"
              cy={y}
              r={i === 0 ? 4 : 3.2}
              className={
                i === 0
                  ? "fill-[#263B63] dark:fill-[#4B74C4]"
                  : "fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
              }
              strokeWidth="1.2"
            />
          ))}
        </g>
      );

    case "dbms":
      return (
        <g>
          <rect
            x="20"
            y="18"
            width="28"
            height="22"
            rx="3.5"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <line
            x1="20"
            y1="26"
            x2="48"
            y2="26"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1"
          />
          <rect
            x="64"
            y="18"
            width="28"
            height="22"
            rx="3.5"
            className="fill-[var(--landing-surface-elevated)] stroke-[#263B63]/75 dark:stroke-[#4B74C4]"
            strokeWidth="1.25"
          />
          <line
            x1="64"
            y1="26"
            x2="92"
            y2="26"
            className="stroke-[#263B63]/50 dark:stroke-[#4B74C4]/60"
            strokeWidth="1"
          />
          <rect
            x="42"
            y="48"
            width="28"
            height="20"
            rx="3.5"
            className="fill-[var(--landing-surface)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <path
            d="M48 31 H64 M78 40 V58 H70 M34 40 V58 H42"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.25"
          />
          <circle
            cx="64"
            cy="31"
            r="2.2"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
        </g>
      );

    case "network":
      return (
        <g>
          <path
            d="M26 26 L56 18 L86 30 L76 62 L32 58 Z M26 26 L76 62 M56 18 L32 58 M86 30 L32 58"
            className="stroke-[var(--landing-border)] dark:stroke-[#393E4A]"
            strokeWidth="1.1"
          />
          <line
            x1="26"
            y1="26"
            x2="86"
            y2="30"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.4"
          />
          {[
            [26, 26, true],
            [56, 18, false],
            [86, 30, true],
            [76, 62, false],
            [32, 58, false],
          ].map(([cx, cy, active], i) => (
            <circle
              key={i}
              cx={cx as number}
              cy={cy as number}
              r={active ? 4.2 : 3.4}
              className={
                active
                  ? "fill-[#263B63] dark:fill-[#4B74C4]"
                  : "fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
              }
              strokeWidth="1.2"
            />
          ))}
        </g>
      );

    case "os":
      return (
        <g>
          <rect
            x="20"
            y="18"
            width="72"
            height="11"
            rx="3"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.1"
          />
          <rect
            x="24"
            y="21"
            width="26"
            height="5"
            rx="1.5"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
          <rect
            x="20"
            y="36"
            width="72"
            height="11"
            rx="3"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.1"
          />
          <rect
            x="38"
            y="39"
            width="32"
            height="5"
            rx="1.5"
            className="fill-[#263B63]/55 dark:fill-[#4B74C4]/70"
          />
          <rect
            x="20"
            y="54"
            width="72"
            height="11"
            rx="3"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.1"
          />
          <rect
            x="54"
            y="57"
            width="22"
            height="5"
            rx="1.5"
            className="fill-[var(--landing-text-muted)]/60"
          />
        </g>
      );

    case "electronics":
      return (
        <g>
          <path
            d="M16 42 H32 L37 33 L43 51 L49 33 L55 51 L60 42 H76"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.35"
          />
          <line
            x1="76"
            y1="28"
            x2="76"
            y2="56"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.4"
          />
          <line
            x1="82"
            y1="28"
            x2="82"
            y2="56"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.4"
          />
          <line
            x1="82"
            y1="42"
            x2="96"
            y2="42"
            className="stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <circle
            cx="22"
            cy="42"
            r="2.8"
            className="fill-[var(--landing-surface)] stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.2"
          />
          <circle
            cx="92"
            cy="42"
            r="2.8"
            className="fill-[var(--landing-surface)] stroke-[var(--landing-text-muted)]"
            strokeWidth="1.2"
          />
        </g>
      );

    case "security":
      return (
        <g>
          <path
            d="M56 14 L78 23 V41 C78 55 68 64 56 70 C44 64 34 55 34 41 V23 Z"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.25"
          />
          <path
            d="M56 22 L70 28 V40 C70 49 64 55 56 60 C48 55 42 49 42 40 V28 Z"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.3"
          />
          <circle
            cx="56"
            cy="40"
            r="4"
            className="fill-[#263B63] dark:fill-[#4B74C4]"
          />
          <line
            x1="56"
            y1="44"
            x2="56"
            y2="50"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.4"
          />
        </g>
      );

    default:
      return (
        <g>
          <rect
            x="22"
            y="18"
            width="28"
            height="20"
            rx="4"
            className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <rect
            x="62"
            y="18"
            width="28"
            height="20"
            rx="4"
            className="fill-[var(--landing-surface-elevated)] stroke-[#263B63]/70 dark:stroke-[#4B74C4]"
            strokeWidth="1.2"
          />
          <rect
            x="22"
            y="46"
            width="68"
            height="20"
            rx="4"
            className="fill-[var(--landing-surface)] stroke-[var(--landing-border)] dark:stroke-[#3F4552]"
            strokeWidth="1.2"
          />
          <line
            x1="50"
            y1="28"
            x2="62"
            y2="28"
            className="stroke-[#263B63] dark:stroke-[#4B74C4]"
            strokeWidth="1.3"
          />
          <line
            x1="32"
            y1="56"
            x2="66"
            y2="56"
            className="stroke-[var(--landing-text-muted)]"
            strokeWidth="1.2"
          />
        </g>
      );
  }
}

export function SubjectIllustration({
  kind,
  id,
  className = "",
}: {
  kind: DisciplineKind;
  id: string;
  className?: string;
}) {
  const safePatternId = `subgrid-${id.replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg
      viewBox="0 0 112 84"
      aria-hidden="true"
      fill="none"
      className={`block h-auto w-full select-none transition-transform duration-200 motion-safe:group-hover:scale-[1.03] ${className}`}
    >
      <defs>
        <pattern
          id={safePatternId}
          width="14"
          height="14"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 14 0 L 0 0 0 14"
            fill="none"
            className="stroke-[var(--landing-border-subtle)]"
            strokeWidth="0.7"
          />
        </pattern>
      </defs>
      <rect width="112" height="84" rx="8" fill={`url(#${safePatternId})`} />
      <DisciplineSvgGeometry kind={kind} />
    </svg>
  );
}

/**
 * Editorial SVG document graphic representing an examination sheet
 * (clearly illustrative, not a PDF preview thumbnail).
 */
export function DocumentSheetIllustration({
  subjectCode,
}: {
  subjectCode: string;
}) {
  const normalizedCode = subjectCode.trim().toUpperCase();
  const codeFontSize = normalizedCode.length > 7 ? 5.8 : 6.8;

  return (
    <svg
      viewBox="0 0 56 68"
      aria-hidden="true"
      fill="none"
      className="h-[64px] w-[52px] shrink-0 select-none"
    >
      <path
        d="M4 5C4 3.34 5.34 2 7 2H37L52 17V63C52 64.66 50.66 66 49 66H7C5.34 66 4 64.66 4 63V5Z"
        className="fill-[var(--landing-surface-elevated)] stroke-[var(--landing-border)] dark:stroke-[#383E48]"
        strokeWidth="1.25"
      />
      <path
        d="M37 2V14C37 15.66 38.34 17 40 17H52"
        className="stroke-[var(--landing-border)] dark:stroke-[#383E48]"
        strokeWidth="1.25"
      />
      <text
        x="10"
        y="19"
        className="fill-[var(--landing-text-primary)] font-[family-name:var(--font-geist-sans),ui-sans-serif,system-ui,sans-serif]"
        fontSize="8.5"
        fontWeight="600"
        letterSpacing="0.04em"
      >
        RGPV
      </text>
      <text
        x="10"
        y="29"
        className="fill-[#263B63] dark:fill-[#6E94DF] font-[family-name:var(--font-geist-mono),monospace]"
        fontSize={codeFontSize}
        fontWeight="600"
        letterSpacing="0.02em"
      >
        {normalizedCode}
      </text>
      <line
        x1="10"
        y1="38"
        x2="42"
        y2="38"
        className="stroke-[var(--landing-text-muted)]/60"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="44"
        x2="45"
        y2="44"
        className="stroke-[var(--landing-text-muted)]/50"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="50"
        x2="40"
        y2="50"
        className="stroke-[var(--landing-text-muted)]/45"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <line
        x1="10"
        y1="56"
        x2="32"
        y2="56"
        className="stroke-[var(--landing-text-muted)]/40"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  );
}
