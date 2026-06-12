import Image from "next/image";
import type { PreviewType } from "@/lib/projects";

type Props = {
  type: PreviewType;
  /** When provided, renders a real image instead of the SVG placeholder. */
  coverImage?: string;
  /** Accessible alt text for the cover image. */
  coverAlt?: string;
  /** How the cover image fills the frame. "contain" suits schematics. */
  coverFit?: "cover" | "contain";
};

/**
 * Fills the aspect-video preview area of a ProjectCard with either a real
 * cover image or a contextually relevant SVG illustration.
 *
 * Illustrations are retuned for the light/Apple-clean design system:
 *   - Dark teal (#023C40) is the primary stroke color
 *   - Sunflower gold (#E6AF2E) is used as a restrained accent
 *   - Light off-white background (#F3F7F6) carries a soft dot grid
 *
 * All SVG illustrations are aria-hidden decorative elements built from
 * geometry that reflects the actual technical content of each project:
 *   embedded  → 3-zone proximity sensor signal trace (HC-SR04)
 *   waveform  → CLK / D / Q timing diagram (D flip-flop, Quartus)
 *   logic     → 7-segment display showing digit "4" (BCD 0100 → b,c,f,g)
 *   ai        → 3→4→2 binary classifier neural network
 */
export default function ProjectPreview({
  type,
  coverImage,
  coverAlt = "",
  coverFit = "cover",
}: Props) {
  if (coverImage) {
    const isContain = coverFit === "contain";
    return (
      <>
        {/* Engineering backdrop sits behind contained schematics so the
            letterboxed area keeps the design language instead of dead space. */}
        {isContain && (
          <>
            <DotGrid />
            <CornerMarks />
          </>
        )}
        <Image
          src={coverImage}
          alt={coverAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          className={
            isContain
              ? "object-contain p-3"
              : "object-cover transition-transform duration-500 group-hover/card:scale-[1.03]"
          }
        />
      </>
    );
  }

  const Illustration = {
    embedded: EmbeddedSVG,
    waveform: WaveformSVG,
    logic:    LogicSVG,
    ai:       AISVG,
  }[type];

  return (
    <>
      <DotGrid />
      <CornerMarks />
      {/* SVG illustration */}
      <div aria-hidden="true" className="absolute inset-0">
        <Illustration />
      </div>
    </>
  );
}

/* ── Shared decorative backdrop ───────────────────────────────────────────── */

function DotGrid() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0"
      style={{
        backgroundImage:
          "radial-gradient(circle, rgba(2,60,64,0.12) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    />
  );
}

function CornerMarks() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <span className="absolute left-3 top-3 h-3 w-px bg-[#023C40]/25" />
      <span className="absolute left-3 top-3 h-px w-3 bg-[#023C40]/25" />
      <span className="absolute right-3 top-3 h-3 w-px bg-[#023C40]/25" />
      <span className="absolute right-3 top-3 h-px w-3 bg-[#023C40]/25" />
      <span className="absolute bottom-3 left-3 h-3 w-px bg-[#023C40]/25" />
      <span className="absolute bottom-3 left-3 h-px w-3 bg-[#023C40]/25" />
      <span className="absolute bottom-3 right-3 h-3 w-px bg-[#023C40]/25" />
      <span className="absolute bottom-3 right-3 h-px w-3 bg-[#023C40]/25" />
    </div>
  );
}

/* ── Shared palette ───────────────────────────────────────────────────────
   Teal-led, with gold as an accent and emerald reserved for "live" cues.
   Kept as inline constants for clarity and small bundle footprint. */
const TEAL_S  = "rgba(2,60,64,0.62)";
const TEAL_M  = "rgba(2,60,64,0.38)";
const TEAL_L  = "rgba(2,60,64,0.18)";
const TEAL_XL = "rgba(2,60,64,0.10)";
const GOLD    = "rgba(230,175,46,0.85)";

/* ── Embedded: HC-SR04 proximity signal across 3 distance zones ─────────── */

function EmbeddedSVG() {
  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Zone reference dashes */}
      <line x1="55" y1="72"  x2="340" y2="72"  stroke={TEAL_XL} strokeWidth="1" strokeDasharray="4 8" />
      <line x1="55" y1="112" x2="340" y2="112" stroke={TEAL_XL} strokeWidth="1" strokeDasharray="4 8" />
      <line x1="55" y1="152" x2="340" y2="152" stroke={TEAL_XL} strokeWidth="1" strokeDasharray="4 8" />

      {/* Zone labels */}
      <text x="344" y="75"  fontSize="6.5" fill={TEAL_M} fontFamily="ui-monospace, monospace">Z1</text>
      <text x="344" y="115" fontSize="6.5" fill={TEAL_M} fontFamily="ui-monospace, monospace">Z2</text>
      <text x="344" y="155" fontSize="6.5" fill={TEAL_M} fontFamily="ui-monospace, monospace">Z3</text>

      {/* Signal trace: starts far (Z3), object approaches (Z2→Z1), then retreats */}
      <polyline
        points="55,152 95,152 95,112 148,112 148,72 218,72 218,112 270,112 270,152 340,152"
        stroke={TEAL_S}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Transition nodes */}
      <circle cx="95"  cy="112" r="3"   fill={TEAL_S} />
      <circle cx="148" cy="72"  r="3.5" fill="#023C40" />
      <circle cx="218" cy="72"  r="3.5" fill="#023C40" />
      <circle cx="270" cy="112" r="3"   fill={TEAL_S} />

      {/* Closest-approach annotation — gold accent on the peak */}
      <circle cx="183" cy="72" r="2.5" fill={GOLD} />
      <text x="170" y="62" fontSize="6.5" fill={GOLD} fontFamily="ui-monospace, monospace">d_min</text>

      {/* Vertical timing markers */}
      <line x1="95"  y1="115" x2="95"  y2="170" stroke={TEAL_XL} strokeWidth="1" />
      <line x1="148" y1="75"  x2="148" y2="170" stroke={TEAL_XL} strokeWidth="1" />
      <line x1="218" y1="75"  x2="218" y2="170" stroke={TEAL_XL} strokeWidth="1" />
      <line x1="270" y1="115" x2="270" y2="170" stroke={TEAL_XL} strokeWidth="1" />

      {/* Bottom axis */}
      <line x1="55" y1="182" x2="340" y2="182" stroke={TEAL_L} strokeWidth="1" />

      {/* Caption */}
      <text x="55" y="205" fontSize="6.5" fill={TEAL_L} fontFamily="ui-monospace, monospace">
        PROXIMITY SIGNAL · HC-SR04 · 3-ZONE DETECTION
      </text>
    </svg>
  );
}

/* ── Waveform: D flip-flop CLK / D / Q timing diagram (Quartus) ─────────── */

function WaveformSVG() {
  const clkH = 50, clkL = 80;
  const dH   = 100, dL  = 130;
  const qH   = 150, qL  = 180;

  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* Signal labels */}
      <text x="22" y="67"  fontSize="7.5" fill={TEAL_S} fontFamily="ui-monospace, monospace" fontWeight="bold">CLK</text>
      <text x="22" y="117" fontSize="7.5" fill={TEAL_M} fontFamily="ui-monospace, monospace" fontWeight="bold">D</text>
      <text x="22" y="167" fontSize="7.5" fill={GOLD}   fontFamily="ui-monospace, monospace" fontWeight="bold">Q</text>

      {/* CLK — 25 px half-period */}
      <polyline
        points={[
          55,clkL, 55,clkH, 80,clkH, 80,clkL, 105,clkL, 105,clkH, 130,clkH,
          130,clkL, 155,clkL, 155,clkH, 180,clkH, 180,clkL, 205,clkL, 205,clkH,
          230,clkH, 230,clkL, 255,clkL, 255,clkH, 280,clkH, 280,clkL, 305,clkL,
          305,clkH, 330,clkH, 330,clkL, 345,clkL,
        ].join(" ")}
        stroke="#023C40"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* D — data signal */}
      <polyline
        points={`55,${dL} 130,${dL} 130,${dH} 255,${dH} 255,${dL} 345,${dL}`}
        stroke={TEAL_S}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Q — registered output, one rising edge behind D — gold accent */}
      <polyline
        points={`55,${qL} 155,${qL} 155,${qH} 280,${qH} 280,${qL} 345,${qL}`}
        stroke={GOLD}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Timing reference lines at the active clock edges */}
      {[130, 155, 255, 280].map((x) => (
        <line key={x} x1={x} y1="40" x2={x} y2="192" stroke={TEAL_XL} strokeWidth="1" />
      ))}

      {/* Caption */}
      <text x="55" y="210" fontSize="6.5" fill={TEAL_L} fontFamily="ui-monospace, monospace">
        D FLIP-FLOP · SEQUENTIAL LOGIC · QUARTUS SIMULATION
      </text>
    </svg>
  );
}

/* ── Logic: 7-segment display showing digit "4" (BCD 0100, segments b c f g) */

function LogicSVG() {
  const ON  = "#023C40";
  const OFF = "rgba(2,60,64,0.10)";

  // Segment geometry — display centred around (192, 116)
  const segments = [
    { id: "a", x: 152, y: 42,  w: 76, h: 10, on: false }, // top
    { id: "b", x: 228, y: 54,  w: 10, h: 55, on: true  }, // top-right
    { id: "c", x: 228, y: 123, w: 10, h: 55, on: true  }, // bottom-right
    { id: "d", x: 152, y: 181, w: 76, h: 10, on: false }, // bottom
    { id: "e", x: 142, y: 123, w: 10, h: 55, on: false }, // bottom-left
    { id: "f", x: 142, y: 54,  w: 10, h: 55, on: true  }, // top-left
    { id: "g", x: 152, y: 111, w: 76, h: 10, on: true  }, // middle
  ] as const;

  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* BCD input annotations */}
      <text x="62" y="88"  fontSize="7.5" fill={TEAL_L} fontFamily="ui-monospace, monospace">B3 = 0</text>
      <text x="62" y="108" fontSize="7.5" fill={GOLD}  fontFamily="ui-monospace, monospace">B2 = 1</text>
      <text x="62" y="128" fontSize="7.5" fill={TEAL_L} fontFamily="ui-monospace, monospace">B1 = 0</text>
      <text x="62" y="148" fontSize="7.5" fill={TEAL_L} fontFamily="ui-monospace, monospace">B0 = 0</text>

      {/* Decoder block */}
      <rect x="118" y="82" width="20" height="72" rx="3" fill="white" stroke={TEAL_M} strokeWidth="1" />

      {/* Arrow: decoder → display */}
      <line x1="138" y1="118" x2="142" y2="118" stroke={TEAL_M} strokeWidth="1" />
      <polygon points="136,114 144,118 136,122" fill={TEAL_M} />

      {/* 7-segment display */}
      {segments.map((seg) => (
        <rect key={seg.id} x={seg.x} y={seg.y} width={seg.w} height={seg.h} rx="2" fill={seg.on ? ON : OFF} />
      ))}

      {/* Caption */}
      <text x="192" y="210" fontSize="6.5" fill={TEAL_L} fontFamily="ui-monospace, monospace" textAnchor="middle">
        BCD 0100 → DIGIT &quot;4&quot; · K-MAP MINIMIZED DECODER
      </text>
    </svg>
  );
}

/* ── AI: 3→4→2 binary classifier (malware / benign) ─────────────────────── */

function AISVG() {
  const inputs  = [{ x: 78, y: 72 }, { x: 78, y: 112 }, { x: 78, y: 152 }];
  const hidden  = [{ x: 198, y: 58 }, { x: 198, y: 92 }, { x: 198, y: 132 }, { x: 198, y: 166 }];
  const outputs = [{ x: 315, y: 92 }, { x: 315, y: 132 }];
  const r = 10;

  return (
    <svg
      viewBox="0 0 400 225"
      fill="none"
      aria-hidden="true"
      className="h-full w-full"
    >
      {/* All connections — faint */}
      {inputs.flatMap((inp) =>
        hidden.map((hid) => (
          <line
            key={`i${inp.y}-h${hid.y}`}
            x1={inp.x} y1={inp.y} x2={hid.x} y2={hid.y}
            stroke={TEAL_XL}
            strokeWidth="1"
          />
        ))
      )}
      {hidden.flatMap((hid) =>
        outputs.map((out) => (
          <line
            key={`h${hid.y}-o${out.y}`}
            x1={hid.x} y1={hid.y} x2={out.x} y2={out.y}
            stroke={TEAL_XL}
            strokeWidth="1"
          />
        ))
      )}

      {/* Highlighted activation path → "malware" output (gold) */}
      <line x1={inputs[1].x} y1={inputs[1].y} x2={hidden[0].x} y2={hidden[0].y} stroke={GOLD} strokeWidth="1.5" />
      <line x1={hidden[0].x} y1={hidden[0].y} x2={outputs[0].x} y2={outputs[0].y} stroke={GOLD} strokeWidth="1.5" />

      {/* Input nodes */}
      {inputs.map((n, i) => (
        <g key={i}>
          <circle cx={n.x} cy={n.y} r={r} fill="white" stroke={TEAL_S} strokeWidth="1.5" />
          <text x={n.x} y={n.y} fontSize="6.5" fill={TEAL_S} fontFamily="ui-monospace, monospace" textAnchor="middle" dominantBaseline="central">
            f{i + 1}
          </text>
        </g>
      ))}

      {/* Hidden nodes */}
      {hidden.map((n, i) => (
        <circle
          key={i}
          cx={n.x} cy={n.y} r={r}
          fill={i === 0 ? "rgba(230,175,46,0.18)" : "white"}
          stroke={i === 0 ? GOLD : TEAL_M}
          strokeWidth="1.5"
        />
      ))}

      {/* Output nodes */}
      {outputs.map((n, i) => (
        <g key={i}>
          <circle
            cx={n.x} cy={n.y} r={r + 2}
            fill={i === 0 ? "rgba(230,175,46,0.22)" : "white"}
            stroke={i === 0 ? GOLD : TEAL_M}
            strokeWidth="1.5"
          />
          <text
            x={n.x + 18} y={n.y}
            fontSize="7"
            fill={i === 0 ? GOLD : TEAL_L}
            fontFamily="ui-monospace, monospace"
            dominantBaseline="central"
          >
            {i === 0 ? "malware" : "benign"}
          </text>
        </g>
      ))}

      {/* Layer labels */}
      <text x={inputs[0].x}  y="205" fontSize="6.5" fill={TEAL_L} fontFamily="ui-monospace, monospace" textAnchor="middle">INPUT</text>
      <text x={hidden[0].x}  y="205" fontSize="6.5" fill={TEAL_L} fontFamily="ui-monospace, monospace" textAnchor="middle">HIDDEN</text>
      <text x={outputs[0].x} y="205" fontSize="6.5" fill={TEAL_L} fontFamily="ui-monospace, monospace" textAnchor="middle">OUTPUT</text>

      {/* Caption */}
      <text x="200" y="218" fontSize="6" fill={TEAL_L} fontFamily="ui-monospace, monospace" textAnchor="middle">
        BINARY CLASSIFIER · MALWARE DETECTION · FEATURE EXTRACTION
      </text>
    </svg>
  );
}
