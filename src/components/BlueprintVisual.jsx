import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { blueprintLayers } from "../data";
import { EASE_TECH } from "../motion/variants";

export function BlueprintVisual() {
  const [selectedId, setSelectedId] = useState("backend");
  const [exploded, setExploded] = useState(true);
  const [showGrid, setShowGrid] = useState(true);
  const [showAnnotations, setShowAnnotations] = useState(true);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeLayer =
    blueprintLayers.find((layer) => layer.id === selectedId) ||
    blueprintLayers[3];

  const handlePointerMove = (event) => {
    if (reducedMotion || window.innerWidth < 768) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 9, y: ny * 7 });
  };

  return (
    <motion.div
      className="blueprint-visual cad-frame"
      aria-label="Exploded software architecture blueprint"
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, ease: EASE_TECH, delay: 0.12 }}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="blueprint-toolbar">
        <span className="blueprint-fig">FIG. 01 / EXPLODED ARCHITECTURE</span>
        <div
          className="blueprint-layers"
          role="group"
          aria-label="Blueprint controls"
        >
          <button
            type="button"
            className={`layer-toggle ${exploded ? "is-on" : ""}`}
            onClick={() => setExploded((prev) => !prev)}
            aria-pressed={exploded}
          >
            {exploded ? "EXPLODED" : "STACKED"}
          </button>
          <button
            type="button"
            className={`layer-toggle ${showGrid ? "is-on" : ""}`}
            onClick={() => setShowGrid((prev) => !prev)}
            aria-pressed={showGrid}
          >
            GRID
          </button>
          <button
            type="button"
            className={`layer-toggle ${showAnnotations ? "is-on" : ""}`}
            onClick={() => setShowAnnotations((prev) => !prev)}
            aria-pressed={showAnnotations}
          >
            NOTES
          </button>
        </div>
      </div>

      <div className="blueprint-stage exploded-stage">
        {showGrid && <div className="blueprint-grid" />}

        <svg
          className="blueprint-svg exploded-svg"
          viewBox="0 0 620 500"
          role="img"
          aria-label="Layered isometric software architecture schematic"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                }
          }
        >
          <defs>
            <linearGradient id="archBeam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="var(--cyan)" />
              <stop offset="55%" stopColor="var(--blue)" />
              <stop offset="100%" stopColor="var(--gold)" />
            </linearGradient>
          </defs>

          {/* Vertical isometric axis spine */}
          <motion.line
            x1="310"
            y1="44"
            x2="310"
            y2="462"
            stroke="url(#archBeam)"
            strokeWidth="1.4"
            strokeDasharray="4 4"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 1.1, ease: EASE_TECH }}
          />

          {/* Side measurement dimension ruler */}
          {showAnnotations && (
            <g
              stroke="var(--svg-label)"
              strokeWidth="0.9"
              opacity="0.55"
              fill="none"
            >
              <line x1="68" y1="68" x2="68" y2="438" />
              <path d="M62 68h12M62 438h12M64 252h8" />
              <text
                x="56"
                y="256"
                fill="var(--svg-label)"
                stroke="none"
                fontFamily="DM Mono, monospace"
                fontSize="10"
                textAnchor="end"
              >
                7L
              </text>
            </g>
          )}

          {/* Stacked / Exploded Isometric Planes */}
          {blueprintLayers.map((layer, idx) => {
            const isActive = layer.id === activeLayer.id;
            const yOffset = exploded ? idx * 58 + 70 : idx * 34 + 135;
            const halfW = 142;
            const halfH = 30;
            const cx = 310;

            const top = `${cx},${yOffset - halfH}`;
            const right = `${cx + halfW},${yOffset}`;
            const bottom = `${cx},${yOffset + halfH}`;
            const left = `${cx - halfW},${yOffset}`;

            const nextYOffset = exploded
              ? (idx + 1) * 58 + 70
              : (idx + 1) * 34 + 135;

            return (
              <g key={layer.id}>
                {/* Inter-layer animated signal connector */}
                {idx < blueprintLayers.length - 1 && (
                  <motion.line
                    x1={cx}
                    y1={yOffset + halfH}
                    x2={cx}
                    y2={nextYOffset - halfH}
                    stroke={isActive ? "var(--gold)" : "var(--cyan)"}
                    strokeWidth={isActive ? "2.1" : "1.2"}
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.7, delay: 0.15 + idx * 0.08 }}
                  />
                )}

                <motion.g
                  className={`bp-layer-group ${isActive ? "is-active" : ""}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${layer.code}: ${layer.title}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedId(layer.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedId(layer.id);
                    }
                  }}
                  initial={{ opacity: 0, y: -12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.1 + idx * 0.07,
                    ease: EASE_TECH,
                  }}
                >
                  {/* Isometric slab */}
                  <polygon
                    points={`${top} ${right} ${bottom} ${left}`}
                    fill={
                      isActive ? "var(--gold-dim)" : "var(--svg-node-fill)"
                    }
                    fillOpacity={isActive ? "0.95" : "0.86"}
                    stroke={
                      isActive
                        ? "var(--gold)"
                        : idx % 2 === 0
                        ? "var(--blue)"
                        : "var(--cyan)"
                    }
                    strokeWidth={isActive ? "2" : "1.3"}
                  />

                  {/* Left & right isometric vertex pins (clear of center text) */}
                  <circle
                    cx={cx - halfW}
                    cy={yOffset}
                    r={isActive ? "4" : "2.8"}
                    fill={isActive ? "var(--gold)" : "var(--cyan)"}
                  />
                  <circle
                    cx={cx + halfW}
                    cy={yOffset}
                    r={isActive ? "4" : "2.8"}
                    fill={isActive ? "var(--gold)" : "var(--cyan)"}
                  />

                  {/* Layer label centered cleanly inside slab */}
                  <text
                    x={cx}
                    y={yOffset + 3.5}
                    textAnchor="middle"
                    fill={isActive ? "var(--gold)" : "var(--svg-label)"}
                    fontFamily="DM Mono, monospace"
                    fontSize="10.5"
                    fontWeight={isActive ? "600" : "500"}
                    letterSpacing="0.06em"
                  >
                    {layer.shortTitle}
                  </text>

                  {/* Side architectural annotation */}
                  {showAnnotations && (
                    <g>
                      <line
                        x1={cx + halfW + 4}
                        y1={yOffset}
                        x2={cx + halfW + 24}
                        y2={yOffset}
                        stroke={isActive ? "var(--gold)" : "var(--line)"}
                        strokeWidth="1"
                      />
                      <text
                        x={cx + halfW + 30}
                        y={yOffset + 3.5}
                        fill={isActive ? "var(--gold)" : "var(--text-muted)"}
                        fontFamily="DM Mono, monospace"
                        fontSize="10"
                      >
                        {layer.code}
                      </text>
                    </g>
                  )}
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="blueprint-telemetry" aria-live="polite">
        <span className="telemetry-node">
          {activeLayer.code} · {activeLayer.title}
        </span>
        <span className="telemetry-spec">{activeLayer.summary}</span>
      </div>
    </motion.div>
  );
}
