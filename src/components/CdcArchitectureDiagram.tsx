export function CdcArchitectureDiagram() {
  return (
    <div
      className="w-full h-full bg-[#F1F5F9] flex items-center justify-center p-6 select-none"
      role="img"
      aria-label="Diagrama de flujo CDC desde PostgreSQL WAL hacia Debezium, Kafka Schema Registry y Apache Iceberg"
    >
      <svg
        viewBox="0 0 560 280"
        className="w-full h-full max-h-[240px]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle grid dots */}
        <defs>
          <pattern id="arch-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill="#CBD5E1" />
          </pattern>
        </defs>
        <rect width="560" height="280" rx="12" fill="#F8FAFC" stroke="#E2E8F0" />
        <rect width="560" height="280" rx="12" fill="url(#arch-grid)" opacity="0.65" />

        {/* Connection paths */}
        <path
          d="M138 140 H188"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <polygon points="186,135 196,140 186,145" fill="#2563EB" />

        <path
          d="M308 140 H358"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <polygon points="356,135 366,140 356,145" fill="#2563EB" />

        {/* Secondary branch down to Schema Registry */}
        <path
          d="M253 182 V214"
          stroke="#64748B"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Node 1: PostgreSQL WAL */}
        <g transform="translate(26, 94)">
          <rect
            width="112"
            height="92"
            rx="10"
            fill="#FFFFFF"
            stroke="#CBD5E1"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="30"
            fill="#64748B"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            FUENTE
          </text>
          <text
            x="16"
            y="52"
            fill="#0F172A"
            fontSize="13"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            PostgreSQL
          </text>
          <text
            x="16"
            y="72"
            fill="#475569"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            WAL Stream
          </text>
        </g>

        {/* Node 2: Debezium + Kafka */}
        <g transform="translate(196, 94)">
          <rect
            width="112"
            height="92"
            rx="10"
            fill="#0F172A"
            stroke="#0F172A"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="30"
            fill="#94A3B8"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            CAPTURA CDC
          </text>
          <text
            x="16"
            y="52"
            fill="#FFFFFF"
            fontSize="13"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Debezium
          </text>
          <text
            x="16"
            y="72"
            fill="#93C5FD"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Kafka Topics
          </text>
        </g>

        {/* Node 3: Apache Iceberg */}
        <g transform="translate(366, 94)">
          <rect
            width="168"
            height="92"
            rx="10"
            fill="#FFFFFF"
            stroke="#2563EB"
            strokeWidth="1.5"
          />
          <text
            x="16"
            y="30"
            fill="#2563EB"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            DESTINO ANALÍTICO
          </text>
          <text
            x="16"
            y="52"
            fill="#0F172A"
            fontSize="13"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            Apache Iceberg
          </text>
          <text
            x="16"
            y="72"
            fill="#475569"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Latencia 3.2 s
          </text>
        </g>

        {/* Schema Registry Auxiliary */}
        <g transform="translate(184, 214)">
          <rect
            width="136"
            height="40"
            rx="8"
            fill="#FFFFFF"
            stroke="#CBD5E1"
          />
          <text
            x="68"
            y="24"
            textAnchor="middle"
            fill="#334155"
            fontSize="11"
            fontFamily="JetBrains Mono, monospace"
          >
            Avro Schema Registry
          </text>
        </g>
      </svg>
    </div>
  );
}
