import { useState } from "react";

export function ArchitectureDiagram({ items }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedItem = items[selectedIndex] || items[0];

  return (
    <div>
      <div
        className="architecture-diagram"
        role="group"
        aria-label="Interactive high-level project architecture"
      >
        {items.map((item, i) => {
          const isSelected = i === selectedIndex;
          return (
            <button
              type="button"
              className={`architecture-node ${isSelected ? "is-selected" : ""}`}
              key={item.label}
              onClick={() => setSelectedIndex(i)}
              aria-pressed={isSelected}
            >
              <div className="architecture-node-head">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <b>{item.label}</b>
              </div>
              <small>{item.role}</small>
            </button>
          );
        })}
      </div>

      {selectedItem && (
        <div className="architecture-inspector" aria-live="polite">
          NODE {String(selectedIndex + 1).padStart(2, "0")} //{" "}
          {selectedItem.label}: {selectedItem.detail}
        </div>
      )}
    </div>
  );
}
