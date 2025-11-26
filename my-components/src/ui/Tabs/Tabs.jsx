import { useState } from "react";

export function Tabs({ tabs }) {
  const [active, setActive] = useState(0);

  return (
    <div className="ui-tabs">
      <div className="ui-tabs-header">
        {tabs.map((tab, index) => (
          <button
            key={tab.label}
            className={`ui-tab-btn ${active === index ? "active" : ""}`}
            onClick={() => setActive(index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="ui-tabs-body">{tabs[active].content}</div>
    </div>
  );
}
