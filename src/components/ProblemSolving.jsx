import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  Award,
  Code2,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  StepForward,
} from "lucide-react";
import { algoVisuals, dsaProfile } from "../data";
import { EASE_TECH, sectionViewport } from "../motion/variants";
import { SectionTitle } from "./SectionTitle";

export function ProblemSolving() {
  const [algoIndex, setAlgoIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeAlgo = algoVisuals[algoIndex] || algoVisuals[0];
  const currentStep = activeAlgo.steps[stepIndex] || activeAlgo.steps[0];

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    if (mq.matches) setPlaying(false);
    const onChange = (event) => {
      setReducedMotion(event.matches);
      if (event.matches) setPlaying(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!playing || reducedMotion) return undefined;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => (prev + 1) % activeAlgo.steps.length);
    }, 1900);
    return () => window.clearInterval(timer);
  }, [playing, reducedMotion, activeAlgo]);

  const switchAlgo = (index) => {
    setAlgoIndex(index);
    setStepIndex(0);
  };

  const { easy, medium, hard } = dsaProfile.breakdown;
  const total = dsaProfile.totalSolved;
  const easyPct = (easy / total) * 100;
  const mediumPct = (medium / total) * 100;
  const hardPct = (hard / total) * 100;

  return (
    <section id="dsa" className="section dsa-section">
      <div className="container">
        <div className="dsa-heading">
          <SectionTitle
            index="03"
            eyebrow="PROBLEM SOLVING"
            title={
              <>
                PROBLEM SOLVING /
                <br />
                <em>DATA STRUCTURES &amp; ALGORITHMS</em>
              </>
            }
          />
          <p className="section-lede">
            Verified algorithmic practice anchored in Java, supporting clean
            data structure selection, concurrency reasoning, and dependable
            backend performance.
          </p>
        </div>

        <motion.div
          className="dsa-grid"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={sectionViewport}
          transition={{ duration: 0.5, ease: EASE_TECH }}
        >
          {/* Verified LeetCode Telemetry Panel */}
          <div className="dsa-telemetry-card cad-frame">
            <div className="dsa-card-header">
              <span className="detail-label">
                LEETCODE TELEMETRY // @{dsaProfile.handle}
              </span>
              <span className="dsa-lang-badge">
                <Code2 size={13} />
                {dsaProfile.primaryLanguage.name.toUpperCase()} ·{" "}
                {dsaProfile.primaryLanguage.solved}/{total} (
                {dsaProfile.primaryLanguage.share})
              </span>
            </div>

            <div className="dsa-kpi-row">
              <div className="dsa-kpi">
                <span className="detail-label">VERIFIED SOLVED</span>
                <strong>{total}</strong>
                <span>
                  LeetCode accepted ({dsaProfile.totalSubmissions} submissions)
                </span>
              </div>
              <div className="dsa-kpi">
                <span className="detail-label">CONTEST RATING</span>
                <strong>Unrated</strong>
                <span>0 rated contests attended on LeetCode</span>
              </div>
            </div>

            <div className="dsa-breakdown">
              <span className="detail-label">DIFFICULTY BREAKDOWN</span>
              <div
                className="dsa-bar-track"
                role="img"
                aria-label={`Difficulty split: ${easy} Easy, ${medium} Medium, ${hard} Hard`}
              >
                <div className="bar-easy" style={{ width: `${easyPct}%` }} />
                <div className="bar-medium" style={{ width: `${mediumPct}%` }} />
                <div className="bar-hard" style={{ width: `${hardPct}%` }} />
              </div>

              <div className="dsa-difficulty-grid">
                <div className="diff-chip easy">
                  <span>EASY</span>
                  <b>{easy}</b>
                </div>
                <div className="diff-chip medium">
                  <span>MEDIUM</span>
                  <b>{medium}</b>
                </div>
                <div className="diff-chip hard">
                  <span>HARD</span>
                  <b>{hard}</b>
                </div>
              </div>
            </div>

            <div className="dsa-topics-wrap">
              <span className="detail-label">CORE DSA TOPIC COVERAGE</span>
              <div className="dsa-core-topics">
                {dsaProfile.coreTopicAreas.map((area) => (
                  <span className="core-topic-chip" key={area}>
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="dsa-topics-wrap">
              <span className="detail-label">
                VERIFIED LEETCODE TAG COUNTS
              </span>
              <div className="dsa-topics-grid">
                {dsaProfile.verifiedTopicCounts.map((topic) => (
                  <span className="topic-pill" key={topic.name}>
                    {topic.name} <b>{topic.count}</b>
                  </span>
                ))}
              </div>
            </div>

            <div className="dsa-profile-actions">
              <a
                className="button button-gold"
                href={dsaProfile.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
              >
                LEETCODE PROFILE <ExternalLink size={14} />
              </a>
              <a
                className="button button-ghost"
                href={dsaProfile.hackerrankUrl}
                target="_blank"
                rel="noreferrer"
              >
                <Award size={14} /> HACKERRANK PROFILE <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {/* Interactive Blueprint Algorithm Visualizer */}
          <div className="dsa-visualizer-card cad-frame">
            <div className="dsa-card-header">
              <span className="detail-label">
                BLUEPRINT TRACE // ALGORITHM VISUALIZER
              </span>
              <div
                className="algo-tabs"
                role="tablist"
                aria-label="Algorithm blueprints"
              >
                {algoVisuals.map((algo, idx) => (
                  <button
                    key={algo.id}
                    type="button"
                    role="tab"
                    aria-selected={algoIndex === idx}
                    className={`algo-tab ${
                      algoIndex === idx ? "is-active" : ""
                    }`}
                    onClick={() => switchAlgo(idx)}
                  >
                    {algo.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="algo-canvas-wrap">
              <svg
                className="algo-svg"
                viewBox="0 0 550 295"
                role="img"
                aria-label={`${activeAlgo.label} blueprint diagram`}
              >
                {activeAlgo.edges.map(([fromId, toId]) => {
                  const from = activeAlgo.nodes.find((n) => n.id === fromId);
                  const to = activeAlgo.nodes.find((n) => n.id === toId);
                  if (!from || !to) return null;

                  const edgeKey = `${fromId}-${toId}`;
                  const isActive = currentStep.activeEdge === edgeKey;
                  const isVisited =
                    currentStep.visited.includes(fromId) &&
                    currentStep.visited.includes(toId);

                  return (
                    <line
                      key={edgeKey}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      className={`algo-edge ${
                        isActive ? "is-active" : isVisited ? "is-visited" : ""
                      }`}
                    />
                  );
                })}

                {activeAlgo.nodes.map((node) => {
                  const isActive = currentStep.activeNode === node.id;
                  const isVisited = currentStep.visited.includes(node.id);
                  const stepMatch = activeAlgo.steps.findIndex(
                    (s) => s.activeNode === node.id
                  );

                  return (
                    <g
                      key={node.id}
                      className={`algo-node ${
                        isActive ? "is-active" : isVisited ? "is-visited" : ""
                      }`}
                      style={stepMatch >= 0 ? { cursor: "pointer" } : undefined}
                      onClick={() => {
                        if (stepMatch >= 0) {
                          setPlaying(false);
                          setStepIndex(stepMatch);
                        }
                      }}
                    >
                      <circle
                        className="algo-node-circle"
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? 22 : 19}
                      />
                      <text className="algo-node-text" x={node.x} y={node.y}>
                        {node.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="algo-readout" aria-live="polite">
              <strong>{activeAlgo.label}</strong> · {currentStep.note}
            </div>

            <div className="algo-controls">
              <div className="algo-step-buttons">
                <button
                  type="button"
                  className="algo-ctrl-btn"
                  onClick={() => setPlaying((p) => !p)}
                  aria-label={playing ? "Pause trace" : "Play trace"}
                >
                  {playing ? <Pause size={13} /> : <Play size={13} />}
                  {playing ? "PAUSE" : "PLAY"}
                </button>
                <button
                  type="button"
                  className="algo-ctrl-btn"
                  onClick={() => {
                    setPlaying(false);
                    setStepIndex((prev) => (prev + 1) % activeAlgo.steps.length);
                  }}
                >
                  <StepForward size={13} /> STEP
                </button>
                <button
                  type="button"
                  className="algo-ctrl-btn"
                  onClick={() => setStepIndex(0)}
                >
                  <RotateCcw size={13} /> RESET
                </button>
              </div>
              <span className="algo-complexity">{activeAlgo.complexity}</span>
            </div>
          </div>
        </motion.div>

        <p className="skill-note">
          Statistics shown are directly verified from leetcode.com/u/vikasgabale
          (123 Java, 1 MySQL, 1 JavaScript). Combined 150+ problems cited on the
          resume include additional practice on HackerRank.
        </p>
      </div>
    </section>
  );
}
