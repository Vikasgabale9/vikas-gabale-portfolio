import { useEffect, useState } from "react";
import { blueprintNodes } from "../data";

export function BlueprintVisual() {
  const [selectedId, setSelectedId] = useState("core");
  const [layers, setLayers] = useState({
    grid: true,
    rings: true,
    labels: true,
  });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (event) => setReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const activeNode =
    blueprintNodes.find((node) => node.id === selectedId) || blueprintNodes[0];

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePointerMove = (event) => {
    if (reducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 10, y: ny * 10 });
  };

  return (
    <div
      className="blueprint-visual cad-frame"
      aria-label="Interactive engineering blueprint visualization"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div className="blueprint-toolbar">
        <span className="blueprint-fig">FIG. 01 / SYSTEM FORM</span>
        <div
          className="blueprint-layers"
          role="group"
          aria-label="Blueprint layer toggles"
        >
          <button
            type="button"
            className={`layer-toggle ${layers.grid ? "is-on" : ""}`}
            onClick={() => toggleLayer("grid")}
            aria-pressed={layers.grid}
          >
            GRID
          </button>
          <button
            type="button"
            className={`layer-toggle ${layers.rings ? "is-on" : ""}`}
            onClick={() => toggleLayer("rings")}
            aria-pressed={layers.rings}
          >
            ORBITS
          </button>
          <button
            type="button"
            className={`layer-toggle ${layers.labels ? "is-on" : ""}`}
            onClick={() => toggleLayer("labels")}
            aria-pressed={layers.labels}
          >
            CALLOUTS
          </button>
        </div>
      </div>

      <div className="blueprint-stage">
        {layers.grid && <div className="blueprint-grid" />}

        {layers.rings && (
          <>
            <div className="blueprint-ring ring-a" />
            <div className="blueprint-ring ring-b" />
            <div className="blueprint-ring ring-c" />
          </>
        )}

        <svg
          className="blueprint-svg"
          viewBox="0 0 620 520"
          role="img"
          aria-label="Wireframe geometric engineering structure"
          style={
            reducedMotion
              ? undefined
              : {
                  transform: `translate3d(${tilt.x}px, ${tilt.y}px, 0)`,
                }
          }
        >
          <defs>
            <linearGradient id="beam" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#B99A62" />
              <stop offset="0.5" stopColor="#39D5D0" />
              <stop offset="1" stopColor="#367BFF" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g fill="none" stroke="url(#beam)" strokeWidth="1.45" opacity=".9">
            <path d="M310 78 468 169 468 350 310 441 152 350 152 169Z" />
            <path d="M310 78 310 260 468 350M310 260 152 350M310 260 310 441" />
            <path d="M152 169 310 260 468 169M152 350 310 441 468 350" />
            <path d="M222 128 380 219 380 400 222 309Z" opacity=".7" />
            <path d="M398 128 240 219 240 400 398 309Z" opacity=".55" />
            <path d="M310 78 398 128 310 179 222 128Z" opacity=".8" />
            <path d="M310 441 398 391 310 340 222 391Z" opacity=".8" />
          </g>

          <g
            stroke="var(--svg-label)"
            strokeWidth=".9"
            fill="none"
            opacity=".55"
          >
            <path d="M310 35V58M310 462V485M109 260H132M488 260H511" />
            <path d="M310 22v12m-5-6h10M310 486v12m-5-6h10" />
            <path d="M95 260h12m-6-5v10M513 260h12m-6-5v10" />
          </g>

          <g
            fill="var(--svg-node-fill)"
            stroke="var(--cyan)"
            strokeWidth="1.4"
          >
            <circle cx="152" cy="169" r="5" />
            <circle cx="468" cy="350" r="5" />
            <circle cx="152" cy="350" r="5" />
          </g>

          {blueprintNodes.map((node) => {
            const isActive = node.id === activeNode.id;
            return (
              <g
                key={node.id}
                className={`bp-node-hit ${isActive ? "is-active" : ""}`}
                role="button"
                tabIndex={0}
                aria-label={`Inspect ${node.code}`}
                aria-pressed={isActive}
                onClick={() => setSelectedId(node.id)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                <circle cx={node.cx} cy={node.cy} r="18" fill="transparent" />
                <circle
                  className="bp-node-circle"
                  cx={node.cx}
                  cy={node.cy}
                  r={node.id === "core" ? 8 : isActive ? 7 : 5.5}
                  fill={isActive ? "var(--gold)" : "var(--svg-node-fill)"}
                  stroke={isActive ? "var(--gold)" : "var(--cyan)"}
                  strokeWidth={isActive ? "2" : "1.5"}
                  filter={isActive ? "url(#glow)" : undefined}
                />
                {layers.labels && (
                  <text
                    x={node.labelX}
                    y={node.labelY}
                    fill={isActive ? "var(--gold)" : "var(--svg-label)"}
                    fontFamily="DM Mono, monospace"
                    fontSize="11"
                    fontWeight={isActive ? "500" : "400"}
                  >
                    {node.code}
                  </text>
                )}
              </g>
            );
          })}
        </svg>

        {layers.labels && (
          <>
            <div className="blueprint-callout callout-left">
              <span>STRUCTURE</span>
              <b>MODULAR</b>
            </div>
            <div className="blueprint-callout callout-right">
              <span>ARCHITECTURE</span>
              <b>CONNECTED</b>
            </div>
          </>
        )}
      </div>

      <div className="blueprint-telemetry" aria-live="polite">
        <span className="telemetry-node">{activeNode.code}</span>
        <span className="telemetry-spec">{activeNode.summary}</span>
      </div>
    </div>
  );
}
