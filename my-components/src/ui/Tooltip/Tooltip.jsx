import { useState } from "react";
import './tooltip.css';


export function Tooltip({ text, children }) {
  const [show, setShow] = useState(false);

  return (
    <div
      className="ui-tooltip-wrapper"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
    >
      {children}
      {show && <div className="ui-tooltip">{text}</div>}
    </div>
  );
}
